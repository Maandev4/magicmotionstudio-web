/**
 * Compare a target (staging or a local production build) with baseline/live.json.
 * Usage: npm run seo:parity -- --base=http://localhost:3100 [BASIC_AUTH=user:pass]
 * Exits non-zero on any diff not covered by baseline/approved-diffs.json. Full report: baseline/parity-report.json.
 */
import { readFileSync, writeFileSync } from "node:fs";
import * as cheerio from "cheerio";
import pLimit from "p-limit";
import { canonicalKey, resolve } from "../lib/redirects";

const arg = (k: string, d: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=").slice(1).join("=") ?? d;
const BASE = arg("base", "http://localhost:3100").replace(/\/$/, "");
const AUTH = process.env.BASIC_AUTH ? "Basic " + Buffer.from(process.env.BASIC_AUTH).toString("base64") : undefined;
const LIVE = "https://magicmotionstudio.com";
const MIN_OVERLAP = 0.98;

type Link = { href: string; anchor: string };
type Img = { src: string; alt: string | null };
type Base = {
  path: string; status?: number; finalStatus?: number; final?: string; hops?: number; contentType?: string; title?: string | null; description?: string | null;
  canonical?: string | null; robots?: string | null; h1?: string[]; headings?: { tag: string; text: string }[]; links?: Link[]; images?: Img[]; jsonldTypes?: string[]; text?: string; external?: boolean;
};
type Diff = { path: string; check: string; expected?: unknown; actual?: unknown };
type Rule = { path: string; check: string; match?: string; reason: string; source: string };

const baseline = JSON.parse(readFileSync("baseline/live.json", "utf8")).pages as Base[];
const allow = JSON.parse(readFileSync("baseline/approved-diffs.json", "utf8")).rules as Rule[];
const byPath = new Map(baseline.map((p) => [p.path, p]));
const clean = (s: unknown) => String(s ?? "").replace(/\s+/g, " ").trim();
const glob = (g: string) => new RegExp("^" + g.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$");

// Words on most live pages are site chrome (old nav, footer, forms), not page content.
const live200 = baseline.filter((p) => p.finalStatus === 200 && p.status === 200 && p.text);
const df = new Map<string, number>();
for (const p of live200) for (const t of new Set(p.text!.toLowerCase().match(/[\p{L}\p{N}$%]+/gu) ?? [])) df.set(t, (df.get(t) ?? 0) + 1);
const chrome = new Set([...df].filter(([, n]) => n > live200.length * 0.5).map(([t]) => t));

async function fetchOne(path: string) {
  for (let i = 0; ; i++) {
    try {
      return await fetch(BASE + path, { redirect: "manual", headers: { ...(AUTH ? { authorization: AUTH } : {}) }, signal: AbortSignal.timeout(60_000) });
    } catch (e) {
      if (i >= 2) throw e;
    }
  }
}

function imageSrc(src: string) {
  const u = new URL(src, LIVE);
  const inner = u.pathname.startsWith("/_next/image") ? u.searchParams.get("url") : null;
  return inner ? decodeURIComponent(inner) : u.pathname;
}
const tokens = (s: string) => new Set(s.toLowerCase().match(/[\p{L}\p{N}$%]+/gu) ?? []);
// A live link that redirected counts as present when the new page links straight to its final target.
const finalOf = (href: string) => byPath.get(href.split("?")[0])?.final ?? href;

async function checkPage(b: Base, out: Diff[]) {
  const add = (check: string, expected?: unknown, actual?: unknown) => out.push({ path: b.path, check, expected, actual });
  const res = await fetchOne(b.path);
  if (b.external) return;
  const mapped = resolve(canonicalKey(b.path.split("?")[0]));
  if (mapped === 410) {
    if (res.status !== 410) add("gone-status", 410, res.status);
    return;
  }
  if (b.status === 301 || b.status === 302) {
    const loc = res.headers.get("location");
    if (res.status !== 301) return add("redirect-status", 301, res.status);
    const target = new URL(loc!, BASE).pathname;
    const next = await fetchOne(target);
    if (next.status !== 200) return add("redirect-hops", "single hop to 200", `${target} ${next.status}`);
    const expected = mapped ?? new URL(b.final ?? "/", LIVE).pathname;
    if (target !== expected) add("redirect-target", expected, target);
    return;
  }
  if (b.finalStatus !== 200) {
    if (res.status === 200) add("was-404-now-200", b.finalStatus, 200);
    return;
  }
  if (res.status !== 200) return add("status", 200, res.status);
  if (!b.contentType?.includes("html")) return;
  const $ = cheerio.load(await res.text());
  const meta = (s: string) => $(s).attr("content") ?? null;
  const same = (check: string, live: unknown, now: unknown) => clean(live) !== clean(now) && add(check, clean(live), clean(now));
  same("title", b.title, $("head title").first().text());
  same("description", b.description, meta('meta[name="description"]'));
  same("canonical", b.canonical, $('link[rel="canonical"]').attr("href"));
  const directives = (v: unknown) => clean(v).toLowerCase().split(/,\s*/).sort().join(", ");
  same("robots", directives(b.robots), directives(meta('meta[name="robots"]')));
  const h1s = $("h1").map((_, e) => clean($(e).text())).get();
  // Live text runs words together across <br>, so whitespace is ignored here.
  const squash = (v: string) => v.replace(/\s+/g, "").toLowerCase();
  if (squash((b.h1 ?? []).join("|")) !== squash(h1s.join("|"))) add("h1", (b.h1 ?? []).join(" | "), h1s.join(" | "));
  const heads = new Set($("h2, h3").map((_, e) => squash($(e).text())).get());
  for (const h of b.headings ?? []) if (h.tag !== "h1" && h.text && !heads.has(squash(h.text))) add("heading-missing", `${h.tag}: ${h.text}`);
  const links = new Set<string>();
  $("a[href]").each((_, e) => {
    try {
      const u = new URL($(e).attr("href")!, LIVE);
      if (u.host === new URL(LIVE).host) links.add(u.pathname);
    } catch {}
  });
  for (const href of new Set((b.links ?? []).map((l) => l.href.split("?")[0]))) if (!links.has(href) && !links.has(finalOf(href))) add("link-missing", href);
  const imgs = new Map<string, Set<string>>();
  $("img").each((_, e) => {
    const s = $(e).attr("src");
    if (s) imgs.set(imageSrc(s), (imgs.get(imageSrc(s)) ?? new Set()).add(clean($(e).attr("alt"))));
  });
  for (const i of b.images ?? []) {
    if (!i.src || i.src.startsWith("data:")) continue;
    const p = imageSrc(i.src);
    if (!imgs.has(p)) add("image-missing", p);
    else if (!imgs.get(p)!.has(clean(i.alt))) add("image-alt", `${p}: ${clean(i.alt)}`, [...imgs.get(p)!].join(" | "));
  }
  const types = new Set<string>();
  const walk = (n: unknown) => {
    if (Array.isArray(n)) n.forEach(walk);
    else if (n && typeof n === "object") {
      const t = (n as Record<string, unknown>)["@type"];
      if (t) (Array.isArray(t) ? t : [t]).forEach((x) => types.add(String(x)));
      Object.values(n).forEach(walk);
    }
  };
  $('script[type="application/ld+json"]').each((_, e) => {
    try {
      walk(JSON.parse($(e).text()));
    } catch {
      add("jsonld-invalid");
    }
  });
  for (const t of b.jsonldTypes ?? []) if (!types.has(t)) add("jsonld-type-missing", t);
  const body = $("body").clone();
  body.find("script, style, noscript, template, svg").remove();
  const now = tokens(body.text());
  const was = [...tokens(b.text ?? "")].filter((t) => !chrome.has(t));
  if (was.length) {
    const overlap = was.filter((t) => now.has(t)).length / was.length;
    if (overlap < MIN_OVERLAP) add("text-overlap", MIN_OVERLAP, Number(overlap.toFixed(3)));
  }
}

async function main() {
  const diffs: Diff[] = [];
  const limit = pLimit(6);
  await Promise.all(baseline.map((b) => limit(() => checkPage(b, diffs).catch((e) => void diffs.push({ path: b.path, check: "error", actual: String(e) })))));
  const rules = allow.map((r) => ({ ...r, p: glob(r.path), m: r.match ? new RegExp(r.match, "i") : null, hits: 0 }));
  const failing = diffs.filter((d) => {
    const r = rules.find((x) => x.check === d.check && x.p.test(d.path) && (!x.m || x.m.test(`${clean(d.expected)} ${clean(d.actual)}`)));
    if (r) r.hits++;
    return !r;
  });
  const count = (l: Diff[]) => Object.entries(l.reduce<Record<string, number>>((a, d) => ((a[d.check] = (a[d.check] ?? 0) + 1), a), {})).sort();
  writeFileSync("baseline/parity-report.json", JSON.stringify({ base: BASE, total: diffs.length, failing: failing.length, failingByCheck: Object.fromEntries(count(failing)), rules: rules.map(({ path, check, reason, hits }) => ({ path, check, reason, hits })), failingDiffs: failing }, null, 1));
  console.log(`URLs ${baseline.length} · diffs ${diffs.length} · approved ${diffs.length - failing.length} · failing ${failing.length}`);
  for (const [k, n] of count(failing)) console.log(`  ${k}: ${n}`);
  for (const r of rules.filter((x) => !x.hits)) console.log(`  unused rule: ${r.check} ${r.path}`);
  process.exit(failing.length ? 1 : 0);
}

main();
