"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { Check, Clock } from "lucide-react";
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
  /** Card tick list (lib/pricing.ts cardTicks): Launch lists everything, later plans only what they add. */
  ticks: string[];
};

const CALC_URL = "https://magicmotionstudio.com/explainer-video-pricing/#calculator";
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

/** Under 768px the stack leads with Growth, then Premium, then the first plan (owner 2026-12-15). */
const MOBILE_ORDER: Record<string, string> = { growth: "max-md:order-1", premium: "max-md:order-2", launch: "max-md:order-3" };

/**
 * Pay 50/50 | Pay upfront toggle (centred) + the three plan cards (owner redesign 2026-12-12): name and subtitle, price,
 * the plan description in a tinted box, the tick list ("Everything in [plan], plus:" on Growth and Premium), the
 * timeline, then the button. Equal height, buttons on one line. Growth is the dark card, 16px taller at top and bottom
 * on desktop. Under lg the cards stack: plan order from 768px, MOBILE_ORDER below.
 */
export function PlanCards({
  plans,
  budgets,
  aboveLine,
  copy,
  srSuffix = "explainer video plan",
  location = "pricing",
}: {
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
      {aboveLine && <p className="mb-6 max-w-[60ch] text-[17px] leading-relaxed text-ink-2">{aboveLine}</p>}
      <div className="flex justify-center">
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
      </div>
      <div className="mx-auto mt-10 grid max-w-[1140px] gap-8 lg:mt-12 lg:grid-cols-3 lg:items-stretch lg:gap-5">
        {plans.map((p) => {
          const dark = !!p.badge;
          const shown = upfront ? p.upfront : p.price;
          // Text on the dark card (WCAG on #0d0d1e, owner AA check 2026-12-12): white 19.2:1, #ff8fcd 9.2:1,
          // white/75 10.8:1, white/85 in the tinted box 11.9:1, ink on yellow 16.6:1.
          const sub = dark ? "text-[#ff8fcd]" : "text-pink-ink";
          const soft = dark ? "text-white/75" : "text-muted";
          return (
            <article
              key={p.id}
              aria-labelledby={`plan-${p.id}`}
              className={`relative flex flex-col rounded-[24px] p-7 lg:px-8 ${MOBILE_ORDER[p.id] ?? ""} ${
                dark
                  ? "border border-ink bg-ink text-white shadow-[0_30px_70px_rgb(13_13_30/0.35)] lg:-my-3 lg:py-10"
                  : "border border-line bg-white shadow-[0_10px_30px_rgb(13_13_30/0.07)]"
              }`}
            >
              {p.badge && (
                <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-4 py-1.5 font-[family-name:var(--font-display)] text-[13px] font-bold text-ink">
                  {p.badge}
                </span>
              )}
              <h3 id={`plan-${p.id}`} className={`font-[family-name:var(--font-display)] !text-[26px] font-black leading-tight tracking-[-0.02em] ${dark ? "!text-white" : ""}`}>
                {p.name}
                <span className="sr-only"> {srSuffix}</span>
              </h3>
              <p className={`mt-0.5 font-[family-name:var(--font-display)] text-[16px] font-bold ${sub}`}>{p.subtitle}</p>
              <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-1" aria-live="polite">
                {/* Upfront: the 50/50 price struck through and the tag sit next to the price, so every card's price lines up. */}
                <p className="font-[family-name:var(--font-display)] text-[clamp(40px,3.6vw,46px)] font-black leading-none tracking-[-0.03em]">{money(shown)}</p>
                {upfront && (
                  <p className="flex items-center gap-2 pb-1">
                    <s className={`text-[16px] font-semibold ${soft}`}>
                      <span className="sr-only">Was </span>
                      {money(p.price)}
                    </s>
                    <span className={`rounded-full px-2 py-0.5 font-[family-name:var(--font-display)] text-[12px] font-bold ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-pink-ink text-white"}`}>{copy.pct} off</span>
                  </p>
                )}
              </div>
              <p className={`mt-2 text-[14px] ${soft}`}>{copy.priceLine}</p>
              <p className={`mt-4 rounded-[14px] px-4 py-3 text-[15px] leading-relaxed lg:min-h-[5.2em] ${dark ? "bg-white/[0.08] text-white/85" : "bg-[var(--color-pink-tint)] text-ink-2"}`}>{p.pitch}</p>
              <div className="mt-5">
                <ul className="grid gap-2.5 text-[15px] leading-snug">
                  {p.ticks.map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <Check aria-hidden className={`mt-px size-[17px] shrink-0 ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`} strokeWidth={3} />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto pt-6">
                <div className={`border-t pt-4 lg:min-h-[4.5rem] ${dark ? "border-white/15" : "border-line"}`}>
                  <p className="flex items-start gap-2.5 text-[15px]">
                    <Clock aria-hidden className={`mt-0.5 size-[18px] shrink-0 ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`} strokeWidth={2.5} />
                    <span>
                      <strong>{p.delivery}</strong> for 60 sec
                      {p.deliveryNote ? <span className={`mt-0.5 block text-[13px] ${soft}`}>{p.deliveryNote}</span> : null}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => lock(`Plan: ${p.name} (${p.subtitle}), 60 seconds. ${upfront ? `Pay upfront: ${money(p.upfront)}` : `Pay 50/50: ${money(p.price)}`}.`, budgetFor(shown, budgets), `start_${p.id}`, location)}
                  className={`${BTN} mt-4 !min-h-12 whitespace-nowrap ${dark ? "bg-[var(--color-lemon)] text-ink hover:brightness-95" : "border-2 border-ink text-ink hover:bg-ink hover:text-white"}`}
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
  const [copied, setCopied] = useState(false);
  const estimate = [
    "My explainer video estimate (Magic Motion Studio)",
    `Plan: ${custom ? "Custom quote" : plan.name}`,
    `Style: ${style === "custom" ? "Anime-style, 2.5D, medical or 3D" : styleLabel}`,
    `Length: ${secs > 180 ? "Over 3 min" : lenLabel}`,
    `Payment: ${upfront ? `Upfront (${pct} off)` : "50/50"}`,
    `Price: ${custom ? "Custom quote" : money(price)}`,
    `Link: ${CALC_URL}`,
  ].join("\n");
  const copyEstimate = async () => {
    try {
      await navigator.clipboard.writeText(estimate);
      setCopied(true);
      track("cta_click", { label: "copy_estimate", location: "pricing" });
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };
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
          <button
            type="button"
            onClick={copyEstimate}
            className={`${BTN} min-h-12 border-2 border-white/70 bg-transparent py-2.5 text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)]`}
          >
            {copied ? "Copied!" : "Copy my estimate"}
          </button>
          <span role="status" className="sr-only">{copied ? "Estimate copied to clipboard" : ""}</span>
          <a href={d.calendly} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center font-semibold text-white underline underline-offset-4">
            Book a 30-minute call
          </a>
        </div>
      </div>
    </div>
  );
}

/** "Embed this chart" box (seo-ctr-dec17): the embed code is built on the server from content/pricing.json. */
export function EmbedBox({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <details className="mt-6 rounded-[20px] border border-line bg-white p-5 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex min-h-11 cursor-pointer items-center font-[family-name:var(--font-display)] text-[17px] font-bold text-ink">Embed this chart</summary>
      <label htmlFor="chart-embed" className="mt-3 block text-[15px] text-ink-2">Paste this HTML into your page. It includes a credit link to the source.</label>
      <textarea id="chart-embed" readOnly value={code} rows={4} className="mt-2 w-full resize-y rounded-[12px] border border-line bg-panel p-3 font-mono text-[13px] text-ink" onFocus={(e) => e.currentTarget.select()} />
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            track("cta_click", { label: "copy_chart_embed", location: "pricing" });
            window.setTimeout(() => setCopied(false), 2500);
          } catch {
            setCopied(false);
          }
        }}
        className={`${BTN} mt-3 min-h-12 bg-ink text-white hover:brightness-110 sm:w-auto`}
      >
        {copied ? "Copied!" : "Copy embed code"}
      </button>
      <span role="status" className="sr-only">{copied ? "Embed code copied to clipboard" : ""}</span>
    </details>
  );
}
