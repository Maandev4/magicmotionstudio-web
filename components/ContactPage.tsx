import type { Doc } from "@/lib/content";
import { fixHeadingOrder, liveHtml } from "@/lib/render";
import { QuotePanel } from "@/components/QuotePanel";
import site from "@/content/site.json";

/**
 * Contact page on the new design, step 7: the live heading, intro and contact cards on the left, and the same quote
 * form every page closes with on the right (same component, same fields). The live form's own success and error states
 * are dropped by liveHtml, as on every other page, because this form handles them itself.
 */
export function ContactPage({ doc }: { doc: Doc }) {
  // The live copy sits directly under the page H1, so its first heading may be no deeper than h2 (heading order).
  const live = fixHeadingOrder(doc.sections.map((s) => liveHtml(s.html)).join("\n"), 2);
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-[1200px] px-4 pt-12 sm:px-8 lg:pt-20">
        <h1 className="max-w-[22ch] font-[family-name:var(--font-display)] text-[clamp(36px,4.4vw,62px)] font-black leading-[1.03] tracking-[-0.035em] text-ink">{doc.h1}</h1>
      </section>
      <section className="mx-auto grid max-w-[1200px] items-start gap-10 px-4 py-12 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14 lg:py-16">
        <div className="cs-live contact-live" dangerouslySetInnerHTML={{ __html: live }} />
        <div id="book">
          <QuotePanel
            calendly={site.calendly}
            proof
            preselect="Not sure"
            needs={["Explainer", "Anime", "2D animation", "Not sure"]}
            submitLabel="Get my price"
            marks="ink"
            heard={false}
            guarantees={["Full rights to your video", "3 revision rounds", "3–4 weeks, brief to final", "One team, no handoffs"]}
          />
        </div>
      </section>
    </div>
  );
}
