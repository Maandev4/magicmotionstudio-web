const firstSentence = (s: string) => s.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? s;

/** Compact process: one row of step cards (stacked on mobile). The full live caption stays in the HTML. */
export function ProcessSteps({ heading, steps, cta }: { heading: React.ReactNode; steps: { n: string; week: string; title: string; caption: string; image?: string; alt?: string }[]; cta: React.ReactNode }) {
  return (
    <section aria-label="Process" className="bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 lg:py-16">
        {heading}
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((s) => (
            <li key={s.n} className="flex min-w-0 flex-col overflow-hidden rounded-[20px] border-2 border-line bg-white">
              {s.image && (
                // eslint-disable-next-line @next/next/no-img-element -- 640px still, pre-sized
                <img src={s.image} alt={s.alt ?? ""} width={640} height={360} loading="lazy" decoding="async" className="aspect-video w-full border-b-2 border-line object-cover" />
              )}
              <div className="flex flex-1 flex-col p-5">
              <p className="flex items-center justify-between font-[family-name:var(--font-display)] text-[13px] font-bold">
                <span className="font-serif text-[22px] font-normal text-pink">{s.n}</span>
                <span className="rounded-full bg-ink px-2.5 py-1 text-white">{s.week}</span>
              </p>
              <h3 className="mt-3 !text-[19px] !font-bold !leading-snug">{s.title}</h3>
              <p className="mt-1.5 text-[15px] leading-snug text-muted">{firstSentence(s.caption)}</p>
              <p className="sr-only">{s.caption.slice(firstSentence(s.caption).length).trim()}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10">{cta}</div>
      </div>
    </section>
  );
}
