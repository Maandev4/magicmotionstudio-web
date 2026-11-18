import { MobileMore } from "@/components/service/sections/Mobile";

export type ProcessStep = {
  n: string;
  week: string;
  /** Short card title, max 2 lines. */
  title: string;
  /** One short sentence (about 70 characters). */
  line: string;
  /** Brand illustration from public/process/ (see docs/DESIGN.md, "Illustrations"). */
  image: string;
  alt: string;
  /** Original live title and copy: kept in the HTML for search and screen readers. */
  fullTitle?: string;
  caption?: string;
  /** Live-content variant: the live step paragraph shown in full (replaces `line`), plus its tag chips. */
  bodyHtml?: string;
  tags?: string[];
};

/**
 * The process section for all service, industry, location and anime pages (docs/DESIGN.md §5, docs/TEMPLATE.md).
 * Desktop: every step visible (5 columns at xl, wrapping to 3 / 2 on smaller screens), no carousel.
 * Mobile (under md): first 2 steps, then "Show all steps" (owner rule 2026-11-18). All steps stay in the HTML.
 */
export function ProcessSteps({ heading, steps, cta }: { heading: React.ReactNode; steps: ProcessStep[]; cta: React.ReactNode }) {
  return (
    <section aria-label="Process" className="bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 lg:py-16">
        {heading}
        <div className="mt-8">
          <MobileMore
            initial={2}
            more={`Show all ${steps.length} steps`}
            less="Show fewer steps"
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-4"
            itemClassName="relative flex flex-col overflow-hidden rounded-[24px] border-2 border-line bg-white"
          >
            {steps.map((s) => (
              <div key={s.n} className="contents">
                {/* eslint-disable-next-line @next/next/no-img-element -- 1280×720 WebP illustration, sized by the card */}
                <img src={s.image} alt={s.alt} width={1280} height={720} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
                <p className="flex items-center justify-between px-6 pt-5 font-[family-name:var(--font-display)] text-[14px] font-bold xl:px-5">
                  <span className="font-serif text-[26px] font-normal text-pink">{s.n}</span>
                  <span className="rounded-full bg-ink px-2.5 py-1 text-white">{s.week}</span>
                </p>
                <h3 className="flex min-h-[2.6em] items-start px-6 pt-3 !text-[23px] !font-bold !leading-[1.25] xl:px-5 xl:!text-[19px]" title={s.fullTitle}>
                  {s.title}
                  {s.fullTitle && s.fullTitle !== s.title && <span className="sr-only"> ({s.fullTitle})</span>}
                </h3>
                {s.bodyHtml ? (
                  <p className="px-6 pt-2 text-[16px] leading-snug text-muted xl:px-5 xl:text-[15px]" dangerouslySetInnerHTML={{ __html: s.bodyHtml }} />
                ) : (
                  <p className="px-6 pb-6 pt-2 text-[17px] leading-snug text-muted xl:px-5 xl:text-[15px]">
                    {s.line}
                    {s.caption && <span className="sr-only"> {s.caption}</span>}
                  </p>
                )}
                {s.tags && s.tags.length > 0 && (
                  <ul className="mt-auto flex flex-wrap gap-2 px-6 pb-6 pt-4 xl:px-5">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-full bg-panel px-3 py-1 text-[13px] font-medium text-ink-2">{t}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </MobileMore>
        </div>
        <div className="mt-10">{cta}</div>
      </div>
    </section>
  );
}
