/**
 * Price index number check (owner 2026-12-26). Every number shown on /explainer-video-price-index-2027/ (title, meta
 * description, H1 and the <main> text) and on the /embed/price-index-chart/ page must come from price-index/data.csv,
 * or be one of our own prices from content/pricing.json. Anything else fails the build.
 *
 * Allowed numbers that are not data: the index year (2027), "60-second", "1 business day", and the owner's
 * "under $1,000 usually means templates" guidance. Style names like "2D" and "3D" (a digit followed by a letter) are not figures. Embed-code attributes inside <textarea> (width, height) are skipped.
 */
import { existsSync, readFileSync } from "node:fs";
import { priceIndex } from "../lib/priceIndex";
import { tier } from "../lib/pricing";

const PAGE = ".next/server/app/explainer-video-price-index-2027.html";
const EMBED = ".next/server/app/embed/price-index-chart.body";

if (!existsSync(PAGE)) {
  console.error(`price-index check: ${PAGE} missing (page not built)`);
  process.exit(1);
}

const d = priceIndex();
const days = d.checkedRange.match(/\d+/g) ?? [];
const allowed = new Set<number>([
  d.total, d.none, d.published, d.partial, d.nonePct, d.publishedPct, d.partialPct,
  d.median, d.min, d.max, ...d.prices.map((p) => p.price),
  ...days.map(Number), Number(d.temporal.slice(0, 4)),
  tier("launch").price, tier("premium").price,
  2027, 60, 1, 1000,
]);

const strip = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<textarea[\s\S]*?<\/textarea>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

const html = readFileSync(PAGE, "utf8");
const head = [
  html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "",
  html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "",
].join(" ");
const main = html.match(/<main[\s>][\s\S]*<\/main>/)?.[0] ?? "";
const texts: [string, string][] = [["head", head], ["page", strip(main)]];
if (existsSync(EMBED)) texts.push(["embed", strip(readFileSync(EMBED, "utf8"))]);
else console.log("price-index check: embed body not found in build output; embed skipped");

const bad: string[] = [];
for (const [where, t] of texts) {
  for (const m of t.matchAll(/\$?\d[\d,]*(?:\.\d+)?%?(?![A-Za-z\d])/g)) {
    const n = Number(m[0].replace(/[$,%]/g, ""));
    if (!allowed.has(n)) bad.push(`${where}: "${m[0]}" in "…${t.slice(Math.max(0, m.index! - 50), m.index! + 30).trim()}…"`);
  }
}
// The figures the brief fixes must also be present.
const need = [`${d.nonePct}%`, `${d.total}`, `$${d.median.toLocaleString("en-US")}`];
for (const n of need) if (!head.includes(n)) bad.push(`head: expected "${n}" in title/description`);

if (bad.length) {
  console.error(`price-index check: ${bad.length} number(s) not backed by price-index/data.csv or pricing.json`);
  for (const b of bad) console.error(`  ${b}`);
  process.exit(1);
}
console.log(`price-index check: ${texts.length} texts, every number matches price-index/data.csv (${d.total} rows) or pricing.json`);
