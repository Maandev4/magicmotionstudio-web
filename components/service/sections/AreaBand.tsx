import "server-only";
import * as cheerio from "cheerio";
import { MapPin } from "lucide-react";
import { liveHtml } from "@/lib/render";

/**
 * "Serving …" service-area band on city pages (owner 2026-12-03, /explainer-video-production-new-york/): live eyebrow,
 * H2 and intro, the area cards (name, tag, line) as a grid of dark glass cards, and the closing callout with its live
 * link. Words exactly as live. Returns null unless the markup has this shape, so the caller can fall back.
 */
export function parseArea(html: string) {
  const $ = cheerio.load(liveHtml(html), null, false);
  const h2 = $("h2").first();
  if (!h2.length) return null;
  const headBox = h2.parent();
  const eyebrow = h2.prevAll("div").first().text().trim();
  const intro = headBox.children("p").map((_, p) => $(p).html() ?? "").get();
  const cards = $("div")
    .filter((_, el) => {
      const k = $(el).children();
      return k.length === 3 && k.toArray().every((c) => c.tagName === "div" && !$(c).children("div").length);
    })
    .map((_, el) => {
      const [a, b, c] = $(el).children().toArray().map((x) => $(x).text().trim());
      return { name: a, tag: b, text: c };
    })
    .get();
  const call = $("div")
    .filter((_, el) => {
      const k = $(el).children();
      return k.length === 2 && k.toArray().every((c) => c.tagName === "div") && !!$(el).next("a").length;
    })
    .first();
  if (cards.length < 2) return null;
  const link = call.next("a");
  return {
    eyebrow,
    h2Html: h2.html() ?? "",
    intro,
    cards,
    callout: call.length ? { title: call.children().eq(0).text().trim(), html: call.children().eq(1).html() ?? "", link: { href: link.attr("href") ?? "/contact/", text: link.text().trim() } } : null,
  };
}

export function AreaBand({ a, label }: { a: NonNullable<ReturnType<typeof parseArea>>; label: string }) {
  return (
    <section data-block="live" data-live={label} aria-labelledby={`${label}-h`} className="relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 -z-10 size-[560px] rounded-full bg-[var(--color-lemon)] opacity-[0.08] blur-[130px]" />
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 lg:py-20">
        {a.eyebrow && <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]">{a.eyebrow}</p>}
        <h2 id={`${label}-h`} className="mt-2 max-w-[22ch] text-white [&_span]:font-serif [&_span]:!font-normal [&_span]:text-[var(--color-lemon)]" dangerouslySetInnerHTML={{ __html: a.h2Html }} />
        {a.intro.length > 0 && (
          <>
            <p className="mt-5 max-w-[66ch] text-[18px] leading-relaxed text-white/80" dangerouslySetInnerHTML={{ __html: a.intro[0].replace(/^([\s\S]*?[.!?])\s+[\s\S]*$/, "$1") }} />
            {/^[\s\S]*?[.!?]\s+\S/.test(a.intro[0]) || a.intro.length > 1 ? (
              <details className="group/rm mt-1 max-w-[66ch]">
                <summary className="inline-flex min-h-11 cursor-pointer list-none items-center font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)] underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                  <span className="group-open/rm:hidden">Read more</span>
                  <span className="hidden group-open/rm:inline">Show less</span>
                </summary>
                {[a.intro[0].replace(/^[\s\S]*?[.!?]\s+/, ""), ...a.intro.slice(1)].filter((x) => x && x !== a.intro[0]).map((x, i) => (
                  <p key={i} className="mt-2 text-[18px] leading-relaxed text-white/80" dangerouslySetInnerHTML={{ __html: x }} />
                ))}
              </details>
            ) : null}
          </>
        )}
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {a.cards.map((c) => (
            <li key={c.name} className="flex flex-col rounded-[24px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl">
              <span className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2.5">
                  <span aria-hidden className="flex size-9 items-center justify-center rounded-[12px] bg-[var(--color-lemon)] text-ink">
                    <MapPin className="size-[18px]" strokeWidth={2} />
                  </span>
                  <strong className="font-[family-name:var(--font-display)] text-[19px] font-bold text-white">{c.name}</strong>
                </span>
                <span className="rounded-full border border-white/25 px-3 py-1 text-[13px] font-semibold text-white/80">{c.tag}</span>
              </span>
              <span className="mt-4 block text-[16px] leading-relaxed text-white/75">{c.text}</span>
            </li>
          ))}
          {a.callout && (
            <li className="flex flex-col rounded-[24px] bg-[var(--color-lemon)] p-6 text-ink">
              <strong className="font-[family-name:var(--font-display)] text-[19px] font-bold">{a.callout.title}</strong>
              <span className="mt-3 block text-[16px] leading-relaxed [&_strong]:font-bold" dangerouslySetInnerHTML={{ __html: a.callout.html }} />
              <a href={a.callout.link.href} className="mt-auto inline-flex min-h-12 items-center self-start rounded-full bg-ink px-6 pt-0 font-[family-name:var(--font-display)] text-[16px] font-bold text-white hover:bg-ink-2 [margin-top:max(1rem,auto)]">
                {a.callout.link.text} <span aria-hidden className="ml-2">→</span>
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
