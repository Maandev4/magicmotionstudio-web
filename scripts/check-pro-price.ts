/**
 * Postbuild price check (owner 2026-12-12). Reads every expected price from content/pricing.json, then scans the built
 * pages (.next/server/app/**\/*.html) and fails if a page names Launch, Growth or Premium next to any other price, if
 * the motion graphics page shows anything but the motion prices, or if the price file disagrees with itself.
 * AU pages (AU$ amounts) are skipped: they keep their published AUD prices until the AU phase.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import pricing from "../content/pricing.json";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const up = (n: number) => Math.round(n * (1 - pricing.upfrontDiscount));
const base = pricing.baseSeconds;
const at = (price: number, s: number) => price + (s - base <= pricing.extraLength.freeSeconds ? 0 : Math.round(((s - base) / pricing.extraLength.perSeconds) * pricing.extraLength.price));
const motion = pricing.styleModifiers.find((m) => m.id === "motion")!.delta;
const bad: string[] = [];

// 1. The price file agrees with itself: categories match the plans, motion is the modifier applied to every plan.
const tier = Object.fromEntries(pricing.tiers.map((t) => [t.id, t.price])) as Record<"launch" | "growth" | "premium", number>;
for (const c of pricing.categories) {
  const want = c.id === "motion" ? [tier.launch + motion, tier.growth + motion, tier.premium + motion] : [tier.launch, tier.growth, tier.premium];
  const got = [c.starter, c.pro, c.premium];
  if (want.join() !== got.join()) bad.push(`content/pricing.json category ${c.id}: ${got.join("/")} should be ${want.join("/")}`);
}
if (!(tier.launch < tier.growth && tier.growth < tier.premium)) bad.push("content/pricing.json: plans must rise in price, first to last");

// 2. Every price a page may print for each plan: the 60-second price in both styles, 50/50 or upfront, and (when the
//    sentence names a length) the listed lengths too.
const allowed = (id: keyof typeof tier, lengths: boolean, style: "any" | "motion") => {
  const secs = lengths ? pricing.lengths.map((l) => l.seconds) : [base];
  const styles = style === "motion" ? [motion] : [0, motion];
  return new Set(secs.flatMap((s) => styles.flatMap((d) => [at(tier[id] + d, s), up(at(tier[id] + d, s))])));
};
// Plan names from content/pricing.json, plus "Launch" (the first plan's old name, still used on the AU pages).
const NAME: Record<string, keyof typeof tier> = { Launch: "launch", ...Object.fromEntries(pricing.tiers.map((t) => [t.name, t.id as keyof typeof tier])) };
const NAMES = Object.keys(NAME).map((n) => n.replace(/ /g, "\\s+")).join("|");
const LENGTH = /\b(90|120|180)[- ]?sec|\b[23][- ]min|minute/i;

function* pages(dir: string): Generator<string> {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) yield* pages(p);
    else if (f.endsWith(".html")) yield p;
  }
}
const root = ".next/server/app";
let checked = 0;
for (const file of pages(root)) {
  const route = `/${file.slice(root.length + 1).replace(/\.html$/, "").replace(/^index$/, "")}/`.replace(/\/+$/, "/");
  const html = readFileSync(file, "utf8");
  const text = html
    .replace(/<script(?![^>]*ld\+json)[^>]*>[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
  const motionPage = route === "/motion-graphics-services/";
  checked++;
  // "Growth $4,000", "Launch plan at $3,500", "Premium ($5,500)", "$3,500 (Launch" ...
  // Only plan name + connector words + price, so a button arrow or a market tier ("Premium US agencies") never counts.
  const re = new RegExp(`\\b(${NAMES})(?: plan| explainer video plan| production plan)?(?: is| at| costs?| for| starts at| from)*:?\\s*\\(?(?<!AU)\\$([\\d,]+)|(?<!AU)\\$([\\d,]+)\\s*\\((${NAMES})\\b`, "g");
  for (const m of text.matchAll(re)) {
    const name = (m[1] ?? m[4]).replace(/\s+/g, " ");
    const n = Number((m[2] ?? m[3]).replace(/,/g, ""));
    const ctx = text.slice(Math.max(0, m.index! - 40), m.index! + m[0].length + 40);
    // Five-figure amounts next to a tier word are market tables ("Premium $20,000"), never one of our plans.
    if (n >= 10000) continue;
    // A range ("Premium ($3,000 to $4,000)") is a market or tier estimate, not a plan price.
    if (/^\s*(?:to|–|-)\s*\$/.test(text.slice(m.index! + m[0].length, m.index! + m[0].length + 6))) continue;
    const ok = allowed(NAME[name], LENGTH.test(ctx), motionPage ? "motion" : "any");
    if (!ok.has(n)) bad.push(`${route}: "${m[0].trim()}" (${name} is ${[...ok].map(usd).join(", ")})`);
  }
  // The old prices must be gone from every plan, hero and menu line ("from $2,500", "From $2,999").
  for (const m of text.matchAll(/\b(?:[Ff]rom|start(?:s|ing)? at|[Pp]lans start at)\s+\$(2,500|2,999|3,450|4,499)\b/g)) {
    const ctx = text.slice(Math.max(0, m.index! - 300), m.index! + 40);
    if (/market|typical|freelanc|agenc|studios? (charge|typically)|range|between/i.test(ctx)) continue;
    bad.push(`${route}: old price "${m[0]}"`);
  }
  // Motion graphics page: its hero and cards show the motion prices.
  if (motionPage && !text.includes(`from ${usd(tier.launch + motion)}`)) bad.push(`${route}: no "from ${usd(tier.launch + motion)}"`);
}

console.log(`price check: ${pricing.tiers.map((t) => `${t.name} ${usd(t.price)}`).join(" / ")}, motion ${usd(motion)}; ${checked} pages, ${bad.length} problems`);
bad.forEach((b) => console.log("  " + b));
process.exit(bad.length ? 1 : 0);
