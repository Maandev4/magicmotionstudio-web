"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export type AiCardTier = {
  id: string;
  name: string;
  length: string;
  price: number;
  upfrontPrice: number;
  turnaround: string;
  badge?: string;
  featured?: boolean;
  summary: string;
};

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

/**
 * Interactive 4-card AI package row with Pay 50/50 vs Pay upfront (save 10%) toggle.
 * Defaults to 50/50 in SSR so published base prices always render first; every row stays pixel-aligned.
 */
export function AiPackageCards({
  tiers,
  includedEverywhere,
  upfrontPct,
}: {
  tiers: AiCardTier[];
  includedEverywhere: string[];
  upfrontPct: string;
}) {
  const [payUpfront, setPayUpfront] = useState(false);

  return (
    <div>
      {/* Payment terms toggle */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Payment terms"
          className="inline-flex rounded-full border-2 border-line bg-panel p-1"
        >
          <button
            type="button"
            aria-pressed={!payUpfront}
            onClick={() => setPayUpfront(false)}
            className={`min-h-11 cursor-pointer rounded-full px-5 font-[family-name:var(--font-display)] text-[14.5px] font-bold transition ${
              !payUpfront ? "bg-ink text-white shadow-sm" : "text-ink-2 hover:text-ink"
            }`}
          >
            Pay 50/50
          </button>
          <button
            type="button"
            aria-pressed={payUpfront}
            onClick={() => setPayUpfront(true)}
            className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 font-[family-name:var(--font-display)] text-[14.5px] font-bold transition ${
              payUpfront ? "bg-ink text-white shadow-sm" : "text-ink-2 hover:text-ink"
            }`}
          >
            <span>Pay upfront</span>
            <span className="rounded-full bg-[var(--color-lemon)] px-2 py-0.5 text-[11.5px] font-black text-ink">
              Save {upfrontPct}
            </span>
          </button>
        </div>
        <p className="text-[14.5px] text-muted">
          {payUpfront
            ? `Upfront pricing shown (${upfrontPct} off single AI packages).`
            : "50% to start, 50% on final delivery."}
        </p>
      </div>

      {/* 4 aligned AI package cards */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
        {tiers.map((t) => {
          const featured = Boolean(t.featured);
          const shownPrice = payUpfront ? t.upfrontPrice : t.price;
          return (
            <article
              key={t.id}
              aria-labelledby={`ai-plan-${t.id}`}
              className={`relative flex flex-col rounded-[24px] border-2 p-6 pt-7 ${
                featured ? "border-ink bg-ink text-white" : "border-line bg-panel text-ink"
              }`}
            >
              {t.badge && (
                <span className="absolute -top-3.5 left-6 rounded-full bg-[var(--color-lemon)] px-3.5 py-1 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.06em] text-ink shadow-sm">
                  {t.badge}
                </span>
              )}
              <h3
                id={`ai-plan-${t.id}`}
                className={`font-[family-name:var(--font-display)] !text-[22px] !font-black !leading-tight sm:min-h-[54px] ${
                  featured ? "text-white" : "text-ink"
                }`}
              >
                {t.name}
              </h3>
              <p className={`mt-1.5 text-[14.5px] leading-snug sm:min-h-[42px] ${featured ? "text-white/75" : "text-muted"}`}>
                {t.length} · {t.turnaround}
              </p>
              <div className="mt-4 flex items-baseline gap-2.5">
                <p
                  className={`font-[family-name:var(--font-display)] text-[40px] font-black leading-none tracking-[-0.03em] tabular-nums ${
                    featured ? "text-[var(--color-lemon)]" : "text-ink"
                  }`}
                >
                  {usd(shownPrice)}
                </p>
                {payUpfront && (
                  <span className={`text-[15px] line-through tabular-nums ${featured ? "text-white/50" : "text-muted"}`}>
                    {usd(t.price)}
                  </span>
                )}
              </div>
              <p className={`mt-4 text-[15px] leading-relaxed sm:min-h-[72px] ${featured ? "text-white/85" : "text-ink-2"}`}>
                {t.summary}
              </p>
              <ul className={`mt-5 flex flex-col gap-2.5 border-t pt-5 text-[14px] ${featured ? "border-white/15 text-white/85" : "border-line text-ink-2"}`}>
                {includedEverywhere.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      aria-hidden
                      className={`mt-0.5 size-4 shrink-0 ${featured ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}
                      strokeWidth={2.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <a
                  href="#book"
                  className={`inline-flex min-h-12 w-full items-center justify-center rounded-full px-5 font-[family-name:var(--font-display)] text-[16px] font-bold transition ${
                    featured
                      ? "bg-[var(--color-lemon)] text-ink hover:brightness-95"
                      : "bg-ink text-white hover:bg-ink-2"
                  }`}
                >
                  Get a fixed quote <span aria-hidden className="ml-1.5">→</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
