"use client";

import { useState } from "react";
import pricing from "@/content/pricing.json";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

// Owner pricing (content/pricing.json): Launch / Growth per category, packs, subscription. Anime + 3D never priced.
export function PricingTable() {
  const [cat, setCat] = useState(pricing.categories[0].id);
  const c = pricing.categories.find((x) => x.id === cat)!;
  return (
    <div>
      <div role="group" aria-label="Video type" className="flex flex-wrap gap-2">
        {pricing.categories.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={cat === x.id}
            onClick={() => setCat(x.id)}
            className={`min-h-11 rounded-full border px-4 text-sm font-medium ${cat === x.id ? "border-ink bg-ink text-paper" : "border-line-3 bg-paper hover:border-ink"}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {(["Launch", "Growth"] as const).map((tier) => (
          <div key={tier} className={`flex flex-col gap-5 rounded-[24px] border p-7 ${tier === "Growth" ? "border-2 border-ink glow-center" : "border-line bg-paper"}`}>
            <div className="flex items-baseline justify-between">
              <h3 className="text-2xl font-semibold">
                {c.label}, {tier}
              </h3>
              {tier === "Growth" && <span className="rounded-full bg-[var(--color-lemon)] px-3 py-1 text-xs font-semibold text-ink">Best for ads</span>}
            </div>
            <p>
              <span className="text-sm text-faint">from </span>
              <span className="text-5xl font-semibold tracking-[-0.03em]">{usd(tier === "Launch" ? c.starter : c.pro)}</span>
            </p>
            <ul className="flex flex-col gap-2 text-[15px]">
              {pricing.plans.find((p) => p.name === tier)!.includes.map((i) => (
                <li key={i} className="flex gap-2.5">
                  <span aria-hidden className="font-bold text-pink-ink">✓</span>
                  {i}
                </li>
              ))}
            </ul>
            {(() => {
              const note = (pricing.plans.find((p) => p.name === tier) as { note?: string } | undefined)?.note;
              return note ? <p className="-mt-2 text-[15px] text-ink-2">{note}</p> : null;
            })()}
            <a href="#estimate" className={`mt-auto min-h-12 rounded-full px-6 py-3 text-center font-semibold ${tier === "Growth" ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-paper"}`}>
              Get my {tier} quote
            </a>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-faint">USD &quot;from&quot; prices. Your final price is fixed in the quote before work starts. Anime and 3D are custom-quoted.</p>
    </div>
  );
}

const LENGTHS = [
  { id: "30", label: "30 sec" },
  { id: "60", label: "60 sec" },
  { id: "90", label: "60–90 sec" },
  { id: "120", label: "2 min +" },
];

// "Build your estimate": style × length → the published tier it maps to (no invented per-second math).
export function Estimator({ onPick }: { onPick?: (need: string) => void }) {
  const [cat, setCat] = useState(pricing.categories[0].id);
  const [len, setLen] = useState("60");
  const c = pricing.categories.find((x) => x.id === cat)!;
  const tier = len === "90" ? "Growth" : len === "120" ? null : "Launch";
  return (
    <div id="estimate" className="rounded-[28px] border border-line bg-panel p-6 sm:p-10">
      <h2 className="text-[clamp(28px,3vw,42px)] font-semibold tracking-[-0.03em]">
        Build your <span className="font-serif font-normal italic text-pink">estimate.</span>
      </h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <fieldset>
          <legend className="text-sm font-semibold">1. Video type</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {pricing.categories.map((x) => (
              <button key={x.id} type="button" aria-pressed={cat === x.id} onClick={() => setCat(x.id)} className={`min-h-11 rounded-full border px-4 text-sm ${cat === x.id ? "border-ink bg-ink text-paper" : "border-line-3 bg-paper"}`}>
                {x.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold">2. Length</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {LENGTHS.map((l) => (
              <button key={l.id} type="button" aria-pressed={len === l.id} onClick={() => setLen(l.id)} className={`min-h-11 rounded-full border px-4 text-sm ${len === l.id ? "border-ink bg-ink text-paper" : "border-line-3 bg-paper"}`}>
                {l.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div aria-live="polite" className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-paper p-6">
        <p>
          {tier ? (
            <>
              <span className="block text-sm text-faint">
                {c.label} · {tier}
              </span>
              <span className="text-4xl font-semibold">from {usd(tier === "Launch" ? c.starter : c.pro)}</span>
            </>
          ) : (
            <>
              <span className="block text-sm text-faint">{c.label} · 2 min +</span>
              <span className="text-3xl font-semibold">Custom quote</span>
            </>
          )}
        </p>
        <a href="#book" onClick={() => onPick?.(c.label)} className="min-h-12 rounded-full bg-yellow px-6 py-3 font-semibold text-ink">
          Get my exact price
        </a>
      </div>
      <div className="mt-6 grid gap-3 text-sm sm:grid-cols-4">
        {pricing.packs.map((p) => (
          <div key={p.name} className="rounded-2xl border border-line bg-paper p-4">
            <p className="font-semibold">{p.name}</p>
            <p className="text-faint">{usd(p.price)}</p>
          </div>
        ))}
        <div className="rounded-2xl border border-line bg-paper p-4">
          <p className="font-semibold">Monthly subscription</p>
          <p className="text-faint">
            {usd(pricing.subscription.monthly)}/mo · {pricing.subscription.discount}
          </p>
        </div>
      </div>
    </div>
  );
}
