import { NextResponse } from "next/server";

const MAX_BODY_BYTES = 16_384; // 16 KB cap against memory/payload abuse
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_MAX_HITS = 5; // max 5 quote submissions per IP per 10 minutes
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

function getClientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim().slice(0, 64);
  return (req.headers.get("x-real-ip") || "unknown").trim().slice(0, 64);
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
  const reply = (ok: boolean, status: number, extraHeaders?: Record<string, string>) => {
    const headers: Record<string, string> = {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    };
    return wantsJson
      ? NextResponse.json({ ok }, { status, headers })
      : NextResponse.redirect(new URL(ok ? "/?sent=1#book" : "/contact/", req.url), { status: 303, headers });
  };

  if (!isAllowedOrigin(req)) return reply(false, 403);

  const contentLength = Number(req.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) return reply(false, 413);

  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);
  if (!limit.ok) return reply(false, 429, { "Retry-After": String(limit.retryAfterSec) });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return reply(false, 400);
  }

  if (cleanLine(form.get("website"), 200)) return reply(true, 200); // honeypot: pretend success for bots

  // Optional Cloudflare Turnstile verification whenever TURNSTILE_SECRET is configured.
  const turnstileSecret = process.env.TURNSTILE_SECRET;
  if (turnstileSecret) {
    const token = cleanLine(form.get("cf-turnstile-response"), 2048);
    if (!token) return reply(false, 403);
    const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: turnstileSecret, response: token, remoteip: ip }),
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
    }),
    forwardLeadToCrm(lead),
  ]);
  return reply(resendRes.ok, resendRes.ok ? 200 : 502);
}
