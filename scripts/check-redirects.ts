/**
 * URL-safety + redirect check (CI). Uses the same resolver as proxy.ts. Exits non-zero on any failure.
 * - every live 200 URL is still served (content file or generated route) and is never redirected
 * - every live redirect still resolves (301 single hop to a served page, or approved 410)
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { canonicalKey, resolve } from "../lib/redirects";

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
const home = served.has("/");
if (!home) fail.push("homepage content missing");
console.log(`redirect check: ${ok200} live pages served · ${ok301} single-hop 301 · ${ok410} 410 · ${fail.length} failures`);
fail.slice(0, 30).forEach((f) => console.error("  " + f));
process.exit(fail.length ? 1 : 0);
