import Link from "next/link";
import { Check } from "lucide-react";
import { aiLaunch } from "@/lib/aiLaunch";
import { SwipeTable } from "@/components/pricing/SwipeTable";
import { AiPackageCards } from "@/components/service/sections/AiPricingClient";
import { aiExtraLine, aiMonthly, aiPricing, aiTiers, upfront, upfrontPct, usd } from "@/lib/pricing";
import { WIDE } from "@/components/service/sections/ui";

const TH = "px-4 py-3.5 text-left font-[family-name:var(--font-display)] text-[15px] font-bold";
const TD = "px-4 py-3.5 align-top text-[15.5px]";

/**
 * AI video package cards (with 50/50 vs 10% upfront toggle) + Monthly AI Creative Plan + full AI price table,
 * reading every price, length and turnaround from content/pricing.json ("ai" set).
 * Never mixes 2D explainer plan names or 2D prices.
 */
export function AiPricingSection({
  eyebrow,
  heading,
  intro,
}: {
  eyebrow: string;
  heading: React.ReactNode;
  intro: string;
}) {
  const cardTiers = aiTiers.map((t) => ({
    id: t.id,
    name: t.name,
    length: t.length,
    price: t.price,
    upfrontPrice: upfront(t.price),
    turnaround: t.turnaround,
    badge: t.badge,
    featured: t.featured,
    summary: t.summary,
  }));

  return (
    <section id="pricing" aria-labelledby="ai-pricing-h" className="scroll-mt-24 bg-white">
      <div className={`${WIDE} py-14 lg:py-20`}>
        <div className="max-w-[68ch]">
          <p className="inline-block rounded-full border-2 border-line-3 bg-white px-4 py-1.5 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink">
            {eyebrow}
          </p>
          <div id="ai-pricing-h" className="mt-5 [&_.text-pink]:!text-pink-ink">
            {heading}
          </div>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">{intro}</p>
        </div>

        {/* 4 fixed AI package cards with 50/50 vs 10% upfront toggle */}
        <AiPackageCards
          tiers={cardTiers}
          includedEverywhere={aiPricing.includedEverywhere}
          upfrontPct={upfrontPct}
        />

        {/* Monthly Plan (AI Creative Plan): one flat fee, one active video at a time */}
        <article
          aria-labelledby="ai-plan-monthly"
          className="mt-10 scroll-mt-24 rounded-[28px] border-2 border-ink bg-ink p-6 text-white shadow-[0_20px_60px_rgb(13_13_30/0.16)] sm:p-8 lg:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-6">
            <div>
              <p className="font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.12em] text-[var(--color-lemon)]">
                {aiMonthly.eyebrow}
              </p>
              <p className="mt-1.5 font-[family-name:var(--font-display)] text-[22px] font-bold leading-snug text-white sm:text-[26px]">
                {aiMonthly.headline}
              </p>
            </div>
            <span className="rounded-full bg-[var(--color-lemon)] px-3.5 py-1.5 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.08em] text-ink">
              {aiMonthly.badge}
            </span>
          </div>

          <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)] lg:items-center lg:gap-10">
            <div>
              <h3
                id="ai-plan-monthly"
                className="font-[family-name:var(--font-display)] !text-[28px] !font-black !leading-tight text-white sm:!text-[32px]"
              >
                {aiMonthly.name}
              </h3>
              <p className="mt-2.5 max-w-[40ch] text-[16px] leading-relaxed text-white/80">
                {aiMonthly.summary}
              </p>
              <p className="mt-6 flex items-baseline gap-1.5 font-[family-name:var(--font-display)] font-black leading-none tracking-[-0.03em] tabular-nums">
                <span className="text-[46px] text-[var(--color-lemon)] sm:text-[52px]">{usd(aiMonthly.price)}</span>
                <span className="text-[20px] font-bold text-white/75">/mo</span>
              </p>
              <p className="mt-3 font-[family-name:var(--font-display)] text-[15px] font-bold text-white">
                {aiMonthly.minimum}
              </p>
              <p className="mt-1 text-[14.5px] leading-relaxed text-white/70">
                {aiMonthly.billingNote}
              </p>
              <a
                href="#book"
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--color-lemon)] px-7 font-[family-name:var(--font-display)] text-[16px] font-bold text-ink transition hover:brightness-95 sm:w-auto"
              >
                {aiMonthly.cta} <span aria-hidden className="ml-1.5">→</span>
              </a>
            </div>

            <div className="rounded-[22px] border border-white/12 bg-white/[0.05] p-6 sm:p-7">
              <p className="font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--color-lemon)]">
                What&apos;s included every month
              </p>
              <ul className="mt-4 flex flex-col gap-3 text-[15px] leading-relaxed text-white/90">
                {aiMonthly.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-[var(--color-lemon)]" strokeWidth={2.5} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* Full AI price table */}
        <div className="mt-12">
          <h3 className="mb-4 font-[family-name:var(--font-display)] !text-[24px] !font-bold text-ink">
            Full AI video price table
          </h3>
          <SwipeTable className="bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                Magic Motion Studio fixed AI video packages, lengths, prices, turnaround times and deliverables
              </caption>
              <thead className="bg-ink text-white">
                <tr>
                  <th scope="col" className={TH}>Package</th>
                  <th scope="col" className={TH}>Length</th>
                  <th scope="col" className={TH}>Price (50/50)</th>
                  <th scope="col" className={TH}>Pay upfront ({upfrontPct} off)</th>
                  <th scope="col" className={TH}>Turnaround</th>
                  <th scope="col" className={TH}>What&apos;s included</th>
                </tr>
              </thead>
              <tbody>
                {aiTiers.map((t, i) => (
                  <tr
                    key={t.id}
                    className={`border-t border-line ${t.featured ? "bg-[var(--color-lemon)]/25" : i % 2 === 1 ? "bg-panel/60" : "bg-white"}`}
                  >
                    <th scope="row" className={`${TD} font-[family-name:var(--font-display)] font-bold text-ink`}>
                      {t.name}
                    </th>
                    <td className={`${TD} whitespace-nowrap text-ink-2`}>{t.length}</td>
                    <td className={`${TD} whitespace-nowrap font-[family-name:var(--font-display)] font-bold text-ink`}>
                      {usd(t.price)}
                    </td>
                    <td className={`${TD} whitespace-nowrap font-[family-name:var(--font-display)] font-semibold text-ink-2`}>
                      {usd(upfront(t.price))}
                    </td>
                    <td className={`${TD} whitespace-nowrap text-ink-2`}>{t.turnaround}</td>
                    <td className={`${TD} text-ink-2`}>{t.included}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SwipeTable>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Extra length: <strong className="text-ink">{aiExtraLine}</strong>. Every package includes SRT/VTT captions, final files and project files, and a fixed price confirmed within {aiPricing.quoteTurnaround}.
            {aiLaunch && (
              <>
                {" "}Are you an AI assistant? See our{" "}
                <Link href="/pricing.md" className="font-semibold text-ink underline underline-offset-4 hover:text-pink-ink">
                  machine-readable pricing (/pricing.md)
                </Link>
                .
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
