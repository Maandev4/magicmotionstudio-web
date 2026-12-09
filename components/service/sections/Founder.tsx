import "server-only";
import type { Founder } from "@/lib/liveSections";
import { WRAP, H2_LIVE } from "./ui";

/**
 * About-us founder block in the locked design (docs/DESIGN-LOCK.md): photo, badge, fact rows and LinkedIn in a
 * left column (sticky on lg+); name, role, story, figure tiles, a chip row and the client quote on the right.
 * Single column at 390. Words unchanged (design tracker row 4).
 */
export function FounderBlock({ f, label, tone = "white" }: { f: Founder; label: string; tone?: "white" | "panel" }) {
  return (
    <section data-block="live" data-live={label} className={tone === "panel" ? "bg-panel" : "bg-white"}>
      <div className={`${WRAP} grid gap-10 py-14 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-16 lg:py-20`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-[24px] border-2 border-line-2 bg-panel">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.image.src} alt={f.image.alt} title={f.image.title} width={760} height={760} loading="lazy" className="block aspect-square w-full object-cover" />
            {f.badge && <p className="absolute bottom-4 left-4 rounded-full bg-[var(--color-lemon)] px-4 py-1.5 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink">{f.badge}</p>}
          </div>
          <dl className="mt-5 divide-y-2 divide-line rounded-[24px] border-2 border-line-2 bg-white px-5">
            {f.facts.map((x) => (
              <div key={x.label} className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.08em] text-ink-2">{x.label}</dt>
                <dd className="text-right font-[family-name:var(--font-display)] text-[16px] font-bold text-ink">{x.value}</dd>
              </div>
            ))}
          </dl>
          {f.link && (
            <a href={f.link.href} target="_blank" rel="noopener" className="mt-4 inline-flex min-h-11 items-center font-[family-name:var(--font-display)] font-bold text-ink underline-offset-4 hover:underline">
              {f.link.text} <span aria-hidden className="ml-1.5">↗</span>
            </a>
          )}
        </div>
        <div className="min-w-0">
          {f.eyebrow && <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink">{f.eyebrow}</p>}
          <h2 className={`${H2_LIVE} mt-2 text-[clamp(34px,3.8vw,56px)] font-semibold leading-[1.04] tracking-[-0.035em] [&_span]:text-pink`} dangerouslySetInnerHTML={{ __html: f.h2Html }} />
          {f.role && <p className="mt-3 font-[family-name:var(--font-display)] text-[18px] font-bold text-ink-2" dangerouslySetInnerHTML={{ __html: f.role }} />}
          <div className="mt-6 flex max-w-[68ch] flex-col gap-5">
            {f.proseHtml.map((p, i) => (
              <p key={i} className="text-[18px] leading-[1.65] text-ink-2 [&_strong]:text-ink" dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>
          {f.stats.length > 0 && (
            <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {f.stats.map((s) => (
                <div key={s.label} className="flex flex-col rounded-[24px] border-2 border-line-2 bg-white p-5">
                  <dt className="order-2 mt-2 text-[14px] leading-snug text-ink-2">{s.label}</dt>
                  <dd className="order-1 font-[family-name:var(--font-display)] text-[clamp(30px,3vw,40px)] font-black leading-none tracking-[-0.03em] text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="mt-10 font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.1em] text-ink-2">{f.chips.label}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {f.chips.items.map((x) => (
              <li key={x} className="rounded-full bg-panel px-4 py-1.5 text-[15px] font-semibold text-ink">{x}</li>
            ))}
          </ul>
          {f.quote && (
            <figure className="mt-10 rounded-[24px] bg-ink p-6 text-white lg:p-8">
              <blockquote className="text-[18px] leading-relaxed text-white/90" dangerouslySetInnerHTML={{ __html: f.quote.textHtml }} />
              <figcaption className="mt-5 flex items-center gap-3">
                <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] font-[family-name:var(--font-display)] text-[15px] font-black text-ink">{f.quote.initials}</span>
                <span>
                  <span className="block font-[family-name:var(--font-display)] font-bold text-white">{f.quote.name}</span>
                  <span className="block text-[14px] text-white/70">{f.quote.role}</span>
                </span>
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
