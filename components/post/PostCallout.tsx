import type { Callout } from "@/lib/linkClusters";

/**
 * Mid-article service callout (2026-12-11, internal-linking): one short paragraph that links the post to its money page,
 * its pricing page and, when one is published, a matching case study. Server-rendered plain links, no client JS.
 */
export function PostCallout({ c }: { c: Callout }) {
  return (
    <aside data-block="added" aria-label={c.eyebrow} className="bg-white py-4 lg:py-6">
      <div className="max-w-[780px] rounded-[20px] border-2 border-line bg-panel p-6 sm:p-7">
        <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-pink-ink">{c.eyebrow}</p>
        <p className="mt-2 text-[17px] leading-[1.65] text-ink-2">
          {c.parts.map((p, i) =>
            "href" in p ? (
              <a key={i} href={p.href} className="font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-pink-ink">
                {p.text}
              </a>
            ) : (
              <span key={i}>{p.text}</span>
            ),
          )}
        </p>
        {c.caseStudy && (
          <p className="mt-3 text-[16px] leading-relaxed text-ink-2">
            {c.caseStudy.lead}{" "}
            <a href={c.caseStudy.href} className="font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-pink-ink">
              {c.caseStudy.title}
            </a>
            .
          </p>
        )}
        <a
          href="#book"
          className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[var(--color-lemon)] px-6 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink transition hover:brightness-95"
        >
          Get a price in 24h <span aria-hidden className="ml-1.5">→</span>
        </a>
      </div>
    </aside>
  );
}
