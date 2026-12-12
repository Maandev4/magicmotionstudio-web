import { revisionsLine } from "@/lib/pricing";
import * as cheerio from "cheerio";
import Link from "next/link";
import { CalendarDays, Clock, Mail, MapPin } from "lucide-react";
import type { Doc } from "@/lib/content";
import { fixHeadingOrder, liveHtml } from "@/lib/render";
import { QuotePanel } from "@/components/QuotePanel";
import { ClientLogos } from "@/components/ClientLogos";
import site from "@/content/site.json";

const ICONS = [Mail, CalendarDays, Clock, MapPin];

function splitContactH1(text: string) {
  const clean = text.replace(/\s+/g, " ").trim();
  const parts = clean.split(" ");
  if (parts.length <= 1) return { lead: "", accent: clean };
  const accent = parts.pop()!;
  return { lead: `${parts.join(" ")} `, accent };
}

/**
 * Contact page: Awwwards dark-stage studio hero with Pacifico accent, 4 elevated dark contact cards,
 * crisp white QuotePanel on the right, followed by giant 2px-divided studio proof stats and client logo marquee.
 * Preserves 100% of live H1, intro, contact cards, links, and hidden status markup in SSR HTML.
 */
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
  const status = fixHeadingOrder($.html(intro.parent().next("div")), 2);
  const { lead, accent } = splitContactH1(doc.h1);

  return (
    <div
      className="contents"
      style={
        {
          "--color-yellow": "var(--color-lemon)",
          "--color-star": "var(--color-lemon)",
        } as React.CSSProperties
      }
    >
      {/* Dark cinematic contact stage */}
      <section className="stage stage-glow relative isolate -mt-[84px] overflow-hidden pb-20 pt-[128px] text-white [--gx:80%] [--gy:10%] lg:pb-28 lg:pt-[148px]">
        <div className="mx-auto grid max-w-[1200px] items-start gap-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-14">
          <div className="min-w-0">
            {eyebrow && (
              <p className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.09em] text-[var(--color-lemon)]">
                {eyebrow}
              </p>
            )}
            <h1
              className="mt-5 max-w-[16ch] text-white [text-wrap:balance]"
              style={{
                fontSize: "clamp(44px, 5.4vw, 76px)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
              }}
            >
              {lead}
              <span className="relative inline-block whitespace-nowrap font-serif text-pink" style={{ lineHeight: "inherit" }}>
                {accent}
                <svg
                  aria-hidden
                  viewBox="0 0 400 24"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[0.06em] left-[2%] h-[0.18em] w-[96%] overflow-visible text-[#60a5f5]"
                >
                  <path
                    d="M3 15 C 60 7, 120 19, 190 12 S 320 6, 397 13"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    pathLength={1}
                    className="draw-on"
                  />
                </svg>
              </span>
            </h1>
            <p
              className="mt-6 max-w-[48ch] text-[19px] leading-relaxed text-white/80"
              dangerouslySetInnerHTML={{ __html: intro.html() ?? "" }}
            />

            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {cards.map((c, i) => {
                const Icon = ICONS[i] ?? Mail;
                return (
                  <li
                    key={c.label}
                    className="flex items-start gap-4 rounded-[22px] border border-white/15 bg-stage-2 p-5 transition-colors hover:border-[var(--color-lemon)]/45"
                  >
                    <span
                      aria-hidden
                      className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-lemon)] text-ink"
                    >
                      <Icon className="size-5" strokeWidth={2.2} />
                    </span>
                    <span className="min-w-0">
                      <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-[var(--color-lemon)]">
                        {c.label}
                      </p>
                      <p
                        className="mt-0.5 [overflow-wrap:anywhere] font-[family-name:var(--font-display)] text-[18px] font-bold text-white [&_a]:inline-flex [&_a]:min-h-8 [&_a]:items-center [&_a]:underline-offset-4 hover:[&_a]:text-[var(--color-lemon)] hover:[&_a]:underline"
                        dangerouslySetInnerHTML={{ __html: c.valueHtml }}
                      />
                      {c.sub && <p className="mt-1 text-[14px] leading-snug text-on-stage-muted">{c.sub}</p>}
                    </span>
                  </li>
                );
              })}
            </ul>

            <p className="mt-7 text-[15px] text-white/70">
              Want published packages first?{" "}
              <Link href="/explainer-video-pricing/" className="uline font-bold text-[var(--color-lemon)]">
                See explainer pricing →
              </Link>
            </p>

            {/* The live form's status lines, kept as hidden states (QuotePanel renders its own success and error). */}
            <div hidden dangerouslySetInnerHTML={{ __html: status }} />
          </div>

          {/* Right: Crisp white studio quote panel */}
          <div
            id="book"
            className="relative isolate overflow-hidden rounded-[32px] bg-white p-5 text-ink shadow-[0_32px_90px_rgb(0_0_0/0.45)] sm:p-8 [&>div:last-child]:mt-4"
          >
            <QuotePanel
              calendly={site.calendly}
              proof
              preselect="Not sure"
              needs={["Explainer", "Anime", "2D animation", "Not sure"]}
              submitLabel="Get my price"
              marks="ink"
              heard={false}
              noCalendar
              guarantees={[
                "Full rights to your video",
                revisionsLine,
                "3–4 weeks, brief to final",
                "One team, no handoffs",
              ]}
            />
          </div>
        </div>
      </section>

      {/* White studio proof strip + Client logo marquee */}
      <section aria-label="Studio proof" className="bg-white text-ink">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 lg:py-20">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {[
              { value: "24h", label: "Fixed-price reply (US hours)" },
              { value: `${site.rating.value} ★`, label: site.rating.label },
              { value: "1,000+", label: "Videos delivered" },
              { value: "3–4 wks", label: "Standard explainer delivery" },
            ].map((s, i) => (
              <div
                key={s.label}
                className={`flex min-w-0 flex-col-reverse px-4 py-5 sm:px-6 lg:px-8 lg:py-2 ${
                  i % 2 === 1 ? "border-l-2 border-ink" : ""
                } ${i >= 2 ? "border-t-2 border-ink lg:border-t-0 lg:border-l-2" : ""}`}
              >
                <dt className="mt-2 text-[15px] text-muted lg:text-[17px]">{s.label}</dt>
                <dd className="whitespace-nowrap font-[family-name:var(--font-display)] text-[clamp(28px,3.6vw,52px)] font-black leading-none tracking-[-0.04em] text-ink tabular-nums">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <ClientLogos />
      </section>
    </div>
  );
}
