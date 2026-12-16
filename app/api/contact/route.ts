import { isIP } from "node:net";
import { NextResponse } from "next/server";
import { ELAPSED_FIELD, MIN_FILL_MS, TRAP_FIELD } from "@/lib/leadForm";

const MAX_BODY_BYTES = 16_384; // 16 KB cap against memory/payload abuse
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const RATE_MAX_HITS = 3; // max 3 quote submissions per IP per hour
const RATE_MAX_KEYS = 5_000;
const CRM_WEBHOOK_URL = "https://crm.magicmotionstudio.com/api/webhooks/lead";
const CRM_WEBHOOK_TIMEOUT_MS = 2_500;
const rateBuckets = new Map<string, number[]>();

const ALLOWED_HOSTS = new Set([
  "magicmotionstudio.com",
  "www.magicmotionstudio.com",
  "staging.magicmotionstudio.com",
  "localhost",
  "127.0.0.1",
]);

function isAllowedOrigin(req: Request): boolean {
  const header = req.headers.get("origin") || req.headers.get("referer");
  if (!header) return true; // non-browser / privacy-stripped same-site POST
  try {
    const u = new URL(header);
    const reqHost = new URL(req.url).hostname;
    if (u.hostname === reqHost || ALLOWED_HOSTS.has(u.hostname)) return true;
    if (u.hostname.endsWith(".vercel.app")) return true;
    return false;
  } catch {
    return false;
  }
}

/** A real visitor address: valid, and not loopback, private, link-local or carrier-shared. */
function isPublicIp(ip: string): boolean {
  if (isIP(ip) === 4) {
    const [a, b] = ip.split(".").map(Number);
    return !(
      a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    );
  }
  return isIP(ip) === 6 && /^[23]/.test(ip); // global unicast only (2000::/3)
}

/** Drops an IPv4 port, IPv6 brackets and the IPv4-mapped prefix. */
const normalizeIp = (raw: string) =>
  raw
    .trim()
    .replace(/^\[([^\]]+)\](:\d+)?$/, "$1")
    .replace(/^(\d+\.\d+\.\d+\.\d+):\d+$/, "$1")
    .replace(/^::ffff:(?=\d+\.)/i, "")
    .toLowerCase();

/** The visitor's public IP: first x-forwarded-for entry, then x-real-ip. Null when neither holds a public address. */
function getClientIp(req: Request): { ip: string | null; via: string } {
  const candidates: [string, string | undefined][] = [
    ["x-forwarded-for", req.headers.get("x-forwarded-for")?.split(",")[0]],
    ["x-real-ip", req.headers.get("x-real-ip") ?? undefined],
  ];
  for (const [via, raw] of candidates) {
    const ip = normalizeIp(raw ?? "");
    if (isPublicIp(ip)) return { ip, via };
  }
  return { ip: null, via: "none" };
}

/** First half of the address only, enough to tell a visitor from a CDN server without logging who it was. */
const maskIp = (ip: string | null) =>
  !ip ? "none" : ip.includes(":") ? `${ip.split(":").slice(0, 2).join(":")}:*` : `${ip.split(".").slice(0, 2).join(".")}.*.*`;

/** Undo one hit when delivery failed, so a visitor who retries after our error isn't locked out. */
function releaseRateLimit(ip: string) {
  rateBuckets.get(ip)?.pop();
}

function checkRateLimit(ip: string): { ok: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const recent = (rateBuckets.get(ip) ?? []).filter((ts) => ts > cutoff);
  if (recent.length >= RATE_MAX_HITS) {
    const oldest = recent[0];
    return { ok: false, retryAfterSec: Math.max(1, Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000)) };
  }
  recent.push(now);
  // Cap map size to prevent unbounded memory growth under distributed spam.
  if (rateBuckets.size >= RATE_MAX_KEYS && !rateBuckets.has(ip)) {
    const firstKey = rateBuckets.keys().next().value;
    if (firstKey) rateBuckets.delete(firstKey);
  }
  rateBuckets.set(ip, recent);
  return { ok: true, retryAfterSec: 0 };
}

/** Strip CR/LF and ASCII control characters to prevent email header injection and log forging. */
const cleanLine = (raw: FormDataEntryValue | null, max = 300) =>
  String(raw ?? "")
    .replace(/[\r\n\u0000-\u001f\u007f]+/g, " ")
    .trim()
    .slice(0, max);

const cleanMessage = (raw: FormDataEntryValue | null, max = 2000) =>
  String(raw ?? "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]+/g, "")
    .trim()
    .slice(0, max);

/**
 * Optional fire-and-forget webhook to the standalone CRM (crm.magicmotionstudio.com).
 * Skipped unless CRM_WEBHOOK_SECRET is configured. Hard-capped at 2.5s and swallows all errors
 * so a slow or offline CRM can never slow down or break quote form delivery.
 */
function forwardLeadToCrm(lead: {
  name: string;
  email: string;
  need: string;
  budget: string;
  message: string;
  source: string;
  heard: string;
}): Promise<void> {
  const secret = process.env.CRM_WEBHOOK_SECRET?.trim();
  if (!secret) return Promise.resolve();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CRM_WEBHOOK_TIMEOUT_MS);

  return fetch(CRM_WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-webhook-secret": secret,
    },
    body: JSON.stringify({
      name: lead.name,
      email: lead.email,
      need: lead.need,
      budget: lead.budget,
      message: lead.message,
      source_url: lead.source,
      heard_about: lead.heard,
    }),
    signal: controller.signal,
  })
    .then(() => undefined)
    .catch(() => undefined)
    .finally(() => clearTimeout(timer));
}

