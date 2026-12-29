/**
 * Future "Updated" date gate (owner 2026-12-30, PR A2). Scans every built page in .next/server/app (visible text,
 * head tags, structured data and the inline flight data) for an "Updated <date>" line and fails (exit 1) when the
 * date is later than the build date. A month-only date ("Updated August 2027") counts as later only when its month
 * is after the build month. Runs automatically after `next build` (npm "postbuild").
 * Why: year edits once turned "Updated August 2026" excerpts in OG descriptions into "Updated August 2027".
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = ".next/server/app";
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const MONTH = "(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\\.?";
// "Updated: August 2027", "Updated 11 October 2027", "Updated Jan 5, 2027", "Updated on 2027-01-05".
const PATTERNS = [
  new RegExp(`Updated:?\\s+(?:on\\s+)?(?:(\\d{1,2})\\s+)?${MONTH}\\s+(?:(\\d{1,2}),?\\s+)?(20\\d\\d)`, "gi"),
  /Updated:?\s+(?:on\s+)?(20\d\d)-(\d{2})-(\d{2})/gi,
];

const now = new Date();
const build = [now.getFullYear(), now.getMonth() + 1, now.getDate()] as const;
const later = (y: number, m: number, d: number | null) =>
  y !== build[0] ? y > build[0] : m !== build[1] ? m > build[1] : d !== null && d > build[2];

if (!existsSync(ROOT)) {
  console.error("check-updated-dates: no build output, run next build first");
  process.exit(1);
}
const files: string[] = [];
const walk = (dir: string) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) files.push(p);
  }
};
walk(ROOT);

const decode = (s: string) =>
  s
    .replace(/\\u0026/g, "&")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&middot;|&#183;/g, "·")
    .replace(/&amp;/g, "&")
    .replace(/\\u003c/g, "<")
    .replace(/\s+/g, " ");
// Raw HTML keeps attribute values (og:description, twitter:description); the tag-stripped copy joins visible text
// that markup splits ("Updated <span>August</span> 2027").
const views = (html: string) => [decode(html), decode(html).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ")];

const hits = new Map<string, Set<string>>();
for (const f of files) {
  const [raw, text] = views(readFileSync(f, "utf8"));
  const key = f.replace(ROOT, "").replace(/\.html$/, "/").replace(/\/index\/$/, "/");
  const add = (m: string) => (hits.get(key) ?? hits.set(key, new Set()).get(key)!).add(m);
  for (const t of [raw, text]) {
    for (const m of t.matchAll(PATTERNS[0])) {
      const month = MONTHS.indexOf(m[2].slice(0, 3).toLowerCase()) + 1;
      const day = m[1] ?? m[3];
      if (later(Number(m[4]), month, day ? Number(day) : null)) add(m[0]);
    }
    for (const m of t.matchAll(PATTERNS[1])) if (later(Number(m[1]), Number(m[2]), Number(m[3]))) add(m[0]);
  }
}

const date = build.map((n) => String(n).padStart(2, "0")).join("-");
if (hits.size) {
  console.error(`check-updated-dates: ${hits.size} page(s) show an "Updated" date after the build date (${date}):`);
  for (const [page, set] of hits) console.error(`  ${page}  ${[...set].join(" | ")}`);
  process.exit(1);
}
console.log(`check-updated-dates: ${files.length} pages, no "Updated" date after ${date}`);
