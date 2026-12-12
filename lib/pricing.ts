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
 * Card tick list (owner 2026-12-12 redesign): Launch lists everything it includes; Growth and Premium say
 * "Everything in [previous plan], plus:" and list only what changes, all read from the features rows.
 */
function cardTicks(id: TierId) {
  const i = tiers.findIndex((t) => t.id === id);
  const val = (f: (typeof pricing.features)[number], tid: TierId) => (f as Record<string, string | null>)[tid] ?? null;
  const t = tiers[i];
  const revisions = `${t.revisions} revision rounds per stage`;
  if (i === 0) {
    const has = pricing.features.filter((f) => val(f, id)).map((f) => f.label);
    // "Editable source files" + "HD and 4K master" read as one line on the card (owner wording); "full rights" stays in
    // the plan-by-plan table on the pricing page.
    const files = has.findIndex((l) => /^Editable source files/.test(l));
    const master = has.findIndex((l) => /^HD and 4K master/.test(l));
    if (files >= 0 && master >= 0) {
      has[files] = `${has[files].replace(/ and full rights$/, "")}, ${has[master]}`;
      has.splice(master, 1);
    }
    return { plusOf: undefined as string | undefined, ticks: [...has, revisions] };
  }
  const prev = tiers[i - 1];
  const added = pricing.features.filter((f) => val(f, id) && !val(f, prev.id)).map((f) => f.label);
  const upgraded = pricing.features
    .filter((f) => val(f, id) && val(f, prev.id) && val(f, id) !== val(f, prev.id))
    .map((f) => `${f.label}${(val(f, id) ?? "").replace(/^Included/, "")}`);
  return { plusOf: prev.name, ticks: [...added, ...upgraded, revisions] };
}

/** Short trust lines for forms and bands, from the plan rows (3 to 5 rounds). */
const revs = tiers.map((t) => t.revisions);
export const revisionsLine = `${Math.min(...revs)} to ${Math.max(...revs)} revision rounds`;
export const planPriceLine = `First ${pricing.baseSeconds} sec, ${extraLine}`;

/**
 * Price tokens for copy in content/edits.json and content/services/*.json: {{price.launch}}, {{price.growth}},
 * {{price.premium}}, {{price.motionLaunch}}, {{price.motionGrowth}}, {{price.motionPremium}}, {{price.extra}}.
 * Filled at load, so a hand-written page sentence still reads its numbers from the price file.
 */
export function fillPrices(text: string) {
  const t: Record<string, string> = { extra: usd(pricing.extraLength.price) };
  for (const x of tiers) {
    t[x.id] = usd(priceFor(x.id));
    t[`motion${x.id[0].toUpperCase()}${x.id.slice(1)}`] = usd(priceFor(x.id, pricing.baseSeconds, "motion"));
    t[`${x.id}Upfront`] = usd(upfront(priceFor(x.id)));
  }
  return text.replace(/\{\{price\.(\w+)\}\}/g, (m, k: string) => t[k] ?? m);
}

export { pricing };
