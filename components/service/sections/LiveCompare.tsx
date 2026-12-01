import "server-only";
import type { BeforeAfter } from "@/lib/liveSections";
import { WRAP } from "./ui";

/**
 * Live-copy before/after comparison in the locked "What changes when you work with us" design
 * (components/service/sections/CompareChanges.tsx, which is locked and not edited). Same markup and classes; adds the
 * live intro paragraph under the H2, which the locked block has no slot for. Keep the two in step.
 */
export function LiveCompare({ c, label }: { c: BeforeAfter; label: string }) {
  return (
    <section data-block="live" data-live={label} className="bg-white">
      <div className={`${WRAP} py-14 lg:py-16`}>
        <div className="text-center">
          {c.head.eyebrow && <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink">{c.head.eyebrow}</p>}
          <h2 className="mx-auto mt-2 max-w-[24ch] text-[clamp(34px,3.8vw,56px)] font-semibold leading-[1.04] tracking-[-0.035em] [&_span]:font-serif [&_span]:!font-normal [&_span]:text-pink" dangerouslySetInnerHTML={{ __html: c.head.h2Html }} />
          {c.head.introHtml.map((x, i) => (
            <p key={i} className="mx-auto mt-4 max-w-[60ch] text-[18px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: x }} />
          ))}
        </div>
        <div className="mx-auto mt-12 grid max-w-[1000px] gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-line">
          <div className="md:pr-12">
            <p className="inline-flex items-center gap-2 rounded-full bg-panel px-4 py-2 font-[family-name:var(--font-display)] text-[15px] font-bold">
              {c.before.title} <span aria-hidden className="text-[#b0124f]">✕</span>
            </p>
            <h3 className="mt-6 !text-[clamp(24px,2.4vw,32px)] !font-bold !leading-tight text-muted">{c.before.subhead}</h3>
            <ul className="mt-6 flex flex-col gap-4">
              {c.before.items.map((x) => (
                <li key={x} className="flex gap-3 text-[17px] text-muted">
                  <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-line-3 text-[12px] text-faint">✕</span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:pl-12">
            <p className="inline-flex items-center gap-2 rounded-full bg-[var(--color-lemon)] px-4 py-2 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink">
              {c.after.title} <span aria-hidden>✓</span>
            </p>
            <h3 className="mt-6 !text-[clamp(24px,2.4vw,32px)] !font-black !leading-tight text-ink">{c.after.subhead}</h3>
            <ul className="mt-6 flex flex-col gap-4">
              {c.after.items.map((x) => (
                <li key={x} className="flex gap-3 text-[17px] font-semibold text-ink">
                  <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-[12px] text-[var(--color-lemon)]">✓</span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
