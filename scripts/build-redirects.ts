/**
 * Phase 3: build content/redirects.json (single-hop 301 map + 410 list + pattern rules) and
 * content/redirects-changes.md (every target that differs from live, for owner approval).
 * Sources: baseline/live.json (every live redirect, incl. the 324 mu-plugin redirects), mu-plugin patterns,
 * SEO-AUDIT §6.2 re-targeting, owner decisions (2026-11-02).
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

type Live = { path: string; hops?: number; final?: string; finalStatus?: number; status?: number; sources?: string[] };
type Rule = { source: string; to: string | null; status: 301 | 410; why: string; liveTo?: string; liveStatus?: number };

const baseline = (JSON.parse(readFileSync("baseline/live.json", "utf8")) as { pages: Live[] }).pages;
const live = new Map(baseline.map((p) => [p.path, p]));

// Every URL the new site serves with 200 (imported content + archives/feeds that exist live).
const contentPaths = new Set<string>();
for (const dir of ["content/pages", "content/posts"])
  for (const f of readdirSync(dir)) contentPaths.add((JSON.parse(readFileSync(`${dir}/${f}`, "utf8")) as { path: string }).path);
for (const p of baseline) if (p.finalStatus === 200 && !p.hops && /^\/(blogs|category|feed|locations\.kml|robots\.txt|sitemap|[a-z-]+-sitemap)/.test(p.path)) contentPaths.add(p.path);
const serves = (p: string) => contentPaths.has(p);

const explainerCities = ["los-angeles", "san-francisco", "miami", "chicago", "new-york", "austin"]; // US only (owner: no AU investment)
const animeCities: Record<string, string> = { "los-angeles": "los-angeles", "san-francisco": "san-francisco", chicago: "chicago", "new-york": "new-york", seattle: "seattle", austin: "texas", dallas: "texas", houston: "texas", "san-antonio": "texas", "fort-worth": "texas", "el-paso": "texas", arlington: "texas", plano: "texas" };
const citySlug = (rest: string) => rest.replace(/\/$/, "").replace(/-(\d+)$/, "").replace(/-[a-z]{2}$/, "");

const GONE = /^\/(events?|product|product-tag|product-category|shop|layouts|services)(\/|$)|^\/[^?]+\/feed\/$/;

/** Owner + audit decisions for one source; null = keep live target. */
function retarget(src: string, liveTo: string): { to: string | null; status: 301 | 410; why: string } | null {
  if (src === "/feed/" || src === "/comments/feed/") return src === "/comments/feed/" ? { to: "/feed/", status: 301, why: "CLAUDE.md Phase 3.4" } : null;
  if (GONE.test(src)) return { to: null, status: 410, why: "owner-approved 410 (WP/WooCommerce/Events junk)" };
  let m = src.match(/^\/(?:animated-explainer-videos\/)?(?:animated-explainer-video-services-in|explainer-video-services-in)-(.+)$/);
  if (m) {
    const c = citySlug(m[1]);
    const to = explainerCities.includes(c) ? `/explainer-video-production-${c}/` : "/explainer-video-production/";
    return to === liveTo ? null : { to, status: 301, why: "SEO-AUDIT §6.2: matching explainer city page" };
  }
  m = src.match(/^\/anime-animation-services-in-(.+)$/);
  if (m) {
    const c = animeCities[citySlug(m[1])];
    return { to: c ? `/anime-animation-studio-${c}/` : "/anime-animation-studio/", status: 301, why: "SEO-AUDIT §6.2: anime intent → anime page" };
  }
  if (src.startsWith("/portfolio/") && liveTo === "/") return { to: "/animation-portfolio/", status: 301, why: "owner: /portfolio/* → case study else /animation-portfolio/" };
  if (/^\/(author|team)\//.test(src)) return { to: "/about-us/", status: 301, why: "SEO-AUDIT §6.2 / CLAUDE.md 3.4" };
  const home: Record<string, string> = {
    "/anime/": "/anime-animation-studio/",
    "/nft/": "/anime-animation-studio/",
    "/a-beginners-guide-to-2d-animation-with-magic-motion-studio/": "/2d-animation-studio/",
    "/2d-animation/": "/2d-animation-studio/",
    "/blog-classic/": "/blogs/",
    "/category/animation/": "/blogs/",
    "/faqs/": "/explainer-video-pricing/",
    "/top-animation-services-for-your-business/": "/2d-animation-studio/",
  };
  if (home[src] && liveTo === "/") return { to: home[src], status: 301, why: "SEO-AUDIT §6.2: redirect-to-home → relevant page" };
  return null;
}

// New 301s for URLs that 404 live but have impressions or internal links (SEO-AUDIT §6.2, owner decisions).
const added: Record<string, [string, string]> = {
  "/how-explainer-videos-improve-customer-education/": ["/explainer-video-production/", "404 with impressions"],
  "/ai-explainer-video/": ["/explainer-video-production/", "404 with impressions"],
  "/animation-cost-guide/": ["/animation-video-cost/", "404 with impressions"],
  "/animation-cost-per-minute/": ["/animation-video-cost/", "404 with impressions"],
  "/animating-cost/": ["/animation-video-cost/", "404 with impressions"],
  "/service-areas-us/": ["/explainer-video-production/", "404 with impressions"],
  "/anime-v-cartoon-animation/": ["/anime-vs-cartoon-animation/", "404 with impressions"],
  "/anime-vs-cartoon-animation-every-key-difference-explained/": ["/anime-vs-cartoon-animation/", "404 with impressions"],
  "/how-how-much-does-anime-animation-cost/": ["/how-much-does-anime-animation-cost/", "404 with impressions"],
  "/vtuber-animation-studio/": ["/vtuber-animation-studio-usa/", "owner-approved: dead internal link → exact match"],
  "/anime-pilot-production/": ["/anime-pilot-production-studio/", "owner-approved: dead internal link → exact match"],
  "/educational-animation/": ["/explainer-video-production/", "owner: dead internal link"],
  "/explainer-videos-for-pitch-decks/": ["/startup-explainer-video/", "dead internal link → closest live page"],
  "/how-to-use-explainer-video-on-a-landing-page/": ["/how-to-use-an-explainer-video-on-a-landing-page/", "SEO_FIXES §3: dead internal link → same post"],
  "/animated-real-estate-video-vs-property-walkthrough/": ["/animated-real-estate-video/", "SEO_FIXES §3: dead internal link → same topic post"],
  "/blog/explainer-video-cost-australia/": ["/explainer-video-cost-australia/", "dead internal link → same post"],
  "/blog/explainer-video-cost-usa/": ["/how-much-does-an-explainer-video-really-cost-in-2026/", "dead internal link → merged post (owner 2026-12-16)"],
  // SEO_FIXES §3 (2026-12-10): old URLs that 404 and have a close match.
  "/animated-explainer-video/": ["/explainer-video-production/", "SEO_FIXES §3: 404 → closest live page"],
  "/animated-explainer-videos/": ["/explainer-video-production/", "SEO_FIXES §3: 404 → closest live page"],
  "/corporate-video-animation/": ["/corporate-explainer-video/", "SEO_FIXES §3: 404 → closest live page"],
  "/explainer-video-company-australia/": ["/best-explainer-video-companies-in-australia/", "SEO_FIXES §3: 404 → closest live page"],
  "/explainer-video-script/": ["/how-to-write-an-explainer-video-script/", "SEO_FIXES §3: 404 → closest live page"],
};

const rules = new Map<string, Rule>();
for (const p of baseline) {
  if (!p.hops || !p.final) continue;
  if (p.path === "/From" || /old%20url/i.test(p.path)) continue; // placeholder rules in the Redirection plugin
  const liveTo = p.final;
  const r = retarget(p.path, liveTo);
  rules.set(p.path, r ? { source: p.path, ...r, liveTo, liveStatus: p.status } : { source: p.path, to: liveTo, status: 301, why: "same as live", liveTo, liveStatus: p.status });
}
// Live-200 author archives are noindex with no GSC data: 301 to /about-us/ (CLAUDE.md Phase 3.4).
for (const p of baseline)
  if (/^\/author\//.test(p.path) && p.finalStatus === 200 && !p.hops)
    rules.set(p.path, { source: p.path, to: "/about-us/", status: 301, why: "CLAUDE.md 3.4: noindex author archive → /about-us/", liveStatus: 200, liveTo: "(200, noindex)" });
// Owner decision D-4 (2026-11-02): retire the Dolan case study (Disney-character resemblance) at launch.
// Dolan: retired 2026-11 (owner D-4), published again 2026-11-20 (owner plan): no redirect.
for (const [src, [to, why]] of Object.entries(added)) {
  const l = live.get(src) ?? live.get(src.replace(/\/$/, ""));
  if (rules.has(src) || (l && l.finalStatus === 200 && !l.hops)) continue;
  rules.set(src, { source: src, to, status: 301, why, liveStatus: l?.finalStatus ?? 404 });
}
// US GSC URLs that 404 live (owner: US data is primary).
for (const line of readFileSync("baseline/gsc-performance-US-16m/Pages.csv", "utf8").split("\n").slice(1)) {
  const u = line.split(",")[0];
  if (!u) continue;
  const src = new URL(u).pathname;
  if (rules.has(src) || live.get(src)?.finalStatus !== 404) continue;
  const r = retarget(src, "/");
  if (r) rules.set(src, { source: src, ...r, liveStatus: 404 });
}

// Hand-added rules (owner-approved, previously patched into redirects.json by hand). Applied last and
// unconditionally, so they win over live 200s and live targets and survive every rebuild.
const manual: Record<string, [string, string]> = {
  "/category/uncategorized/": ["/blogs/", "owner: empty category archive → blog index"],
  "/category/uncategorized/page/2/": ["/blogs/", "owner: empty category archive → blog index"],
  "/category/uncategorized/page/3/": ["/blogs/", "owner: empty category archive → blog index"],
  "/category/uncategorized/page/4/": ["/blogs/", "owner: empty category archive → blog index"],
  "/category/uncategorized/page/5/": ["/blogs/", "owner: empty category archive → blog index"],
  "/explainer-video-new-york/": ["/explainer-video-production-new-york/", "owner: duplicate NY page → NY city page"],
  "/magic-motion-studio-explainer-video-pricing/": ["/explainer-video-pricing/", "owner: duplicate pricing page → pricing"],
  "/magic-motion-studio/": ["/", "owner: brand duplicate → home"],
  "/magicmotionstudio.com/": ["/", "malformed self-domain path → home"],
  "/magicmotionstudio.com/how-long-does-2d-animation-take/": ["/how-long-does-2d-animation-take/", "malformed self-domain path → same post"],
  "/magicmotionstudio.com/how-much-does-anime-animation-cost/": ["/how-much-does-anime-animation-cost/", "malformed self-domain path → same post"],
  "/explainer-video-cost-usa/": ["/how-much-does-an-explainer-video-really-cost-in-2026/", "owner 2026-12-16: US cost post merged into the main explainer cost guide"],
  "/google-workspace-security-video/": ["/cybersecurity-explainer-video/", "owner 2026-12-11: case study renamed (Google was not the client)"],
  "/home/": ["/", "owner 2026-12-30 (PR B): old WordPress home slug → home"],
  "/portfolio/dolan-christmas-animation/": ["/dolan-christmas-animation/", "owner 2026-12-30 (PR B): old portfolio URL → case study"],
  "/portfolio/bitbrawl-adult-animated-fight-scene/": ["/bitbrawl/", "owner 2026-12-30 (PR B): old portfolio URL → case study"],
};
for (const [src, [to, why]] of Object.entries(manual)) {
  const l = live.get(src) ?? live.get(src.replace(/\/$/, ""));
  rules.set(src, { source: src, to, status: 301, why, liveTo: l?.final, liveStatus: l?.finalStatus ?? 404 });
}

// Pattern rules from mms-explainer-seo.php (catch any future/unknown city), re-targeted per §6.2 at runtime.
const patterns = [
  { match: "^/(?:animated-explainer-videos/)?(?:animated-explainer-video-services-in|explainer-video-services-in|animated-explainer-videos-in|explainer-videos-in|explainer-video-production-in|best-explainer-video-company-in)-([a-z0-9-]+)/?$", kind: "explainer-city" },
  { match: "^/anime-animation-services-in-([a-z0-9-]+)/?$", kind: "anime-city" },
  { match: "^/(?:2d-animation-in|animation-services-in|animation-studio-in)-([a-z0-9-]+)/?$", kind: "2d-city" },
  { match: "^/(?:events?|product|product-tag|product-category|shop|layouts|services)(?:/.*)?$", kind: "gone" },
];

// Verify single hop: every destination must be served with 200 by the new site and not be a redirect source.
const problems: string[] = [];
for (const r of rules.values()) {
  if (r.status !== 301 || !r.to) continue;
  if (rules.has(r.to)) problems.push(`chain: ${r.source} → ${r.to} → ${rules.get(r.to)!.to}`);
  else if (!serves(r.to)) problems.push(`target not served: ${r.source} → ${r.to}`);
}

const list = [...rules.values()].sort((a, b) => a.source.localeCompare(b.source));
writeFileSync(
  "content/redirects.json",
  JSON.stringify(
    {
      generated: new Date().toISOString(),
      citiesExplainer: explainerCities,
      citiesAnime: animeCities,
      exact: Object.fromEntries(list.filter((r) => r.status === 301).map((r) => [r.source, r.to])),
      gone: list.filter((r) => r.status === 410).map((r) => r.source),
      patterns,
    },
    null,
    1,
  ) + "\n",
);

const changed = list.filter((r) => r.why !== "same as live");
const byWhy = new Map<string, Rule[]>();
changed.forEach((r) => byWhy.set(r.why, [...(byWhy.get(r.why) ?? []), r]));
let md = `# Redirect changes for owner approval\n\nGenerated ${new Date().toISOString().slice(0, 10)} by \`scripts/build-redirects.ts\`. ${list.length} rules total: ${list.filter((r) => r.why === "same as live").length} unchanged from live, **${changed.length} changed or new** (below). All 301s are single-hop to a page that returns 200 on the new site.\n\n`;
md += `| Group | Rules |\n|---|---|\n${[...byWhy].map(([w, rs]) => `| ${w} | ${rs.length} |`).join("\n")}\n\n`;
for (const [w, rs] of byWhy) {
  md += `## ${w} (${rs.length})\n\n| Source | Live today | New |\n|---|---|---|\n`;
  md += rs.map((r) => `| \`${r.source}\` | ${r.liveStatus === 404 ? "404" : r.liveStatus === 200 ? "200 (noindex)" : `301 → \`${r.liveTo}\``} | ${r.status === 410 ? "**410 Gone**" : `301 → \`${r.to}\``} |`).join("\n") + "\n\n";
}
writeFileSync("content/redirects-changes.md", md);
console.log(`rules ${list.length} · unchanged ${list.length - changed.length} · changed/new ${changed.length} · 410 ${list.filter((r) => r.status === 410).length} · problems ${problems.length}`);
problems.slice(0, 20).forEach((p) => console.error("  " + p));
process.exit(problems.length ? 1 : 0);
