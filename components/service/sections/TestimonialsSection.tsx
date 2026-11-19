import type { Head, Review, Stat } from "@/lib/liveSections";
import { ReviewsSection, LARRY_PROJECT, type ReviewItem } from "@/components/reviews/ReviewsSection";
import { Extras } from "./ContentSection";

/**
 * Live client reviews on the LOCKED testimonial design (components/reviews/ReviewsSection, the homepage section).
 * Every word of the live block is kept: heading, eyebrow, rating line, names, roles, dates/projects/source lines,
 * quotes, footnotes and any stats. Angelo C. (Larry N' Leonard) is pulled out with the project card when present.
 */
const plain = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, " ").trim();

export function TestimonialsSection({ head, items, label, stats = [], extras = [] }: { head: Head; items: Review[]; label: string; stats?: Stat[]; extras?: string[] }) {
  const [rating, ...notes] = head.introHtml;
  const toItem = (r: Review): ReviewItem => ({
    name: r.name,
    role: [r.initials, r.role, ...r.meta].filter(Boolean).join(" · "),
    text: plain(r.quoteHtml),
  });
  const leadRaw = items.find((r) => /^Angelo\b/.test(r.name)) ?? items[0];
  const lead = leadRaw && { ...toItem(leadRaw), project: /^Angelo\b/.test(leadRaw.name) ? LARRY_PROJECT : undefined };
  const rest = items.filter((r) => r !== leadRaw).map(toItem);
  return (
    <div data-block="live" data-live={label}>
      <ReviewsSection
        labelledBy={`${label}-h`}
        eyebrow={head.eyebrow}
        heading={<span className="[&_span]:font-serif [&_span]:text-[var(--color-lemon)]" dangerouslySetInnerHTML={{ __html: head.h2Html }} />}
        rating={
          rating ? (
            <>
              <span aria-hidden className="mr-1.5 tracking-[2px] text-star">★★★★★</span>
              <span className="[&_b]:text-on-stage [&_strong]:text-on-stage" dangerouslySetInnerHTML={{ __html: rating }} />
            </>
          ) : undefined
        }
        lead={lead}
        reviews={rest}
        after={
          <>
            {stats.length > 0 && (
              <dl className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.value + s.label} className="flex flex-col-reverse rounded-[20px] bg-stage-2 p-5">
                    <dt className="mt-2 text-[14px] leading-snug text-on-stage-muted">{s.label}</dt>
                    <dd className="font-[family-name:var(--font-display)] text-[34px] font-black leading-none tracking-[-0.03em] text-on-stage">{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <Extras items={extras} dark />
            {notes.map((n, i) => (
              <p key={i} className="mt-6 max-w-[80ch] text-[14px] text-on-stage-muted" dangerouslySetInnerHTML={{ __html: n }} />
            ))}
          </>
        }
      />
    </div>
  );
}
