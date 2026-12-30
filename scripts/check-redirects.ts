/**
 * URL-safety + redirect check (CI). Uses the same resolver as proxy.ts. Exits non-zero on any failure.
 * - every live 200 URL is still served (content file or generated route) and is never redirected
 * - every live redirect still resolves (301 single hop to a served page, or approved 410)
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { canonicalKey, resolve } from "../lib/redirects";
import { pagePaths } from "./build-page-paths";

type Live = { path: string; hops?: number; finalStatus?: number; contentType?: string };
const baseline = (JSON.parse(readFileSync("baseline/live.json", "utf8")) as { pages: Live[] }).pages;

const served = new Set<string>();
for (const dir of ["content/pages", "content/posts"])
  for (const f of readdirSync(dir)) served.add((JSON.parse(readFileSync(`${dir}/${f}`, "utf8")) as { path: string }).path);
// Generated routes (archives, feeds, sitemaps, robots, KML): served by app routes, verified by seo:parity at runtime.
const generated = /^\/(blogs\/|category\/|feed\/|locations\.kml|robots\.txt|sitemap\.xml|sitemap_index\.xml|(post|page|local)-sitemap\.xml)/;
// Owner-approved: live 200 junk that now returns 410 (theme layout templates).
const approved410 = /^\/layouts\//;
// Media keep their exact path under public/.
const mediaServed = (p: string) => existsSync("public" + decodeURIComponent(p));

const fail: string[] = [];
let ok200 = 0, ok301 = 0, ok410 = 0;
/** Pages the owner merged into another one, with the exact target (2026-12-16). */
const merged: Record<string, string> = { "/explainer-video-cost-usa/": "/how-much-does-an-explainer-video-really-cost-in-2026/" };
for (const p of baseline) {
  if (p.path === "/From" || /old%20url/i.test(p.path)) continue; // placeholder rules, deleted (CLAUDE.md Phase 3.2)
  const isFile = /\.[a-z0-9]{2,5}$/i.test(p.path);
  const key = isFile ? p.path : canonicalKey(p.path.split("?")[0]);
  const r = isFile ? null : resolve(key);
  if (p.finalStatus === 200 && !p.hops) {
    if (p.path === "/404-2/") continue;
    if (p.path.startsWith("/wp-content/uploads/")) {
      if (mediaServed(p.path)) ok200++;
      else fail.push(`live media not served: ${p.path}`);
      continue;
    }
    if (r === 410 && approved410.test(p.path)) ok410++;
    else if (r !== null && (/^\/(author|category\/uncategorized)\//.test(p.path))) ok301++; // approved: noindex author archive → /about-us/ & /category/uncategorized/* → /blogs/ (owner 2026-11-21)
    else if (r !== null && r === merged[p.path]) ok301++;
    else if (r !== null) fail.push(`live 200 URL is redirected: ${p.path} → ${r}`);
    else if (!served.has(key) && !generated.test(p.path)) fail.push(`live 200 URL not served: ${p.path}`);
    else ok200++;
  } else if (p.hops) {
    if (r === 410) ok410++;
    else if (r === null && key !== p.path && (served.has(key) || generated.test(key))) ok301++; // slash/case 301 by proxy
    else if (r === null) fail.push(`live redirect lost: ${p.path}`);
    else if (resolve(r) !== null) fail.push(`chain: ${p.path} → ${r} → ${resolve(r)}`);
    else if (!served.has(r) && !generated.test(r) && r !== "/") fail.push(`redirect target not served: ${p.path} → ${r}`);
    else ok301++;
  }
}
// /blog/{slug}/ redirects only to listed pages (content/page-paths.json): a listed path must still be a page.
const listed = (JSON.parse(readFileSync("content/page-paths.json", "utf8")) as { paths: string[] }).paths;
const current = new Set(pagePaths());
for (const p of listed) if (!current.has(p)) fail.push(`content/page-paths.json lists ${p}, which is no longer a page (run npm run page-paths)`);
const unlisted = [...current].filter((p) => !listed.includes(p));
if (unlisted.length) console.warn(`  note: ${unlisted.length} page(s) not in content/page-paths.json yet, so /blog/{slug}/ 404s for them (run npm run page-paths): ${unlisted.slice(0, 5).join(" ")}`);
// Owner-approved 301s (PR B, 2026-12-30) and URLs that must stay 404.
const expect: [string, string | null][] = [
  ["/home/", "/"],
  ["/portfolio/dolan-christmas-animation/", "/dolan-christmas-animation/"],
  ["/portfolio/bitbrawl-adult-animated-fight-scene/", "/bitbrawl/"],
  ["/blog/what-is-an-explainer-video/", "/what-is-an-explainer-video/"],
  ["/blog/explainer-video-cost-usa/", "/how-much-does-an-explainer-video-really-cost-in-2026/"], // exact rule wins
  ["/blog/no-such-page/", null],
  ["/404-2/", null],
  ["/animation-3/", null],
  ["/industries/", null],
  ["/wall/noir/", null],
];
for (const [src, want] of expect) {
  const got = resolve(canonicalKey(src));
  if (got !== want) fail.push(`expected ${src} → ${want ?? "404"}, got ${got ?? "404"}`);
  else if (typeof got === "string" && (resolve(got) !== null || (!served.has(got) && !current.has(got) && got !== "/"))) fail.push(`not a single hop to a page: ${src} → ${got}`);
}
const home = served.has("/");
if (!home) fail.push("homepage content missing");
console.log(`redirect check: ${ok200} live pages served · ${ok301} single-hop 301 · ${ok410} 410 · ${fail.length} failures`);
fail.slice(0, 30).forEach((f) => console.error("  " + f));
process.exit(fail.length ? 1 : 0);