// Quote form endpoint. Sends the lead by email through Resend to info@magicmotionstudio.com once RESEND_API_KEY is set;
// until then it answers 503 so the form shows its error state instead of pretending a lead was delivered.
export async function POST(req: Request) {
  const wantsJson = req.headers.get("accept")?.includes("application/json");
  // `lead` is true only for a delivered lead; the forms fire GA4 generate_lead on it (lib/leadForm.ts).
  const reply = (ok: boolean, status: number, extraHeaders?: Record<string, string>, lead = false) => {
    const headers: Record<string, string> = {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    };
    return wantsJson
      ? NextResponse.json(lead ? { ok, lead } : { ok }, { status, headers })
      : NextResponse.redirect(new URL(ok ? "/?sent=1#book" : "/contact/", req.url), { status: 303, headers });
  };

  if (!isAllowedOrigin(req)) return reply(false, 403);

  const contentLength = Number(req.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) return reply(false, 413);

  const { ip, via } = getClientIp(req);
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return reply(false, 400);
  }

  // Spam checks. Bots get a success reply so they don't adapt; nothing is sent or counted.
  if (cleanLine(form.get(TRAP_FIELD), 200)) return reply(true, 200);
  // No timing at all means the post didn't come from our form script (a direct post, or a page opened before this
  // shipped). Refused openly instead of silently, so a real person sees the error with our email address.
  const elapsed = cleanLine(form.get(ELAPSED_FIELD), 20);
  if (!/^\d+$/.test(elapsed)) return reply(false, 400);
  if (Number(elapsed) < MIN_FILL_MS) return reply(true, 200);

  // Optional Cloudflare Turnstile verification whenever TURNSTILE_SECRET is configured.
  const turnstileSecret = process.env.TURNSTILE_SECRET;
  if (turnstileSecret) {
    const token = cleanLine(form.get("cf-turnstile-response"), 2048);
    if (!token) return reply(false, 403);
    const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: turnstileSecret, response: token, ...(ip ? { remoteip: ip } : {}) }),
    });
    const verifyJson = (await verifyRes.json().catch(() => ({ success: false }))) as { success?: boolean };
    if (!verifyJson.success) return reply(false, 403);
  }

  const rawSource = cleanLine(form.get("source"), 120);
  let refererPath = "";
  try {
    const ref = req.headers.get("referer");
    if (ref) refererPath = new URL(ref).pathname.slice(0, 120);
  } catch {}

  const lead = {
    name: cleanLine(form.get("name"), 120),
    email: cleanLine(form.get("email"), 254),
    need: cleanLine(form.get("need"), 80) || "Explainer",
    budget: cleanLine(form.get("budget"), 80) || "Not sure yet",
    message: cleanMessage(form.get("message"), 2000),
    source: rawSource && rawSource !== "site" ? rawSource : refererPath || "site",
    heard: cleanLine(form.get("heard"), 120) || "(not given)",
  };

  // Keep lead capture low-friction: only name and valid email are required so warm leads never bounce.
  if (!lead.name || lead.email.length > 254 || !/^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/.test(lead.email)) {
    return reply(false, 400);
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO || "info@magicmotionstudio.com";
  const from = process.env.CONTACT_FROM || "Magic Motion Studio <quotes@magicmotionstudio.com>";
  if (!key) return reply(false, 503);

  // TEMPORARY (2026-12-16): shows which header carries the visitor IP on Hostinger. Remove once confirmed.
  console.log(`[contact] ip-source=${via} ip=${maskIp(ip)} rate-limit=${ip ? "on" : "skipped"}`);

  // Without a public visitor address there is nobody to count against, so the limit is skipped.
  const limit = ip ? checkRateLimit(ip) : { ok: true, retryAfterSec: 0 };
  if (!limit.ok) return reply(false, 429, { "Retry-After": String(limit.retryAfterSec) });

  // Run Resend email delivery and optional CRM webhook concurrently; CRM failures never block or fail the form.
  const [resendRes] = await Promise.all([
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: lead.email,
        subject: `New quote request: ${lead.need} (${lead.budget})`,
        text: `Name: ${lead.name}\nEmail: ${lead.email}\nNeed: ${lead.need}\nBudget: ${lead.budget}\nSource: ${lead.source}\nHeard about us: ${lead.heard}\n\nMessage:\n${lead.message || "(none)"}`,
      }),
    }).catch(() => null),
    forwardLeadToCrm(lead),
  ]);
  if (!resendRes?.ok) {
    if (ip) releaseRateLimit(ip);
    return reply(false, 502);
  }
  return reply(true, 200, undefined, true);
}
