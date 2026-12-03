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
  // SF shape: name, tag, paragraph, then a note box [label, value] ("Anchor companies").
  const sfCard = (el: import("domhandler").Element) => {
    const k = $(el).children();
    return k.length === 4 && k.eq(0).is("div") && k.eq(1).is("div") && k.eq(2).is("p") && k.eq(3).children("div").length === 2;
  };
  const cards = $("div")
    .filter((_, el) => {
      const k = $(el).children();
      return sfCard(el) || ((k.length === 3 || k.length === 4) && k.toArray().every((c) => c.tagName === "div" && !$(c).children("div").length));
    })
    .map((_, el) => {
      if (sfCard(el)) {
        const k = $(el).children();
        return { name: k.eq(0).text().trim(), tag: k.eq(1).text().trim(), sub: "", text: k.eq(2).text().trim(), note: { label: k.eq(3).children().eq(0).text().trim(), text: k.eq(3).children().eq(1).text().trim() } };
      }
      const t = $(el).children().toArray().map((x) => $(x).text().trim());
      // 3 parts: name, tag, line (NY). 4 parts: tag, name, streets, line (Chicago, LA).
      return t.length === 4 ? { tag: t[0], name: t[1], sub: t[2], text: t[3], note: null } : { name: t[0], tag: t[1], sub: "", text: t[2], note: null };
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
              {c.sub && <span className="mt-3 block text-[14px] font-semibold text-white/60">{c.sub}</span>}
              <span className={`${c.sub ? "mt-2" : "mt-4"} block text-[16px] leading-relaxed text-white/75`}>{c.text}</span>
              {c.note && (
                <span className="mt-auto block pt-4">
                  <span className="block rounded-[14px] bg-white/[0.06] p-3.5">
                    <span className="block font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--color-lemon)]">{c.note.label}</span>
                    <span className="mt-1 block text-[14px] leading-snug text-white/85">{c.note.text}</span>
                  </span>
                </span>
              )}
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

/** Hero markup without its stat row (3+ value/label tiles) and its "What you get" card (owner 2026-12-03, city pages). */
export function cleanHeroHtml(html: string) {
  const $ = cheerio.load(html, null, false);
  const isStat = (el: cheerio.Cheerio<import("domhandler").Element>) => {
    const k = el.children();
    // value + label as two divs (NY) or two spans (Austin, healthcare, fintech)
    const pair = (k.eq(0).is("div") && k.eq(1).is("div")) || (k.eq(0).is("span") && k.eq(1).is("span"));
    return k.length === 2 && pair && k.eq(0).text().trim().length <= 14 && !k.eq(0).find("div").length && !el.find("a, h1, h2, p").length;
  };
  $("div").each((_, el) => {
    const kids = $(el).children("div");
    if (kids.length >= 3 && kids.length === $(el).children().length && kids.toArray().every((c) => isStat($(c)))) $(el).remove();
  });
  $("div").filter((_, el) => $(el).children().length === 0 && $(el).text().trim() === "What you get").each((_, el) => {
    $(el).parent().parent().remove();
  });
  return $.html();
}
