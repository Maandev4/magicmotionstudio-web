/**
 * Internal link graph audit (2026-12-11). Crawls a base URL from its sitemap plus every internal link found, and counts
 * incoming internal links per page. "Body" links exclude the site header, nav and footer, which are on every page.
 * Also reports internal links that hit a redirect or a 404, and internal links with rel="nofollow".
 *   npx tsx scripts/link-audit.ts http://localhost:3100 [--out=file.json] [--compare=before.json]
 */
import * as cheerio from "cheerio";
import { readFileSync, writeFileSync } from "node:fs";

const base = process.argv[2]?.replace(/\/$/, "");
if (!base) throw new Error("usage: tsx scripts/link-audit.ts <base> [--out=file.json] [--compare=before.json]");
const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1];
const out = arg("out");
const compare = arg("compare");

const MONEY = [
  "/explainer-video-production/", "/explainer-video-pricing/", "/2d-animation-studio/", "/anime-animation-studio/", "/motion-graphics-services/",
  "/3d-animation/", "/saas-explainer-video/", "/healthcare-explainer-video/", "/fintech-explainer-video/", "/real-estate-explainer-video/",
  "/corporate-explainer-video/", "/startup-explainer-video/", "/animation-portfolio/", "/case-studies/",
];

const norm = (href: string, from: string) => {
  try {
    const u = new URL(href, base + from);
    if (u.origin !== base && u.hostname !== "magicmotionstudio.com") return null;
    if (/\.(xml|txt|kml|jpe?g|png|webp|gif|svg|mp4|webm|pdf|ico|css|js)$/i.test(u.pathname) || u.pathname.startsWith("/_next") || u.pathname.startsWith("/api/") || u.pathname.startsWith("/wp-content/")) return null;
    return u.pathname;
  } catch {
    return null;
  }
};

type Page = { status: number; location?: string; body: string[]; chrome: string[]; ctx: string[]; nofollow: string[] };
const pages = new Map<string, Page>();
const queue: string[] = [];
const seen = new Set<string>();
const push = (p: string) => { if (!seen.has(p)) { seen.add(p); queue.push(p); } };

const sm = await (await fetch(`${base}/sitemap.xml`)).text();
for (const m of sm.matchAll(/<loc>([^<]+)<\/loc>/g)) { const p = norm(m[1], "/"); if (p) push(p); }
push("/");

async function visit(path: string) {
  const res = await fetch(base + path, { redirect: "manual" });
  if (res.status !== 200) { pages.set(path, { status: res.status, location: res.headers.get("location") ?? undefined, body: [], chrome: [], ctx: [], nofollow: [] }); return; }
  const $ = cheerio.load(await res.text());
  const body: string[] = [], chrome: string[] = [], ctx: string[] = [], nofollow: string[] = [];
  $("a[href]").each((_, a) => {
    const p = norm($(a).attr("href")!, path);
    if (!p) return;
    const inChrome = $(a).closest("header, nav, footer, [role=navigation], [role=contentinfo]").length > 0 && $(a).closest("main, article").length === 0;
    (inChrome ? chrome : body).push(p);
    // Contextual: a link inside running text (a paragraph, list item or table cell with more words than the anchor).
    const block = $(a).closest("p, li, td, dd, blockquote");
    if (!inChrome && block.length && block.text().trim().length > $(a).text().trim().length + 25) ctx.push(p);
    if (/\bnofollow\b/i.test($(a).attr("rel") ?? "")) nofollow.push(p);
    push(p);
  });
  pages.set(path, { status: 200, body, chrome, ctx, nofollow });
}

const CONC = 6;
while (queue.length) await Promise.all(queue.splice(0, CONC).map(visit));

