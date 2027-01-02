import Link from "next/link";
import type { Doc } from "@/lib/content";
import { WRAP } from "./ui";

/** Related services (live-content pages): the same links the generic page carried, in template cards. */
/** On quote-only pages (anime, 3D; owner rule R7) a related card never shows dollar figures from the linked page's
 * description: it reads "Quoted on the brief within 24 hours" instead (owner 2026-12-01, anime Chicago VTuber card). */
export const QUOTE_ONLY_LINE = "Quoted on the brief within 24 hours";
export function RelatedServices({ docs, heading = "Related services", cta = "See service", quoteOnly = false }: { docs: Doc[]; heading?: string; cta?: string; quoteOnly?: boolean }) {
  if (!docs.length) return null;
  return (
    <section aria-label="Related" className="bg-white">
      <div className={`${WRAP} pt-14 lg:pt-20`}>
        <h2 className="!text-[clamp(28px,2.8vw,40px)]">{heading}</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {docs.map((r) => (
            <li key={r.path} className="min-w-0">
              <Link href={r.path} className="group flex h-full flex-col rounded-[24px] border-2 border-line bg-white p-6 transition hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                <h3 className="font-[family-name:var(--font-display)] !text-[20px] !font-bold !leading-[1.2] text-ink">{r.h1 || r.title}</h3>
                <span className="mt-2 line-clamp-3 text-[15px] leading-snug text-ink-2">{quoteOnly && /\$\s?\d/.test(r.cardDescription ?? r.seo.description) ? QUOTE_ONLY_LINE : (r.cardDescription ?? r.seo.description)}</span>
                <span className="mt-auto pt-5 font-[family-name:var(--font-display)] font-bold text-pink-ink group-hover:underline group-hover:underline-offset-4">
                  {`${cta} `}
                  <span aria-hidden>→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
