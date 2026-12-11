import pricing from "@/content/pricing.json";

/**
 * Every published price, computed from content/pricing.json (owner 2026-12-12). Pages, the calculator, schema,
 * /pricing.md and /llms.txt all read from here, so a price changes in one place.
 */
export type TierId = "launch" | "growth" | "premium";
export type Tier = (typeof pricing.tiers)[number] & { id: TierId };

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
export const tiers = pricing.tiers as Tier[];
export const tier = (id: TierId) => tiers.find((t) => t.id === id)!;
export const lengths = pricing.lengths;
export const motion = pricing.styleModifiers.find((m) => m.id === "motion")!;

/** Price for a plan at a listed length (seconds), 50/50 terms. Motion graphics takes the style modifier. */
export function priceFor(id: TierId, seconds = pricing.baseSeconds, style: "2d" | "motion" = "2d") {
  const t = tier(id);
  const extra = Math.max(0, seconds - pricing.baseSeconds);
  const billable = extra <= pricing.extraLength.freeSeconds ? 0 : extra;
  const add = Math.round((billable / pricing.extraLength.perSeconds) * pricing.extraLength.price);
  return t.price + add + (style === "motion" ? motion.delta : 0);
}

/** The upfront price: 10% off, rounded to the dollar. */
export const upfront = (n: number) => Math.round(n * (1 - pricing.upfrontDiscount));
export const upfrontPct = `${Math.round(pricing.upfrontDiscount * 100)}%`;
export const multiPct = `${Math.round(pricing.multiVideo.discount * 100)}%`;
export const perMinute = `${usd(pricing.costPerMinute.min)}–${usd(pricing.costPerMinute.max)}`;
export const extraLine = `+${usd(pricing.extraLength.price)} per extra ${pricing.extraLength.perSeconds} sec (pro-rated)`;

/** "Dec 12, 2026" from the price file's real edit date. */
export function updatedLabel() {
  const d = new Date(`${pricing.updated}T12:00:00Z`);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export { pricing };
