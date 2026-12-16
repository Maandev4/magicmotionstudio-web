import { ArrowRight } from "lucide-react";
import type { Callout } from "@/lib/linkClusters";

/**
 * High-contrast mid-article service callout (navy card + brand yellow button).
 * Links the post to its money page, pricing page, and matching published case study.
 */
export function PostCallout({ c }: { c: Callout }) {
  return (
    <aside data-block="added" aria-label={c.eyebrow} className="py-5 lg:py-7">
      <div className="overflow-hidden rounded-[24px] bg-[#0d0d1e] p-6 text-white shadow-[0_20px_50px_rgb(13_13_30/0.2)] sm:p-8">
        <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--color-lemon)]">
          {c.eyebrow}
        </p>
        <p className="mt-2.5 text-[17px] leading-[1.65] text-white/90">
          {c.parts.map((p, i) =>
            "href" in p ? (
              <a
                key={i}
                href={p.href}
                className="font-semibold text-[var(--color-lemon)] underline decoration-2 underline-offset-4 hover:text-white"
              >
                {p.text}
              </a>
            ) : (
              <span key={i}>{p.text}</span>
            ),
          )}
        </p>
        {c.caseStudy && (
          <p className="mt-3 text-[15.5px] leading-relaxed text-white/75">
            {c.caseStudy.lead}{" "}
            <a
              href={c.caseStudy.href}
              className="font-semibold text-white underline decoration-2 underline-offset-4 hover:text-[var(--color-lemon)]"
            >
              {c.caseStudy.title}
            </a>
            .
          </p>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href="#book"
            className="inline-flex min-h-12 items-center rounded-full bg-[var(--color-lemon)] px-6 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)]"
          >
            Get a price in 24h <ArrowRight className="ml-1.5 size-4" />
          </a>
          <a
            href={c.service.href}
            className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 font-[family-name:var(--font-display)] text-[14px] font-bold text-white/90 transition hover:border-white hover:text-white"
          >
            {c.service.label} →
          </a>
        </div>
      </div>
    </aside>
  );
}
