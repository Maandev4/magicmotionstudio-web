import type { Doc } from "@/lib/content";
import { liveHtml } from "@/lib/render";
import { restoreSectionAnchors } from "@/lib/tocAnchors";

/**
 * Legal pages (privacy policy, terms) on the new design, step 7: the site header and footer, the display face for the
 * title, and one readable column of live text. No pricing, reviews or calls to action, so nothing competes with the terms.
 */
export function LegalPage({ doc }: { doc: Doc }) {
  const updated = doc.modified || doc.date;
  const sections = restoreSectionAnchors(
    doc.sections.map((s) => liveHtml(s.html)).filter((h) => h.replace(/<[^>]+>/g, " ").trim().length > 2),
  );
  return (
    <article className="bg-white">
      <header className="relative isolate -mt-[84px] bg-ink pb-14 pt-[128px] text-white">
        <div className="mx-auto max-w-[760px] px-4 text-center sm:px-8">
          <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]">Magic Motion Studio</p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(34px,4vw,54px)] font-black leading-[1.05] tracking-[-0.035em] text-white">{doc.h1}</h1>
          {updated && (
            <p className="mt-4 text-[15px] text-white/70">
              Last updated{" "}
              <time dateTime={updated}>
                {new Date(updated).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" })}
              </time>
            </p>
          )}
        </div>
      </header>
      <div className="mx-auto max-w-[760px] px-4 pb-20 pt-10 sm:px-8">
        {sections.map((html, i) => (
          <div key={i} className="cs-live legal-live mt-8" dangerouslySetInnerHTML={{ __html: html }} />
        ))}
      </div>
    </article>
  );
}
