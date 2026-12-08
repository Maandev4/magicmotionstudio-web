import type { CaseStudySection } from "@/lib/caseStudyHtml";

/**
 * In-DOM SEO Deep-Dive Accordion:
 * Preserves 100% of long-form WordPress headings (<h2>, <h3>), prose, internal/external links, and keyword chips
 * in the SSR DOM for search engines & seo:parity while keeping the visible page concise, airy, and studio-grade.
 */
export function SeoDeepDive({
  eyebrow = "Deep dive & production guide",
  title = "Behind the production notes",
  intro = "Expand any section below for the full curriculum notes, classroom context, and studio process details.",
  sections,
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  sections: CaseStudySection[];
}) {
  if (!sections.length) return null;

  return (
    <section aria-label="Production guide and project notes" className="border-t border-line bg-panel py-16 [contain-intrinsic-size:auto_650px] [content-visibility:auto] lg:py-20">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-[family-name:var(--font-display)] text-[14px] font-bold uppercase tracking-[0.09em] text-pink-ink">
              {eyebrow}
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-[clamp(24px,2.8vw,36px)] font-black leading-[1.1] tracking-[-0.03em] text-ink">
              {title}
            </p>
          </div>
          <p className="max-w-[44ch] text-[15px] leading-relaxed text-muted">{intro}</p>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          {sections.map((sec, idx) => (
            <details
              key={idx}
              className="group overflow-hidden rounded-[20px] border border-line-2 bg-white transition-colors open:border-ink/25"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 px-6 py-5 transition-colors hover:bg-panel/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-pink-ink [&::-webkit-details-marker]:hidden">
                <div className="min-w-0">
                  {sec.eyebrow && (
                    <span className="block font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-pink-ink">
                      {sec.eyebrow}
                    </span>
                  )}
                  {sec.h2Html ? (
                    <h2
                      className="mt-1 !text-[19px] !font-extrabold !leading-snug !tracking-[-0.015em] text-ink sm:!text-[21px]"
                      dangerouslySetInnerHTML={{ __html: sec.h2Html }}
                    />
                  ) : (
                    <span className="mt-1 block font-[family-name:var(--font-display)] text-[19px] font-extrabold text-ink">
                      Production note {idx + 1}
                    </span>
                  )}
                </div>
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line-2 bg-panel font-[family-name:var(--font-display)] text-xl font-bold text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45 group-open:bg-ink group-open:text-[var(--color-lemon)] motion-reduce:transition-none"
                >
                  +
                </span>
              </summary>
              <div className="border-t border-line px-6 pb-7 pt-5 sm:px-8">
                <div className="cs-editorial cs-on-white" dangerouslySetInnerHTML={{ __html: sec.bodyHtml }} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
