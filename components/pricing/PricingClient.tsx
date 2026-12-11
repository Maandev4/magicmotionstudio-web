"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { Check, Minus } from "lucide-react";
import { track } from "@/lib/track";

/** Plan data handed down from content/pricing.json by the server (PricingBlocks), so no price is typed here. */
export type PlanView = {
  id: "launch" | "growth" | "premium";
  name: string;
  subtitle: string;
  pitch: string;
  badge?: string;
  price: number;
  upfront: number;
  revisions: number;
  delivery: string;
  deliveryNote?: string;
  button: string;
  features: { label: string; value: string | null }[];
};

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const BTN = "inline-flex min-h-14 w-full items-center justify-center rounded-full px-4 sm:px-6 font-[family-name:var(--font-display)] text-[17px] font-bold transition";

/** Hands the chosen plan or calculator inputs to the quote form (QuotePanel listens for "mms:lock") and scrolls to it. */
function lock(message: string, budget: string | undefined, label: string, location = "pricing") {
  window.dispatchEvent(new CustomEvent("mms:lock", { detail: { message, budget } }));
  const book = document.getElementById("book");
  book?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  window.setTimeout(() => book?.querySelector<HTMLElement>("input[name=name], input, textarea")?.focus({ preventScroll: true }), 450);
  track("cta_click", { label, location });
}

function budgetFor(n: number, budgets: string[]) {
  // budgets: "Under $3,500", "$3,500-$5,000", "$5,000-$10,000", "$10,000+" (pricing.json); pick the band holding n.
  const bands = budgets.map((b) => {
    const nums = [...b.matchAll(/\$([\d,]+)/g)].map((m) => Number(m[1].replace(/,/g, "")));
    return { b, lo: /^Under/i.test(b) ? 0 : nums[0], hi: /^Under/i.test(b) ? nums[0] : /\+$/.test(b) ? Infinity : nums[1] };
  });
  return bands.find((x) => n >= x.lo && n < x.hi)?.b ?? bands.find((x) => n === x.hi)?.b;
}

