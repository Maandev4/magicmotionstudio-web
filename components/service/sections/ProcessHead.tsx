import type { Head } from "@/lib/liveSections";
import { EYEBROW_PINK, H2_LIVE } from "@/components/service/sections/ui";

/**
 * Process header with the reference page's left alignment (owner 2026-12-03, corporate page): eyebrow + H2 and the
 * intro's first sentence on the left (the rest behind Read more, in the HTML), the live note as a callout card on the
 * right (panel, lemon left border, bullets and a closing line, all in the live note's own words).
 */
export function ProcessHead({ h, c }: { h: Head; c: { title: string; sub?: string; bullets: string[]; last: string } }) {
  const intro = h.introHtml.join(" ");
  const m = intro.match(/^(.*?[.!?])\s+([\s\S]+)$/);
  const [lead, rest] = m ? [m[1], m[2]] : [intro, ""];
  return (
    <div className="grid gap-8 lg:grid-cols-[55fr_45fr] lg:items-start lg:gap-12">
      <div>
        {h.eyebrow && <p className={EYEBROW_PINK}>{h.eyebrow}</p>}
        <h2 className={`${H2_LIVE} mt-2 [&_span]:text-pink`} dangerouslySetInnerHTML={{ __html: h.h2Html }} />
        <p className="prose-live mt-4 max-w-[60ch] text-[18px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: lead }} />
        {rest && (
          <details className="group/rm mt-1">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center font-[family-name:var(--font-display)] text-[15px] font-bold text-ink underline underline-offset-4 [&::-webkit-details-marker]:hidden">
              <span className="group-open/rm:hidden">Read more</span>
              <span className="hidden group-open/rm:inline">Show less</span>
            </summary>
            <p className="prose-live mt-2 max-w-[60ch] text-[17px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: rest }} />
          </details>
        )}
      </div>
      <aside className="rounded-[20px] border-l-4 border-[var(--color-lemon)] bg-panel p-6 lg:p-7">
        <p className="font-[family-name:var(--font-display)] text-[19px] font-bold text-ink">{c.title}</p>
        {c.sub && <p className="mt-1 text-[16px] text-ink-2">{c.sub}</p>}
        <ul className="mt-4 flex flex-col gap-2.5">
          {c.bullets.map((x) => (
            <li key={x} className="flex gap-2.5 text-[16px] leading-snug text-ink">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" />
              {x}
            </li>
          ))}
        </ul>
        <p className="mt-4 flex gap-2.5 text-[16px] font-bold leading-snug text-ink">
          <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] text-[11px]">✓</span>
          {c.last}
        </p>
      </aside>
    </div>
  );
}
