import pricing from "@/content/pricing.json";

/**
 * Every published price, computed from content/pricing.json (owner 2026-12-12). Pages, the calculator, schema,
 * /pricing.md and /llms.txt all read from here, so a price changes in one place.
 */
export type TierId = "launch" | "growth" | "premium";
export type Tier = (typeof pricing.tiers)[number] & { id: TierId };
export type AiTierId = "spot" | "commercial" | "film" | "hybrid";
export type AiTier = (typeof pricing.ai.tiers)[number] & { id: AiTierId; badge?: string; featured?: boolean };

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
export const tiers = pricing.tiers as Tier[];
export const tier = (id: TierId) => tiers.find((t) => t.id === id)!;
export const aiPricing = pricing.ai;
export const aiTiers = pricing.ai.tiers as AiTier[];
export const aiMonthly = pricing.ai.monthly;
export const aiTier = (id: AiTierId) => aiTiers.find((t) => t.id === id)!;
export const aiExtraLine = `+${usd(pricing.ai.extraLength.price)} per extra ${pricing.ai.extraLength.perSeconds} seconds`;
/** The one revision sentence (pricing page, /pricing.md, /llms.txt): wording and round counts both from content/pricing.json. */
export const revisionLine = () => {
  const n = tiers.map((t) => t.revisions);
  return pricing.terms.noUnlimited.replace("{rounds}", `${n.slice(0, -1).join(", ")} or ${n.at(-1)}`);
};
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

/** Plan card data for any page, identical to /explainer-video-pricing/; "motion" applies the motion graphics modifier. */
export function planViews(category = "explainer") {
  const style = category === "motion" ? "motion" : "2d";
  return tiers.map((t) => {
    const price = priceFor(t.id, pricing.baseSeconds, style);
    return {
      id: t.id,
      name: t.name,
      subtitle: t.subtitle,
      pitch: t.pitch,
      badge: (t as { badge?: string }).badge,
      price,
      upfront: upfront(price),
      revisions: t.revisions,
      delivery: t.delivery,
      deliveryNote: (t as { deliveryNote?: string }).deliveryNote,
      button: t.button,
      features: pricing.features.map((f) => ({ label: f.label, value: (f as Record<string, string | null>)[t.id] ?? null })),
      ...cardTicks(t.id),
    };
  });
}

/**
 * Card tick list (owner 2026-12-12): every card lists everything it includes, in short labels (`card` in the
 * features rows; rows sharing a label become one bullet). Full wording stays in the plan-by-plan table.
 */
function cardTicks(id: TierId) {
  const t = tiers.find((x) => x.id === id)!;
  const ticks: string[] = [];
  for (const f of pricing.features) {
    const v = (f as Record<string, string | null>)[id];
    if (!v) continue;
    const label = `${f.card}${v.replace(/^Included/, "")}`;
    if (!ticks.includes(label)) ticks.push(label);
  }
  return { ticks: [...ticks, `${t.revisions} revision rounds per stage`] };
}

/** Short trust lines for forms and bands, from the plan rows (3 to 5 rounds). */
const revs = tiers.map((t) => t.revisions);
export const revisionsLine = `${Math.min(...revs)} to ${Math.max(...revs)} revision rounds`;
export const planPriceLine = `First ${pricing.baseSeconds} sec, ${extraLine}`;

/** Single central starting-price helper for blog/service CTAs (zero hardcoded prices in templates). */
export function startingPriceFor(category?: string) {
  const twoD = priceFor("launch");
  const motionStart = priceFor("launch", pricing.baseSeconds, "motion");
  const isMotion = category === "motion";
  const primary = isMotion ? motionStart : twoD;
  return {
    price: primary,
    formatted: usd(primary),
    motionPrice: motionStart,
    motionFormatted: usd(motionStart),
    twoDPrice: twoD,
    twoDFormatted: usd(twoD),
    rangeLabel: `From ${usd(motionStart)} (motion graphics) or ${usd(twoD)} (2D)`,
    summaryLine: isMotion
      ? `Motion graphics from ${usd(motionStart)}, character 2D from ${usd(twoD)}. Fixed price, 3 to 4 weeks.`
      : `Fixed pricing from ${usd(motionStart)} (motion graphics) or ${usd(twoD)} (character 2D).`,
  };
}

/**
 * Price tokens for copy in content/edits.json, content/services/*.json and content/posts/*.json:
 * 2D: {{price.launch}}, {{price.growth}}, {{price.premium}}, {{price.motionLaunch}}, {{price.motionGrowth}},
 *     {{price.motionPremium}}, {{price.extra}}, {{price.motionDelta}}, {{price.launch90}}, {{price.growth90}},
 *     {{price.premium90}}, {{price.launch120}}, {{price.growth120}}, {{price.premium120}}.
 * AI: {{price.ai.spot}}, {{price.ai.commercial}}, {{price.ai.film}}, {{price.ai.hybrid}}, {{price.ai.extra}},
 *     {{price.ai.spotTurnaround}}, {{price.ai.commercialTurnaround}}, {{price.ai.filmTurnaround}},
 *     {{price.ai.hybridTurnaround}}, {{price.ai.spotLength}}, {{price.ai.commercialLength}},
 *     {{price.ai.filmLength}}, {{price.ai.hybridLength}}.
 * Filled at load, so every page reads its numbers from content/pricing.json.
 */
export function fillPrices(text: string) {
  const t: Record<string, string> = {
    extra: usd(pricing.extraLength.price),
    motionDelta: usd(-motion.delta),
    "ai.extra": usd(pricing.ai.extraLength.price),
    "ai.monthly": usd(pricing.ai.monthly.price),
    // Anime is a custom quote; these are the owner's "starting from" figures (pricing.json animeFrom, 2026-12-29).
    "anime.rigged": usd(pricing.animeFrom.rigged),
    "anime.frameByFrame": usd(pricing.animeFrom.frameByFrame),
  };
  for (const x of tiers) {
    t[x.id] = usd(priceFor(x.id));
    t[`${x.id}90`] = usd(priceFor(x.id, 90));
    t[`${x.id}120`] = usd(priceFor(x.id, 120));
    t[`motion${x.id[0].toUpperCase()}${x.id.slice(1)}`] = usd(priceFor(x.id, pricing.baseSeconds, "motion"));
    t[`${x.id}Upfront`] = usd(upfront(priceFor(x.id)));
  }
  for (const a of aiTiers) {
    t[`ai.${a.id}`] = usd(a.price);
    t[`ai.${a.id}Turnaround`] = a.turnaround;
    t[`ai.${a.id}Length`] = a.length;
  }
  return text.replace(/\{\{price\.([\w.]+)\}\}/g, (m, k: string) => t[k] ?? m);
}

export { pricing };
