import type { Head, Review } from "@/lib/liveSections";
import { Scroller } from "@/components/service/Scroller";
import { ClampText } from "./Mobile";
import { WRAP, EYEBROW, H2_LIVE as H2 } from "./ui";

/**
 * Live client reviews (verbatim, owner-confirmed real): ink band, heading + rating line + footnote, review cards in a
 * carousel. Each quote is clamped to 6 lines with "Read more" (full text stays in the HTML).
 */
export function TestimonialsSection({ head, items, label }: { head: Head; items: Review[]; label: string }) {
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
                <p className="font-[family-name:var(--font-display)] text-[18px] font-bold text-white">{r.name}</p>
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
        {notes.map((n, i) => (
          <p key={i} className="mt-6 max-w-[80ch] text-[14px] text-white/60" dangerouslySetInnerHTML={{ __html: n }} />
        ))}
      </div>
    </section>
  );
}
