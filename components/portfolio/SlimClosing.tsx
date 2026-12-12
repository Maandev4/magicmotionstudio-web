import { revisionsLine } from "@/lib/pricing";
import site from "@/content/site.json";
import { QuotePanel } from "@/components/QuotePanel";
import { WRAP, H2_LIVE as H2 } from "@/components/service/sections/ui";

/**
 * The locked slim closing (same markup and form as ClosingSection's slim variant on the live service pages), for pages
 * whose live copy has no closing section of its own: centred heading (+ optional intro), then the homepage form.
 */
export function SlimClosing({ heading, intro, after, needs, preselect }: { heading: React.ReactNode; intro?: string; /** Under the intro (blog posts: the related service link). */ after?: React.ReactNode; needs: string[]; preselect: string }) {
  return (
    <section id="book" data-block="added" aria-labelledby="closing-h" className="stage relative isolate overflow-hidden">
      <div className={`${WRAP} py-16 lg:py-24`}>
        <div className="mx-auto max-w-[760px] text-center">
          <h2 id="closing-h" className={`${H2} mx-auto mt-2 text-white [&_span]:font-serif [&_span]:!font-normal [&_span]:text-[var(--color-lemon)]`}>
            {heading}
          </h2>
          {intro && <p className="mx-auto mt-4 max-w-[60ch] text-[18px] leading-relaxed text-white/80">{intro}</p>}
          {after}
        </div>
        <div className="mt-12 rounded-[32px] bg-white p-5 text-ink sm:p-10">
          <QuotePanel
            calendly={site.calendly}
            proof
            preselect={preselect}
            needs={needs}
            submitLabel="Get my price"
            marks="ink"
            heard={false}
            guarantees={["Full rights to your video", revisionsLine, "3–4 weeks, brief to final", "One team, no handoffs"]}
          />
        </div>
      </div>
    </section>
  );
}