/** Pay 50/50 | Pay upfront toggle + the three plan cards (Growth first on mobile). */
export function PlanCards({
  plans,
  budgets,
  aboveLine,
  copy,
  srSuffix = "explainer video plan",
  location = "pricing",
  mobile = "stack",
}: {
  /** Under lg: "stack" (Growth first) on the pricing page; "swipe" (one row, Growth first, next card peeking) on service pages. */
  mobile?: "stack" | "swipe";
  plans: PlanView[];
  budgets: string[];
  aboveLine?: string;
  copy: { pct: string; priceLine: string };
  /** Screen-reader words after the plan name in its H3 (page wording, e.g. "production plan"). */
  srSuffix?: string;
  /** GA4 cta_click location. */
  location?: string;
}) {
  const [upfront, setUpfront] = useState(false);
  return (
    <div>
      {aboveLine && <p className="mb-5 max-w-[60ch] text-[17px] leading-relaxed text-ink-2">{aboveLine}</p>}
      <div role="radiogroup" aria-label="Payment terms" className="inline-flex rounded-full border-2 border-line bg-white p-1">
        {[
          { v: false, label: "Pay 50/50" },
          { v: true, label: `Pay upfront, save ${copy.pct}` },
        ].map((o) => (
          <button
            key={o.label}
            type="button"
            role="radio"
            aria-checked={upfront === o.v}
            onClick={() => setUpfront(o.v)}
            className={`min-h-11 whitespace-nowrap rounded-full px-4 font-[family-name:var(--font-display)] text-[15px] font-bold transition-colors sm:px-5 ${upfront === o.v ? "bg-ink text-white" : "text-ink hover:bg-panel"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
      <div
        className={
          mobile === "swipe"
            ? "relative mt-8 -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-4 [scrollbar-width:none] sm:-mx-10 sm:scroll-px-10 sm:px-10 lg:mx-0 lg:grid lg:grid-cols-3 lg:items-stretch lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0"
            : "mt-8 grid gap-6 lg:grid-cols-3 lg:items-stretch"
        }
        {...(mobile === "swipe" ? { role: "region", "aria-label": "Plans, swipe for more", tabIndex: 0 } : {})}
      >
        {plans.map((p) => {
          const featured = !!p.badge;
          const shown = upfront ? p.upfront : p.price;
          return (
            <article
              key={p.id}
              aria-labelledby={`plan-${p.id}`}
              className={`flex flex-col rounded-[28px] p-6 lg:p-8 ${mobile === "swipe" ? "w-[85%] max-w-[380px] shrink-0 snap-start lg:w-auto lg:max-w-none" : ""} ${featured ? "order-first border-2 border-ink bg-white shadow-[0_20px_60px_rgb(13_13_30/0.12)] lg:order-none" : "border-2 border-line bg-white"}`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 id={`plan-${p.id}`} className="font-[family-name:var(--font-display)] !text-[28px] font-black tracking-[-0.02em]">
                  {p.name}
                  <span className="sr-only"> {srSuffix}</span>
                </h3>
                {p.badge && <span className="whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-3 py-1 font-[family-name:var(--font-display)] text-[13px] font-bold text-ink">{p.badge}</span>}
              </div>
              <p className="mt-1 font-[family-name:var(--font-display)] text-[17px] font-bold text-pink-ink">{p.subtitle}</p>
              <p className="mt-3 text-[16px] leading-relaxed text-muted lg:min-h-[4.875em]">{p.pitch}</p>
              <div className="mt-6" aria-live="polite">
                {/* Upfront: the 50/50 price struck through and the tag sit on their own line, so every card's price lines up. */}
                <p className={`flex h-7 items-center gap-2.5 ${upfront ? "" : "invisible"}`} aria-hidden={!upfront}>
                  <s className="text-[19px] font-semibold text-muted">
                    <span className="sr-only">Was </span>
                    {money(p.price)}
                  </s>
                  <span className="rounded-full bg-pink px-2.5 py-0.5 font-[family-name:var(--font-display)] text-[13px] font-bold text-white">{copy.pct} off</span>
                </p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-[clamp(44px,4.4vw,52px)] font-black leading-none tracking-[-0.03em]">{money(shown)}</p>
              </div>
              <p className="mt-2 text-[15px] text-muted">{copy.priceLine}</p>
              <ul className="mt-6 grid gap-2.5 border-t border-line pt-6 text-[15.5px]">
                {p.features.map((f) => (
                  <li key={f.label} className={`flex gap-2.5 ${f.value ? "" : "text-muted"}`}>
                    {f.value ? <Check aria-hidden className="mt-0.5 size-[18px] shrink-0 text-pink-ink" strokeWidth={3} /> : <Minus aria-hidden className="mt-0.5 size-[18px] shrink-0 text-line-3" strokeWidth={3} />}
                    <span>
                      {f.label}
                      {f.value && f.value !== "Included" ? <span className="text-muted">, {f.value.replace(/^Included, /, "").toLowerCase()}</span> : null}
                      {!f.value && <span className="sr-only">: not included</span>}
                    </span>
                  </li>
                ))}
                <li className="flex gap-2.5">
                  <Check aria-hidden className="mt-0.5 size-[18px] shrink-0 text-pink-ink" strokeWidth={3} />
                  <span>{p.revisions} revision rounds per stage</span>
                </li>
                <li className="flex gap-2.5">
                  <Check aria-hidden className="mt-0.5 size-[18px] shrink-0 text-pink-ink" strokeWidth={3} />
                  <span>
                    {p.delivery} for 60 sec{p.deliveryNote ? <span className="block text-[14px] text-muted">{p.deliveryNote}</span> : null}
                  </span>
                </li>
              </ul>
              <div className="mt-auto pt-7">
                <button
                  type="button"
                  onClick={() => lock(`Plan: ${p.name} (${p.subtitle}), 60 seconds. ${upfront ? `Pay upfront: ${money(p.upfront)}` : `Pay 50/50: ${money(p.price)}`}.`, budgetFor(shown, budgets), `start_${p.id}`, location)}
                  className={`${BTN} whitespace-nowrap ${featured ? "bg-[var(--color-lemon)] text-ink hover:brightness-95" : "border-2 border-ink text-ink hover:bg-ink hover:text-white"}`}
                >
                  {p.button} <span aria-hidden className="ml-1.5">→</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export type CalcData = {
  plans: PlanView[];
  /** 50/50 price per plan per listed length, from pricing.json. */
  table: Record<string, Record<number, number>>;
  lengths: { seconds: number; label: string }[];
  motionDelta: number;
  discount: number;
  budgets: string[];
  calendly: string;
  /** Working days to deliver a 60-second video, per plan [min, max]. */
  days: Record<string, number[]>;
};

type Opt<T> = { v: T; label: string };
function Choice<T extends string | number | boolean>({ legend, value, set, opts }: { legend: string; value: T | null; set: (v: T) => void; opts: Opt<T>[] }) {
  return (
    <fieldset>
      <legend className="font-[family-name:var(--font-display)] text-[17px] font-bold">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {opts.map((o) => (
          <button
            key={String(o.v)}
            type="button"
            aria-pressed={value === o.v}
            onClick={() => set(o.v)}
            className={`min-h-11 rounded-full border-2 px-4 text-[15px] font-semibold transition ${value === o.v ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

const noop = () => () => {};

/** Adds working days (Mon–Fri) to a date. */
function addWorkdays(d: Date, n: number) {
  const out = new Date(d);
  while (n > 0) {
    out.setDate(out.getDate() + 1);
    if (out.getDay() !== 0 && out.getDay() !== 6) n--;
  }
  return out;
}

/** Script → length → speed → style → payment. Price shows at once; no email until "Lock this price". */
export function Calculator({ d }: { d: CalcData }) {
  const [script, setScript] = useState<boolean>(false);
  const [secs, setSecs] = useState<number>(60);
  const [fast, setFast] = useState(false);
  const [style, setStyle] = useState<"2d" | "motion" | "custom">("2d");
  const [upfront, setUpfront] = useState(false);
  // Today's date on the client only (the page is static), so the delivery date is never a build-time date.
  const todayKey = useSyncExternalStore(noop, () => new Date().toDateString(), () => null);
  const today = todayKey ? new Date(todayKey) : null;
  const used = useRef(false);
  const touch = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    if (!used.current) {
      used.current = true;
      track("calculator_used", { location: "pricing" });
    }
  };
  const custom = style === "custom" || secs > 180;
  const planId = fast ? "premium" : script ? "launch" : "growth";
  const plan = d.plans.find((p) => p.id === planId)!;
  const base = d.table[planId][secs] ?? d.table[planId][60];
  const full = base + (style === "motion" ? d.motionDelta : 0);
  const price = upfront ? Math.round(full * (1 - d.discount)) : full;
  const perMin = Math.round(price / (secs / 60));
  const [, maxDays] = d.days[planId];
  const due = today ? addWorkdays(today, maxDays) : null;
  const lenLabel = d.lengths.find((l) => l.seconds === secs)?.label ?? `${secs} sec`;
  const styleLabel = style === "motion" ? "Motion graphics" : "2D character";
  const pct = `${Math.round(d.discount * 100)}%`;
  const summary = `Calculator: ${plan.name} (${script ? "our approved script" : "script written for us"}), ${lenLabel}, ${fast ? "about 2 weeks" : "standard speed"}, ${styleLabel}, ${upfront ? "pay upfront" : "pay 50/50"}. Price shown: ${money(price)}.`;

  return (
    <div className="grid gap-8 rounded-[32px] bg-panel p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:p-12">
      <div className="grid content-start gap-7">
        <Choice legend="1. Do you have an approved script?" value={script} set={touch(setScript)} opts={[{ v: true, label: "Yes, we have one" }, { v: false, label: "No, write it for us" }]} />
        <Choice<number | "over">
          legend="2. How long is the video?"
          value={secs > 180 ? "over" : secs}
          set={touch((v: number | "over") => setSecs(v === "over" ? 181 : v))}
          opts={[...d.lengths.map((l) => ({ v: l.seconds as number | "over", label: l.label })), { v: "over", label: "Over 3 min" }]}
        />
        <Choice legend="3. How fast do you need it?" value={fast} set={touch(setFast)} opts={[{ v: false, label: "Standard" }, { v: true, label: "About 2 weeks (Premium)" }]} />
        <Choice<"2d" | "motion" | "custom">
          legend="4. Which style?"
          value={style}
          set={touch(setStyle)}
          opts={[
            { v: "2d", label: "2D character" },
            { v: "motion", label: "Motion graphics" },
            { v: "custom", label: "Anime-style, 2.5D, medical or 3D" },
          ]}
        />
        <Choice legend="5. How will you pay?" value={upfront} set={touch(setUpfront)} opts={[{ v: false, label: "50/50" }, { v: true, label: `Upfront (${pct} off)` }]} />
      </div>
      <div aria-live="polite" className="flex flex-col rounded-[24px] bg-ink p-7 text-white lg:p-9">
        {custom ? (
          <>
            <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]">{secs > 180 ? "Over 3 minutes" : "Premium style"}</p>
            <p className="mt-3 font-[family-name:var(--font-display)] text-[40px] font-black leading-none tracking-[-0.03em]">Custom quote</p>
            <p className="mt-4 text-[16px] text-white/80">Anime-style, 2.5D, detailed medical visuals, 3D, videos over 3 minutes and series are priced per project. We reply within 1 business day.</p>
          </>
        ) : (
          <>
            <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]">
              {plan.name} · {lenLabel} · {styleLabel}
            </p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3">
              {upfront && <s className="text-[20px] text-white/60">{money(full)}</s>}
              <span className="font-[family-name:var(--font-display)] text-[56px] font-black leading-none tracking-[-0.03em]">{money(price)}</span>
            </p>
            <p className="mt-2 text-[15px] text-white/75">
              {money(perMin)} per finished minute · {upfront ? `paid upfront, ${pct} off` : "50% to start, 50% on delivery"}
            </p>
            <p className="mt-4 text-[16px]">
              Estimated delivery: <strong>{due ? due.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : plan.delivery.toLowerCase()}</strong>
              <span className="block text-[14px] text-white/65">
                {plan.delivery} from kickoff, counted in working days{fast ? `; ${plan.deliveryNote?.toLowerCase() ?? ""}` : ""}
                {secs > 120 ? " Videos over 2 minutes may take longer." : ""}
              </span>
            </p>
            <ul data-plan={plan.id} className="mt-5 grid gap-2 text-[15px] text-white/90">
              {[...plan.features.filter((f) => f.value).map((f) => f.label).slice(0, 5), `${plan.revisions} revision rounds per stage`].map((x) => (
                <li key={x} className="flex gap-2">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-[var(--color-lemon)]" strokeWidth={3} />
                  {x}
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="mt-auto grid gap-3 pt-8">
          <button
            type="button"
            onClick={() => {
              track("lock_price_click", { location: "pricing", plan: custom ? "custom" : plan.id, seconds: secs, price: custom ? undefined : price });
              lock(custom ? `Calculator: custom quote (${secs > 180 ? "over 3 minutes" : "premium style"}).` : summary, custom ? undefined : budgetFor(price, d.budgets), "lock_price");
            }}
            className={`${BTN} bg-[var(--color-lemon)] py-3 leading-tight text-ink hover:brightness-95`}
          >
            {custom ? "Get a custom quote" : "Lock this price: get a fixed quote in 24 hours"}
          </button>
          <a href={d.calendly} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center font-semibold text-white underline underline-offset-4">
            Book a 30-minute call
          </a>
        </div>
      </div>
    </div>
  );
}
