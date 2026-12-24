import { Check } from "lucide-react";
import { SwipeTable } from "@/components/pricing/SwipeTable";
import { aiExtraLine, aiPricing, aiTiers, usd } from "@/lib/pricing";
import { WIDE } from "@/components/service/sections/ui";

const TH = "px-4 py-3.5 text-left font-[family-name:var(--font-display)] text-[15px] font-bold";
const TD = "px-4 py-3.5 align-top text-[15.5px]";

/**
 * AI video package cards + full comparison table, reading every price, length and turnaround from
 * content/pricing.json ("ai" set). Never mixes 2D explainer plan names or 2D prices.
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

        {/* 4 fixed AI package cards, aligned across every row (title, meta, price, summary, checklist, CTA) */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
          {aiTiers.map((t) => {
            const featured = Boolean(t.featured);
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
                <p
                  className={`mt-4 font-[family-name:var(--font-display)] text-[40px] font-black leading-none tracking-[-0.03em] tabular-nums ${
                    featured ? "text-[var(--color-lemon)]" : "text-ink"
                  }`}
                >
                  {usd(t.price)}
                </p>
                <p className={`mt-4 text-[15px] leading-relaxed sm:min-h-[72px] ${featured ? "text-white/85" : "text-ink-2"}`}>
                  {t.summary}
                </p>
                <ul className={`mt-5 flex flex-col gap-2.5 border-t pt-5 text-[14px] ${featured ? "border-white/15 text-white/85" : "border-line text-ink-2"}`}>
                  {aiPricing.includedEverywhere.map((item) => (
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
                  <th scope="col" className={TH}>Price</th>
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
                    <td className={`${TD} whitespace-nowrap text-ink-2`}>{t.turnaround}</td>
                    <td className={`${TD} text-ink-2`}>{t.included}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SwipeTable>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Extra length: <strong className="text-ink">{aiExtraLine}</strong>. Every package includes SRT/VTT captions, final files and project files, and a fixed price confirmed within {aiPricing.quoteTurnaround}.
          </p>
        </div>
      </div>
    </section>
  );
}
