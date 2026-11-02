/**
 * content/keyword-map.csv from the US 16-month GSC export: one primary keyword per URL, secondaries (≥ 20 impr),
 * current position, target, and cannibalization flags. The export has no query→page column, so page assignment
 * is inferred: owner money-page plan first, then geo terms → geo pages, then title/H1/slug similarity.
 * Confirm the money pages with a GSC page-filtered export before rewriting (CONTENT-STRATEGY §1).
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

type Q = { q: string; clicks: number; impr: number; pos: number };
type Doc = { path: string; h1: string; seo: { title: string }; template: string; type: string };

const rows = readFileSync("baseline/gsc-performance-US-16m/Queries.csv", "utf8").trim().split("\n").slice(1);
// Minimal CSV field parser (queries can contain commas and quotes).
const parseCsv = (l: string) => (l.match(/("([^"]|"")*"|[^,]*)(,|$)/g) ?? []).map((f) => f.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"'));
const queries: Q[] = rows.map((l) => {
  const c = parseCsv(l);
  return { q: c[0], clicks: +c[1], impr: +c[2], pos: +c[4] };
});
const docs: Doc[] = [];
for (const d of ["content/pages", "content/posts"]) for (const f of readdirSync(d)) docs.push(JSON.parse(readFileSync(`${d}/${f}`, "utf8")));
const has = new Set(docs.map((d) => d.path));

// Owner plan (2026-11-02 §5): primary page per commercial cluster.
const plan: [RegExp, string][] = [
  [/\b(magic motion|magicmotion)/, "/"],
  [/\b3d (animation )?(studio|company|services|agency)/, "/3d-animation/"],
  [/explainer.*(cost|pric|how much)|cost of an explainer|how much does an explainer/, "/explainer-video-pricing/"],
  [/\banime\b.*(cost|pric|how much)/, "/how-much-does-anime-animation-cost/"],
  [/how long.*anime|anime.*how long/, "/how-long-does-anime-animation-take/"],
  [/\banime (studio|animation services|animation studio|animation company)|anime studio 2d|^anime animation$/, "/anime-animation-studio/"],
  [/\b2d (animation|character animation) (studio|agency|company|companies|services|studios|production)|animation studio 2d|2d animation studio for hire/, "/2d-animation-studio/"],
  [/explainer (video|videos|animation) (production|studio|company|companies|agencies|services)/, "/explainer-video-production/"],
  [/^(animation studio|video animation services)$/, "/"],
];
const geo: Record<string, string> = {
  "new york|nyc": "new-york", "los angeles|\\bla\\b": "los-angeles", chicago: "chicago", "san francisco|\\bsf\\b": "san-francisco",
  miami: "miami", austin: "austin", seattle: "seattle", texas: "texas", philadelphia: "philadelphia", boston: "boston", dallas: "dallas",
  atlanta: "atlanta", portland: "portland", "washington|\\bdc\\b": "washington-dc", sydney: "sydney", melbourne: "melbourne",
  brisbane: "brisbane", perth: "perth", adelaide: "adelaide", canberra: "canberra",
};
function geoPage(q: string): string | null {
  for (const [rx, city] of Object.entries(geo)) {
    if (!new RegExp(rx).test(q)) continue;
    const cands = /anime/.test(q)
      ? [`/anime-animation-studio-${city}/`]
      : /explainer/.test(q)
        ? [`/explainer-video-production-${city}/`, `/explainer-video-company-in-${city}/`]
        : /2d/.test(q)
          ? [`/2d-animation-services-in-${city}/`, `/animation-studio-${city}/`]
          : [`/animation-studio-${city}/`, `/explainer-video-production-${city}/`];
    const hit = cands.find((c) => has.has(c));
    if (hit) return hit;
  }
  return null;
}
const tok = (s: string) => new Set(s.toLowerCase().match(/[a-z0-9]+/g) ?? []);
function bestDoc(q: string): { path: string; score: number; runnerUp?: { path: string; score: number } } {
  const qt = tok(q);
  const scored = docs
    .map((d) => {
      const dt = tok(`${d.path.replace(/[-/]/g, " ")} ${d.h1} ${d.seo.title}`);
      let s = 0;
      qt.forEach((t) => dt.has(t) && s++);
      return { path: d.path, score: s / qt.size };
    })
    .sort((a, b) => b.score - a.score);
  return { ...scored[0], runnerUp: scored[1] };
}

type Row = { q: Q; page: string; how: string; conflict?: string };
const assigned: Row[] = queries.map((q) => {
  const g = geoPage(q.q);
  if (g) return { q, page: g, how: "geo" };
  const p = plan.find(([rx]) => rx.test(q.q));
  if (p && has.has(p[1])) return { q, page: p[1], how: "owner-plan" };
  const b = bestDoc(q.q);
  const conflict = q.impr >= 20 && b.runnerUp && b.runnerUp.score === b.score && b.score >= 0.5 ? b.runnerUp.path : undefined;
  return { q, page: b.score >= 0.5 ? b.path : "(none: content gap)", how: `similarity ${b.score.toFixed(2)}`, conflict };
});

const byPage = new Map<string, Row[]>();
assigned.forEach((r) => byPage.set(r.page, [...(byPage.get(r.page) ?? []), r]));
const target = (pos: number) => (pos <= 3 ? "hold 1-3" : pos <= 10 ? "top 3" : pos <= 20 ? "top 5" : "top 10");
const csv = ["url,primary_keyword,primary_impr,primary_pos,target,secondary_keywords_ge20impr,query_count,assignment,cannibalization"];
for (const d of docs.sort((a, b) => a.path.localeCompare(b.path))) {
  const rs = (byPage.get(d.path) ?? []).sort((a, b) => b.q.impr - a.q.impr);
  const p = rs[0];
  const sec = rs.slice(1).filter((r) => r.q.impr >= 20).map((r) => `${r.q.q} (${r.q.impr}/p${r.q.pos})`);
  const can = [...new Set(rs.filter((r) => r.conflict).map((r) => `${r.q.q}↔${r.conflict}`))].slice(0, 3);
  const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
  csv.push([d.path, esc(p?.q.q ?? ""), p?.q.impr ?? 0, p?.q.pos ?? "", p ? target(p.q.pos) : "", esc(sec.join("; ")), rs.length, p?.how ?? "no US query data", esc(can.join("; "))].join(","));
}
const gaps = (byPage.get("(none: content gap)") ?? []).sort((a, b) => b.q.impr - a.q.impr).slice(0, 25);
csv.push("", "# Content gaps: US queries with no matching page (top 25 by impressions)");
gaps.forEach((g) => csv.push(`(gap),"${g.q.q.replace(/"/g, '""')}",${g.q.impr},${g.q.pos},,,,,`));
writeFileSync("content/keyword-map.csv", csv.join("\n") + "\n");
const flagged = assigned.filter((r) => r.conflict).length;
console.log(`keyword map: ${docs.length} URLs · ${queries.length} US queries · ${byPage.get("(none: content gap)")?.length ?? 0} gap queries · ${flagged} ambiguous assignments`);
