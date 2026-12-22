import { RevealHeading } from "@/components/RevealHeading";
import { WRAP } from "@/components/service/sections/ui";

const SECTION = `${WRAP} py-14 lg:py-16`;
const EYEBROW = "font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink";

export type Changes = { eyebrow: string; /** Render the two columns as a real <table> (same look). Explainer page, owner 2026-12-22. */ table?: boolean; h2: { before: string; accent: string }; /** Optional live intro paragraphs under the H2 (owner 2026-12-01, pricing page). The reference page has none. */ intro?: string[]; before: { title: string; subhead: string; items: string[] }; after: { title: string; subhead: string; items: string[]; /** Optional live detail line under each item (2D page). */ details?: string[] } };

/**
 * "What changes when you work with us": typical studio vs Magic Motion Studio. The explainer page's block, shared so
 * every explainer page carries the same one, same copy (owner, 2026-12-01). Data: content/services/explainer-video-production.json "compare".
 */
export function CompareChanges({ c }: { c: Changes }) {
  return (
    <>
      <section aria-labelledby="compare" className="bg-white">
        <div className={SECTION}>
          <div className="text-center">
            <p className={EYEBROW}>{c.eyebrow}</p>
            <div id="compare">
              <RevealHeading a={c.h2.before} b={c.h2.accent} className="mt-2" />
            </div>
            {c.intro?.map((x, i) => (
              <p key={i} className="mx-auto mt-4 max-w-[60ch] text-[18px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: x }} />
            ))}
          </div>
          {c.table && !c.after.details ? <CompareTable c={c} /> : (
          <div className="mx-auto mt-12 grid max-w-[1000px] gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-line">
            <div className="md:pr-12">
              <p className="inline-flex items-center gap-2 rounded-full bg-panel px-4 py-2 font-[family-name:var(--font-display)] text-[15px] font-bold">
                {c.before.title} <span aria-hidden className="text-[#b0124f]">✕</span>
              </p>
              {c.before.subhead && <h3 className="mt-6 !text-[clamp(24px,2.4vw,32px)] !font-bold !leading-tight text-muted">{c.before.subhead}</h3>}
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
              {c.after.subhead && <h3 className="mt-6 !text-[clamp(24px,2.4vw,32px)] !font-black !leading-tight text-ink">{c.after.subhead}</h3>}
              <ul className="mt-6 flex flex-col gap-4">
                {c.after.items.map((x, i) => (
                  <li key={x} className="flex gap-3 text-[17px] font-semibold text-ink">
                    <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-[12px] text-[var(--color-lemon)]">✓</span>
                    {c.after.details?.[i] ? (
                      // Headline only; the description opens on tap, so the two columns stay balanced (owner 2026-12-01).
                      <details className="group/cd flex-1">
                        <summary className="flex min-h-6 cursor-pointer list-none items-start justify-between gap-3 [&::-webkit-details-marker]:hidden">
                          {x}
                          <span aria-hidden className="mt-0.5 shrink-0 text-[18px] leading-none text-muted transition-transform group-open/cd:rotate-45">+</span>
                        </summary>
                        <span className="mt-2 block text-[16px] font-normal leading-relaxed text-ink-2 [&_a]:underline [&_a]:underline-offset-4" dangerouslySetInnerHTML={{ __html: c.after.details[i] }} />
                      </details>
                    ) : (
                      x
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          )}
        </div>
      </section>

    </>
  );
}

const X_ICON = "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-line-3 text-[12px] text-faint";
const V_ICON = "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-[12px] text-[var(--color-lemon)]";

/**
 * Same two columns as the list version, built as a real <table> (one row per before/after pair) so search engines read
 * the comparison as a table. Rows/sections use display:contents; the cells sit on a CSS grid. Mobile keeps the
 * column order (all "Typical studio" first) via `order`.
 */
function CompareTable({ c }: { c: Changes }) {
  const n = Math.max(c.before.items.length, c.after.items.length);
  const rows = Array.from({ length: n }, (_, i) => i);
  return (
    <table className="mx-auto mt-12 grid max-w-[1000px] text-left md:grid-cols-2">
      <caption className="sr-only">{`${c.before.title} compared with ${c.after.title}`}</caption>
      <thead className="contents">
        <tr className="contents">
          <th scope="col" className="order-1 pb-6 text-left font-normal md:order-none md:border-r md:border-line md:pr-12">
            <p className="inline-flex items-center gap-2 rounded-full bg-panel px-4 py-2 font-[family-name:var(--font-display)] text-[15px] font-bold">
              {c.before.title} <span aria-hidden className="text-[#b0124f]">✕</span>
            </p>
            {c.before.subhead && <h3 className="mt-6 !text-[clamp(24px,2.4vw,32px)] !font-bold !leading-tight text-muted">{c.before.subhead}</h3>}
          </th>
          <th scope="col" className="order-3 mt-12 pb-6 text-left font-normal md:order-none md:mt-0 md:pl-12">
            <p className="inline-flex items-center gap-2 rounded-full bg-[var(--color-lemon)] px-4 py-2 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink">
              {c.after.title} <span aria-hidden>✓</span>
            </p>
            {c.after.subhead && <h3 className="mt-6 !text-[clamp(24px,2.4vw,32px)] !font-black !leading-tight text-ink">{c.after.subhead}</h3>}
          </th>
        </tr>
      </thead>
      <tbody className="contents">
        {rows.map((i) => (
          <tr key={i} className="contents">
            <td className={`order-2 md:order-none md:border-r md:border-line md:pr-12 ${i < n - 1 ? "pb-4" : ""}`}>
              {c.before.items[i] && (
                <span className="flex gap-3 text-[17px] text-muted">
                  {/* Glyph in CSS, not text: the price checks read each row as one sentence. */}
                  <span aria-hidden className={`${X_ICON} before:content-['✕']`} />
                  {c.before.items[i]}
                </span>
              )}
            </td>
            <td className={`order-4 md:order-none md:pl-12 ${i < n - 1 ? "pb-4" : ""}`}>
              {c.after.items[i] && (
                <span className="flex gap-3 text-[17px] font-semibold text-ink">
                  <span aria-hidden className={V_ICON}>✓</span>
                  {c.after.items[i]}
                </span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
