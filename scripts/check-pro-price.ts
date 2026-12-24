/**
 * Postbuild price check (owner 2026-12-12, updated 2026-12-24 for separate AI packages).
 * Reads every expected price from content/pricing.json, then scans the built pages (.next/server/app/**\/*.html):
 * - Non-AI pages: validates 2D plans (Animate Only / Growth / Premium) against pricing.tiers, rejects old 2D prices
 *   (from $2,500 etc.), and fails if any AI package name appears in a 2D price table.
 * - AI pages (/ai-video-production/, /ai-commercial-production/, /ai-video-cost/, /ai-animation-studio/):
 *   validates AI packages strictly against pricing.ai.tiers, and fails if any 2D plan name appears on an AI page.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import pricing from "../content/pricing.json";
import { isAiPath } from "../lib/aiLaunch";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const up = (n: number) => Math.round(n * (1 - pricing.upfrontDiscount));
const base = pricing.baseSeconds;
const at = (price: number, s: number) => price + (s - base <= pricing.extraLength.freeSeconds ? 0 : Math.round(((s - base) / pricing.extraLength.perSeconds) * pricing.extraLength.price));
const motion = pricing.styleModifiers.find((m) => m.id === "motion")!.delta;
const bad: string[] = [];

// 1. 2D price file self-consistency: categories match the plans, motion is the modifier applied to every plan.
const tier = Object.fromEntries(pricing.tiers.map((t) => [t.id, t.price])) as Record<"launch" | "growth" | "premium", number>;
for (const c of pricing.categories) {
  const want = c.id === "motion" ? [tier.launch + motion, tier.growth + motion, tier.premium + motion] : [tier.launch, tier.growth, tier.premium];
  const got = [c.starter, c.pro, c.premium];
  if (want.join() !== got.join()) bad.push(`content/pricing.json category ${c.id}: ${got.join("/")} should be ${want.join("/")}`);
}
if (!(tier.launch < tier.growth && tier.growth < tier.premium)) bad.push("content/pricing.json: plans must rise in price, first to last");

// 1b. AI price set self-consistency (separate from 2D).
const aiTiers = pricing.ai.tiers as { id: string; name: string; length: string; seconds: number; price: number; turnaround: string }[];
const aiMonthly = pricing.ai.monthly;
const aiExtra = pricing.ai.extraLength.price;
for (let i = 1; i < aiTiers.length; i++) {
  if (!(aiTiers[i - 1].price < aiTiers[i].price)) bad.push(`content/pricing.json ai.tiers: prices must rise (${aiTiers[i - 1].name} ${aiTiers[i - 1].price} vs ${aiTiers[i].name} ${aiTiers[i].price})`);
}
if (!(aiExtra > 0)) bad.push("content/pricing.json ai.extraLength.price must be positive");
if (!(aiMonthly.price > 0)) bad.push("content/pricing.json ai.monthly.price must be positive");
const aiByName = Object.fromEntries([
  ...aiTiers.map((t) => [t.name, t]),
  [aiMonthly.name, { id: aiMonthly.id, name: aiMonthly.name, length: "monthly", seconds: 0, price: aiMonthly.price, turnaround: "monthly" }],
]);
const aiAllowed = (t: (typeof aiTiers)[number], withExtra: boolean) => {
  const s = new Set<number>([t.price, ...(t.id !== "monthly" ? [up(t.price)] : [])]);
  if (withExtra && t.id !== "monthly") for (let k = 1; k <= 4; k++) s.add(t.price + k * aiExtra);
  return s;
};
const AI_NAMES = [...aiTiers.map((t) => t.name), aiMonthly.name].map((n) => n.replace(/[+]/g, "\\+").replace(/ /g, "\\s+")).join("|");
const AI_ALL_PRICES = new Set<number>([...aiTiers.flatMap((t) => [t.price, up(t.price)]), aiMonthly.price]);

// 2. Every price a non-AI page may print for each 2D plan.
const allowed = (id: keyof typeof tier, lengths: boolean, style: "any" | "motion") => {
  const secs = lengths ? pricing.lengths.map((l) => l.seconds) : [base];
  const styles = style === "motion" ? [motion] : [0, motion];
  return new Set(secs.flatMap((s) => styles.flatMap((d) => [at(tier[id] + d, s), up(at(tier[id] + d, s))])));
};
// Plan names from content/pricing.json, plus "Launch" (the first plan's old name, still used on the AU pages).
const NAME: Record<string, keyof typeof tier> = { Launch: "launch", ...Object.fromEntries(pricing.tiers.map((t) => [t.name, t.id as keyof typeof tier])) };
const NAMES = Object.keys(NAME).map((n) => n.replace(/ /g, "\\s+")).join("|");
const TWO_D_PLAN_NAMES_STRICT = pricing.tiers.map((t) => t.name.replace(/ /g, "\\s+")).join("|");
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
let aiChecked = 0;
for (const file of pages(root)) {
  const route = `/${file.slice(root.length + 1).replace(/\.html$/, "").replace(/^index$/, "")}/`.replace(/\/+$/, "/");
  const html = readFileSync(file, "utf8");
  const text = html
    .replace(/<script(?![^>]*ld\+json)[^>]*>[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
  checked++;

  if (isAiPath(route)) {
    aiChecked++;
    // Rule: 2D plan names must NEVER appear on AI pages.
    const twoDLeak = text.match(new RegExp(`\\b(${TWO_D_PLAN_NAMES_STRICT})\\b(?!\\s+(?:marketing|teams?|stage|strategy|quality|studios?|agenc|brands?))`, "g"));
    if (twoDLeak) {
      for (const hit of [...new Set(twoDLeak)]) {
        bad.push(`${route}: 2D plan name "${hit}" must not appear on an AI page`);
      }
    }
    // Check AI package name + price pairings against pricing.ai.tiers.
    const aiRe = new RegExp(`\\b(${AI_NAMES})(?: package| plan)?(?: is| at| costs?| for| starts at| from| [0-9]+\\s*sec(?:\\s*\\+\\s*[0-9]+\\s*sec cutdown)?)?:?\\s*\\(?\\$([\\d,]+)|\\$([\\d,]+)\\s*\\((${AI_NAMES})\\b`, "g");
    for (const m of text.matchAll(aiRe)) {
      const name = (m[1] ?? m[4]).replace(/\s+/g, " ");
      const n = Number((m[2] ?? m[3]).replace(/,/g, ""));
      const ctx = text.slice(Math.max(0, m.index! - 40), m.index! + m[0].length + 40);
      const t = aiByName[name];
      if (!t) continue;
      const ok = aiAllowed(t, /extra|90|120|2[- ]?min/i.test(ctx));
      if (!ok.has(n)) bad.push(`${route}: "${m[0].trim()}" (${name} is ${[...ok].map(usd).join(", ")})`);
    }
    // Check "from $X" / "starts at $X" on AI pages must match a published AI package price.
    for (const m of text.matchAll(/\b(?:[Ff]rom|start(?:s|ing)? at|[Pp]ackages? start at)\s+\$([\d,]+)\b/g)) {
      const n = Number(m[1].replace(/,/g, ""));
      const ctx = text.slice(Math.max(0, m.index! - 120), m.index! + 40);
      if (/market|typical|freelanc|agenc|studios? (charge|typically)|range|between/i.test(ctx)) continue;
      if (!AI_ALL_PRICES.has(n)) bad.push(`${route}: unexpected AI starting price "${m[0]}" (expected ${[...AI_ALL_PRICES].map(usd).join(", ")})`);
    }
    continue;
  }

  const motionPage = route === "/motion-graphics-services/";
  // Rule: AI package prices/names must never appear inside any 2D price table.
  for (const tbl of html.matchAll(/<table\b[\s\S]*?<\/table>/gi)) {
    const tblText = tbl[0].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    const has2d = new RegExp(`\\b(${TWO_D_PLAN_NAMES_STRICT})\\b`).test(tblText);
    const aiInTbl = tblText.match(new RegExp(`\\b(${AI_NAMES})\\b`));
    if (has2d && aiInTbl) bad.push(`${route}: AI package "${aiInTbl[1]}" appears inside a 2D price table`);
  }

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

console.log(
  `price check: 2D ${pricing.tiers.map((t) => `${t.name} ${usd(t.price)}`).join(" / ")} (motion ${usd(motion)}) | AI ${aiTiers.map((t) => `${t.name} ${usd(t.price)}`).join(" / ")}; ${checked} pages (${aiChecked} AI), ${bad.length} problems`,
);
bad.forEach((b) => console.log("  " + b));
process.exit(bad.length ? 1 : 0);
