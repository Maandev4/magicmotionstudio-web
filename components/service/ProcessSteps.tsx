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
};

/**
 * The process section for all service, industry, location and anime pages (docs/DESIGN.md §5).
 * Cards share grid rows (subgrid), so image, number/week, title and description line up across a row.
 */
export function ProcessSteps({ heading, steps, cta }: { heading: React.ReactNode; steps: ProcessStep[]; cta: React.ReactNode }) {
  return (
    <section aria-label="Process" className="bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 lg:py-16">
        {heading}
        <ol className="mt-10 grid gap-x-4 gap-y-6 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((s) => (
            <li key={s.n} className="row-span-4 grid min-w-0 grid-rows-subgrid gap-0 overflow-hidden rounded-[20px] border-2 border-line bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element -- 1280×720 WebP illustration, sized by the card */}
              <img src={s.image} alt={s.alt} width={1280} height={720} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
              <p className="flex items-center justify-between px-5 pt-4 font-[family-name:var(--font-display)] text-[13px] font-bold">
                <span className="font-serif text-[22px] font-normal text-pink">{s.n}</span>
                <span className="rounded-full bg-ink px-2.5 py-1 text-white">{s.week}</span>
              </p>
              <h3 className="px-5 pt-3 !text-[19px] !font-bold !leading-snug" title={s.fullTitle}>
                {s.title}
                {s.fullTitle && s.fullTitle !== s.title && <span className="sr-only"> ({s.fullTitle})</span>}
              </h3>
              <p className="px-5 pb-5 pt-1.5 text-[15px] leading-snug text-muted">
                {s.line}
                {s.caption && <span className="sr-only"> {s.caption}</span>}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-10">{cta}</div>
      </div>
    </section>
  );
}
