import { isIP } from "node:net";
import { NextResponse } from "next/server";
import { ELAPSED_FIELD, MIN_FILL_MS, TRAP_FIELD } from "@/lib/leadForm";
import { TALENT_NOTE_MAX, TALENT_ROLES, TALENT_SOFTWARE } from "@/lib/careers";

/**
 * Talent pool form (/careers/, owner 2026-12-26). Same delivery path and spam checks as /api/contact: Resend email,
 * hidden trap field, minimum fill time, origin check and a per-IP hourly limit. Links only, no file uploads.
 * Goes to careers@magicmotionstudio.com (CAREERS_TO overrides).
 */
const MAX_BODY_BYTES = 16_384;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_MAX_HITS = 3;
const RATE_MAX_KEYS = 5_000;
const rateBuckets = new Map<string, number[]>();
const ALLOWED_HOSTS = new Set(["magicmotionstudio.com", "www.magicmotionstudio.com", "staging.magicmotionstudio.com", "localhost", "127.0.0.1"]);
const ROLES = new Set<string>(TALENT_ROLES.map((r) => r.role));
const SOFTWARE = new Set<string>(TALENT_SOFTWARE);

function isAllowedOrigin(req: Request): boolean {
  const header = req.headers.get("origin") || req.headers.get("referer");
  if (!header) return true;
  try {
    const u = new URL(header);
    return u.hostname === new URL(req.url).hostname || ALLOWED_HOSTS.has(u.hostname) || u.hostname.endsWith(".vercel.app");
  } catch {
    return false;
  }
}

function isPublicIp(ip: string): boolean {
  if (isIP(ip) === 4) {
    const [a, b] = ip.split(".").map(Number);
    return !(a === 0 || a === 10 || a === 127 || a >= 224 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168));
  }
  return isIP(ip) === 6 && /^[23]/.test(ip);
}

function clientIp(req: Request): string | null {
  for (const raw of [req.headers.get("x-forwarded-for")?.split(",")[0], req.headers.get("x-real-ip") ?? undefined]) {
    const ip = (raw ?? "").trim().replace(/^\[([^\]]+)\](:\d+)?$/, "$1").replace(/^(\d+\.\d+\.\d+\.\d+):\d+$/, "$1").replace(/^::ffff:(?=\d+\.)/i, "").toLowerCase();
    if (isPublicIp(ip)) return ip;
  }
  return null;
}

function hit(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) ?? []).filter((t) => t > now - RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_HITS) return false;
  recent.push(now);
  if (rateBuckets.size >= RATE_MAX_KEYS && !rateBuckets.has(ip)) {
    const first = rateBuckets.keys().next().value;
    if (first) rateBuckets.delete(first);
  }
  rateBuckets.set(ip, recent);
  return true;
}

const line = (raw: FormDataEntryValue | null, max: number) => String(raw ?? "").replace(/[\r\n\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);
const text = (raw: FormDataEntryValue | null, max: number) => String(raw ?? "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]+/g, "").trim().slice(0, max);

export async function POST(req: Request) {
  const reply = (ok: boolean, status: number, headers?: Record<string, string>) =>
    NextResponse.json({ ok }, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers } });

  if (!isAllowedOrigin(req)) return reply(false, 403);
  const len = Number(req.headers.get("content-length") || "0");
  if (Number.isFinite(len) && len > MAX_BODY_BYTES) return reply(false, 413);

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return reply(false, 400);
  }

  // Bots get a success reply so they don't adapt; nothing is sent.
  if (line(form.get(TRAP_FIELD), 200)) return reply(true, 200);
  const elapsed = line(form.get(ELAPSED_FIELD), 20);
  if (!/^\d+$/.test(elapsed)) return reply(false, 400);
  if (Number(elapsed) < MIN_FILL_MS) return reply(true, 200);

  const app = {
    name: line(form.get("name"), 120),
    email: line(form.get("email"), 254),
    role: line(form.get("role"), 80),
    country: line(form.get("country"), 80),
    portfolio: line(form.get("portfolio"), 500),
    rate: line(form.get("rate"), 120),
    software: form.getAll("software").map((s) => line(s, 40)).filter((s) => SOFTWARE.has(s)),
    note: text(form.get("note"), TALENT_NOTE_MAX),
  };
  let portfolioOk = false;
  try {
    portfolioOk = /^https?:$/.test(new URL(app.portfolio).protocol);
  } catch {}
  const emailOk = /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/.test(app.email);
  if (!app.name || !emailOk || !ROLES.has(app.role) || !app.country || !portfolioOk) return reply(false, 400);

  const key = process.env.RESEND_API_KEY;
  if (!key) return reply(false, 503);
  const ip = clientIp(req);
  if (ip && !hit(ip)) return reply(false, 429, { "Retry-After": "3600" });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Magic Motion Studio <quotes@magicmotionstudio.com>",
      to: process.env.CAREERS_TO || "careers@magicmotionstudio.com",
      reply_to: app.email,
      subject: `Talent Pool: ${app.role} - ${app.name}`,
      text: `Name: ${app.name}\nEmail: ${app.email}\nRole: ${app.role}\nCountry: ${app.country}\nPortfolio/reel: ${app.portfolio}\nSoftware: ${app.software.join(", ") || "(not given)"}\nRate: ${app.rate || "(not given)"}\n\nNote:\n${app.note || "(none)"}`,
    }),
  }).catch(() => null);
  if (!res?.ok) {
    if (ip) rateBuckets.get(ip)?.pop();
    return reply(false, 502);
  }
  return reply(true, 200);
}