const ok = [...pages].filter(([, p]) => p.status === 200).map(([k]) => k);
const inBody = new Map<string, Set<string>>(ok.map((k) => [k, new Set()]));
const inAll = new Map<string, Set<string>>(ok.map((k) => [k, new Set()]));
const inCtx = new Map<string, Set<string>>(ok.map((k) => [k, new Set()]));
const bad: string[] = [];
const nofollow: string[] = [];
for (const [from, p] of pages) {
  if (p.status !== 200) continue;
  for (const to of p.body) if (to !== from) inBody.get(to)?.add(from);
  for (const to of p.ctx) if (to !== from) inCtx.get(to)?.add(from);
  for (const to of [...p.body, ...p.chrome]) if (to !== from) inAll.get(to)?.add(from);
  for (const to of new Set([...p.body, ...p.chrome])) {
    const t = pages.get(to);
    if (t && t.status !== 200) bad.push(`${from} -> ${to} (${t.status}${t.location ? " to " + t.location : ""})`);
  }
  for (const to of p.nofollow) nofollow.push(`${from} -> ${to}`);
}

// Per target: pages linking to it from running text (ctx), from in-page templates (tpl = body minus ctx pages), and any link at all.
const result = Object.fromEntries(ok.map((k) => [k, { ctx: inCtx.get(k)!.size, body: inBody.get(k)!.size, tpl: [...inBody.get(k)!].filter((f) => !inCtx.get(k)!.has(f)).length, all: inAll.get(k)!.size }]));
const outlinks = Object.fromEntries([...pages].filter(([, p]) => p.status === 200).map(([k, p]) => [k, { body: [...new Set(p.body)], ctx: [...new Set(p.ctx)] }]));
if (out) writeFileSync(out, JSON.stringify({ base, when: new Date().toISOString(), pages: result, bad, nofollow, outlinks }, null, 2));

type R = { ctx: number; body: number; tpl: number; all: number };
const before = compare ? (JSON.parse(readFileSync(compare, "utf8")).pages as Record<string, R>) : null;
const cell = (a: number | undefined, b: number) => (before ? `${String(a ?? 0).padStart(4)} > ${String(b).padEnd(4)}` : String(b).padStart(5));
const row = (k: string) => {
  const r = result[k] ?? { ctx: 0, body: 0, tpl: 0, all: 0 };
  const b = before?.[k];
  return `${k.padEnd(52)} ${cell(b?.ctx, r.ctx)} ${cell(b?.tpl, r.tpl)} ${cell(b?.all, r.all)}`;
};
const head = `${"page".padEnd(52)} ${"in-text".padEnd(before ? 11 : 5)} ${"template".padEnd(before ? 11 : 5)} all incl. menu/footer`;
console.log(`\n${ok.length} pages 200, ${pages.size - ok.length} non-200 discovered. Counts are linking pages${before ? ", before > after" : ""}.\n\nMONEY PAGES\n${head}`);
MONEY.forEach((k) => console.log(row(k)));
const cases = ok.filter((k) => k.startsWith("/work/") || ["/bitzer-ag-animated-explainer-video/", "/bee-bot-educational-animation/", "/bitbrawl/", "/larry-n-leonard-adult-animated-comedy-pilot/", "/dolan-christmas-animation/", "/educational-animation-series/", "/homes-by-westbay-real-estate-explainer-video/"].includes(k));
console.log(`\nCASE STUDIES\n${head}`);
cases.forEach((k) => console.log(row(k)));
const weak = ok.filter((k) => result[k].body < 3 && k !== "/").sort((a, b) => result[a].body - result[b].body);
console.log(`\nWEAK / ORPHANED (< 3 linking pages outside menu/footer): ${weak.length}\n${head}`);
weak.forEach((k) => console.log(row(k)));
console.log(`\nInternal links to redirects/404: ${bad.length}`);
bad.slice(0, 40).forEach((b) => console.log("  " + b));
console.log(`Internal links with rel=nofollow: ${nofollow.length}`);
nofollow.slice(0, 20).forEach((b) => console.log("  " + b));
