import { Scroller } from "@/components/service/Scroller";

export type ProcessStep = {
  n: string;
  week: string;
  /** Short card title, max 2 lines. */
  title: string;
  /** One short sentence (about 70 characters). */
  line: string;
  /** Brand illustration from public/process/ (see docs/DESIGN.md, "Illustrations"). Pages whose live process block
   * has no illustration set (the 12 city pages) render the card without one rather than an empty 16:9 box. */
  image?: string;
  alt?: string;
  /** Original live title and copy: kept in the HTML for search and screen readers. */
  fullTitle?: string;
  caption?: string;
  /** Live-content variant: the live step paragraph shown in full (replaces `line`), plus its tag chips. */
  bodyHtml?: string;
  tags?: string[];
};

/**
 * The process section for all service, industry, location and anime pages (docs/DESIGN.md §5).
 * LOCKED design (owner 2026-11-18/19, docs/TEMPLATE.md): the /explainer-video-production/ process. Large cards in a snap
 * carousel at every width (arrows on desktop, swipe on mobile): 16:9 illustration, Pacifico pink step number, ink week chip,
 * 23px title, 17px muted text; lemon CTA below. Live pages keep their full step text and tag chips in the same card.
 * Every page that describes the process uses this component. Do not change per page.
 */
export function ProcessSteps({ heading, steps, cta }: { heading: React.ReactNode; steps: ProcessStep[]; cta: React.ReactNode }) {
  return (
    <section aria-label="Process" className="bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 lg:py-16">
        {heading}
        <div className="mt-6">
        <Scroller label="Production steps">
          {steps.map((s) => (
            <li key={s.n} aria-label={`Step ${s.n}`} className="relative flex w-[82vw] max-w-[380px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] border-2 border-line bg-white sm:w-[360px]">
              {s.image && (
                // eslint-disable-next-line @next/next/no-img-element -- 1280×720 WebP illustration, sized by the card
                <img src={s.image} alt={s.alt ?? ""} width={1280} height={720} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
              )}
              <p className={`flex items-center justify-between px-6 font-[family-name:var(--font-display)] text-[14px] font-bold ${s.image ? "pt-5" : "pt-6"}`}>
                <span className="font-serif text-[26px] font-normal text-pink">{s.n}</span>
                {s.week && <span className="rounded-full bg-ink px-2.5 py-1 text-white">{s.week}</span>}
              </p>
              <h3 className="flex min-h-[2.6em] items-start px-6 pt-3 !text-[23px] !font-bold !leading-[1.25]" title={s.fullTitle}>
                {s.title}
                {s.fullTitle && s.fullTitle !== s.title && <span className="sr-only"> ({s.fullTitle})</span>}
              </h3>
              {s.bodyHtml ? (
                <p className={`px-6 pt-2 text-[17px] leading-snug text-muted ${s.tags?.length ? "" : "pb-6"}`} dangerouslySetInnerHTML={{ __html: s.bodyHtml }} />
              ) : (
                <p className="px-6 pb-6 pt-2 text-[17px] leading-snug text-muted">
                  {s.line}
                  {s.caption && <span className="sr-only"> {s.caption}</span>}
                </p>
              )}
              {s.tags && s.tags.length > 0 && (
                <ul className="mt-auto flex flex-wrap gap-2 px-6 pb-6 pt-4">
                  {s.tags.map((t) => (
                    <li key={t} className="rounded-full bg-panel px-3 py-1 text-[13px] font-medium text-ink-2">{t}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </Scroller>
        </div>
        <div className="mt-10">{cta}</div>
      </div>
    </section>
  );
}
