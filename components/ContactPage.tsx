import * as cheerio from "cheerio";
import { CalendarDays, Clock, Mail, MapPin } from "lucide-react";
import type { Doc } from "@/lib/content";
import { fixHeadingOrder, liveHtml } from "@/lib/render";
import { QuotePanel } from "@/components/QuotePanel";
import site from "@/content/site.json";

/**
 * Contact page (owner 2026-12-03, "fix contact design"): eyebrow, H1 and intro, then the four live contact cards as
 * icon cards; the quote form every page closes with on the right. Every live word stays in the HTML: the live form's
 * own status lines ("Message sent!", hints, error) are kept as hidden form states, since QuotePanel shows its own.
 */
const ICONS = [Mail, CalendarDays, Clock, MapPin];

export function ContactPage({ doc }: { doc: Doc }) {
  const $ = cheerio.load(doc.sections.map((s) => liveHtml(s.html)).join("\n"), null, false);
  const intro = $("section p").first();
  const eyebrow = intro.prevAll("div").last().text().trim();
  const cards = intro
    .next("div")
    .children("div")
    .map((_, el) => {
      const c = $(el);
      const value = c.children("a, span").first();
      return {
        label: c.children("div").first().text().trim(),
        valueHtml: $.html(value),
        sub: c.children("p").first().text().trim(),
      };
    })
    .get();
  // Directly under the page H1, so its heading may be no deeper than h2 (heading order, as before).
  const status = fixHeadingOrder($.html(intro.parent().next("div")), 2);
  return (
    <div className="bg-white">
      <section className="mx-auto grid max-w-[1200px] items-start gap-12 px-4 pb-16 pt-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-14 lg:pb-20 lg:pt-20">
        <div>
          {eyebrow && <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink">{eyebrow}</p>}
          <h1 className="mt-2 max-w-[18ch] font-[family-name:var(--font-display)] !text-[clamp(36px,4vw,56px)] !leading-[1.04] font-black leading-[1.03] tracking-[-0.035em] text-ink">{doc.h1}</h1>
          <p className="mt-5 max-w-[46ch] text-[18px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: intro.html() ?? "" }} />
          <ul className="mt-10 flex flex-col gap-3">
            {cards.map((c, i) => {
              const Icon = ICONS[i] ?? Mail;
              return (
                <li key={c.label} className="flex items-start gap-4 rounded-[20px] border-2 border-line bg-white p-4 sm:p-5">
                  <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-ink text-[var(--color-lemon)]">
                    <Icon className="size-5" strokeWidth={2} />
                  </span>
                  <span className="min-w-0">
                  <p className="font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.08em] text-ink-2">{c.label}</p>
                  <p
                    className="[overflow-wrap:anywhere] font-[family-name:var(--font-display)] text-[17px] font-bold text-ink [&_a]:inline-flex [&_a]:min-h-8 [&_a]:items-center [&_a]:underline-offset-4 hover:[&_a]:text-pink-ink hover:[&_a]:underline"
                    dangerouslySetInnerHTML={{ __html: c.valueHtml }}
                  />
                  {c.sub && <p className="text-[15px] leading-snug text-ink-2">{c.sub}</p>}
                  </span>
                </li>
              );
            })}
          </ul>
          {/* The live form's status lines, kept as hidden states (QuotePanel renders its own success and error). */}
          <div hidden dangerouslySetInnerHTML={{ __html: status }} />
        </div>
        <div id="book" className="relative isolate overflow-hidden rounded-[32px] bg-panel px-4 pb-6 sm:px-6 [&>div:last-child]:mt-6">
          {/* Colour behind the frosted form (contact page only, owner 2026-12-03 "glassy look"). */}
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 -z-10 size-[340px] rounded-full bg-[var(--color-lemon)] opacity-70 blur-[90px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 -z-10 size-[320px] rounded-full bg-pink opacity-40 blur-[100px]" />
          <QuotePanel
            calendly={site.calendly}
            proof
            preselect="Not sure"
            needs={["Explainer", "Anime", "2D animation", "Not sure"]}
            submitLabel="Get my price"
            marks="ink"
            heard={false}
            noCalendar
            glass
            guarantees={["Full rights to your video", "3 revision rounds", "3–4 weeks, brief to final", "One team, no handoffs"]}
          />
        </div>
      </section>
    </div>
  );
}
