import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Explainer Video Price Index 2027 (owner 2026-12-26). Every figure on /explainer-video-price-index-2027/ and the
 * embed chart is computed here from price-index/data.csv, the anonymized source of truth (no studio names or URLs).
 * Postbuild scripts/check-price-index.ts checks the built page against the same file.
 */
export type Row = { label: string; status: "published" | "partial" | "none"; price: number | null; checked: string };

export const PRICE_INDEX_PATH = "/explainer-video-price-index-2027/";
export const PRICE_INDEX_EMBED = "/embed/price-index-chart/";

export function loadRows(csvPath = join(process.cwd(), "price-index/data.csv")): Row[] {
  const [head, ...lines] = readFileSync(csvPath, "utf8").trim().split(/\r?\n/);
  const cols = head.split(",");
  const at = (k: string) => cols.indexOf(k);
  return lines.map((l) => {
    const c = l.split(",");
    const status = c[at("status")] as Row["status"];
    if (!["published", "partial", "none"].includes(status)) throw new Error(`price-index: bad status "${status}"`);
    const raw = c[at("price_60s_from_usd")];
    return { label: c[at("label")], status, price: raw ? Number(raw) : null, checked: c[at("checked")] };
  });
}

const pct = (n: number, d: number) => Math.round((n / d) * 100);
const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function priceIndex(rows = loadRows()) {
  const total = rows.length;
  const count = (s: Row["status"]) => rows.filter((r) => r.status === s).length;
  const none = count("none");
  const published = count("published");
  const partial = count("partial");
  const prices = rows
    .filter((r) => r.status === "published")
    .map((r) => ({ label: r.label, price: r.price! }))
    .sort((a, b) => a.price - b.price);
  if (prices.some((p) => !Number.isFinite(p.price))) throw new Error("price-index: published row without a price");
  const dates = rows.map((r) => r.checked).sort();
  const [y1, m1, d1] = dates[0].split("-").map(Number);
  const [, m2, d2] = dates[dates.length - 1].split("-").map(Number);
  return {
    total,
    none,
    published,
    partial,
    nonePct: pct(none, total),
    publishedPct: pct(published, total),
    partialPct: pct(partial, total),
    prices,
    median: median(prices.map((p) => p.price)),
    min: prices[0].price,
    max: prices[prices.length - 1].price,
    /** "23 to 26 Dec 2026" */
    checkedRange: m1 === m2 ? `${d1} to ${d2} ${MONTHS[m1 - 1]} ${y1}` : `${d1} ${MONTHS[m1 - 1]} to ${d2} ${MONTHS[m2 - 1]} ${y1}`,
    /** "December 2026" */
    checkedMonth: `${MONTHS_LONG[m1 - 1]} ${y1}`,
    /** "2026-12" for Dataset temporalCoverage */
    temporal: dates[0].slice(0, 7),
  };
}

export const money = (n: number) => `$${n.toLocaleString("en-US")}`;
