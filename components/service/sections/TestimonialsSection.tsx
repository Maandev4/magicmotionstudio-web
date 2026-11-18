import type { Head, Review, Stat } from "@/lib/liveSections";
import { Extras } from "./ContentSection";
import { Scroller } from "@/components/service/Scroller";
import { ClampText } from "./Mobile";
import { WRAP, EYEBROW, H2_LIVE as H2 } from "./ui";

/**
 * Live client reviews (verbatim, owner-confirmed real): ink band, heading + rating line + footnote, review cards in a
 * carousel. Each quote is clamped to 6 lines with "Read more" (full text stays in the HTML).
 */
export function TestimonialsSection({ head, items, label, stats = [], extras = [] }: { head: Head; items: Review[]; label: string; stats?: Stat[]; extras?: string[] }) {
  const [rating, ...notes] = head.introHtml;
  return (
    <section data-block="live" data-live={label} aria-labelledby={`${label}-h`} className="stage">
      <div className={`${WRAP} py-14 lg:py-20`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            {head.eyebrow && <p className={`${EYEBROW} text-[var(--color-lemon)]`}>{head.eyebrow}</p>}
            <h2 id={`${label}-h`} className={`${H2} mt-2 text-white [&_span]:text-[var(--color-lemon)]`} dangerouslySetInnerHTML={{ __html: head.h2Html }} />
          </div>
          {rating && (
            <p className="flex items-center gap-2 text-[16px] text-white/80 [&_b]:font-[family-name:var(--font-display)] [&_b]:text-[22px] [&_b]:font-black [&_b]:text-white">
              <span aria-hidden className="tracking-[2px] text-[var(--color-lemon)]">★★★★★</span>
              <span dangerouslySetInnerHTML={{ __html: rating }} />
            </p>
          )}
        </div>
        <div className="[&_button[aria-label]]:border-white [&_button[aria-label]]:text-white">
          <Scroller label={head.h2Html.replace(/<[^>]+>/g, "").trim() || "Client reviews"}>
            {items.map((r) => (
              <li key={r.name + r.quoteHtml.slice(0, 20)} className="flex w-[84vw] max-w-[440px] shrink-0 snap-start flex-col rounded-[24px] bg-stage-2 p-7 sm:w-[400px]">
                <div className="flex items-center gap-3">
                  {r.initials && <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] font-[family-name:var(--font-display)] text-[15px] font-black text-ink">{r.initials}</span>}
                  <p className="font-[family-name:var(--font-display)] text-[18px] font-bold text-white">{r.name}</p>
                </div>
                {r.role && <p className="mt-1 text-[14px] text-white/70">{r.role}</p>}
                {r.meta.slice(0, -1).length > 0 && <p className="mt-3 text-[13px] text-white/60">{r.meta.slice(0, -1).join(" · ")}</p>}
                <ClampText lines={6} lineHeight={25.6} className="mt-4" dark>
                  <p className="text-[16px] leading-[1.6] text-white/85" dangerouslySetInnerHTML={{ __html: r.quoteHtml }} />
                </ClampText>
                {r.meta.length > 0 && <p className="mt-auto pt-5 text-[13px] font-semibold text-[var(--color-lemon)]">{r.meta[r.meta.length - 1]}</p>}
              </li>
            ))}
          </Scroller>
        </div>
        {stats.length > 0 && (
          <dl className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.value + s.label} className="flex flex-col-reverse rounded-[20px] bg-stage-2 p-5">
                <dt className="mt-2 text-[14px] leading-snug text-white/75">{s.label}</dt>
                <dd className="font-[family-name:var(--font-display)] text-[34px] font-black leading-none tracking-[-0.03em] text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <Extras items={extras} dark />
        {notes.map((n, i) => (
          <p key={i} className="mt-6 max-w-[80ch] text-[14px] text-white/60" dangerouslySetInnerHTML={{ __html: n }} />
        ))}
      </div>
    </section>
  );
}
