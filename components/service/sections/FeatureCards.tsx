import "server-only";
import type { IconCard, PersonQuote } from "@/lib/liveSections";
import { EmojiIcon } from "@/components/service/sections/icons";
import { Scroller } from "@/components/service/Scroller";

/**
 * Icon cards: an icon, a title, a paragraph and optional chips. The generic home for every live "cards with an
 * emoji" block (creator types, reasons to choose a studio, the /about-us/ principles), in the same card language as
 * the process cards and the pricing cards: 2px hairline border, 24px radius, display type for the title.
 */
export function FeatureCards({ items, dark, cols = 3, carousel, className = "mt-10" }: { items: IconCard[]; dark?: boolean; cols?: 2 | 3; /** Six or more cards read as a wall: the same snap carousel the process uses, with the next card peeking. */ carousel?: boolean; className?: string }) {
  if (!items.length) return null;
  const cards = items.map((c) => (
    <Card key={c.title} c={c} dark={dark} compact={carousel} />
  ));
  if (carousel)
    return (
      <div className={className}>
        <Scroller label="Cards">{cards}</Scroller>
      </div>
    );
  return <ul className={`${className} grid gap-5 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""}`}>{cards}</ul>;
}

function Card({ c, dark, compact }: { c: IconCard; dark?: boolean; compact?: boolean }) {
  return (
    <li className={`flex flex-col rounded-[24px] border-2 p-6 ${compact ? "w-[78vw] max-w-[330px] shrink-0 snap-start" : ""} ${dark ? "border-white/20 bg-white/[0.04]" : "border-line-2 bg-white"}`}>
      {c.icon && (
        <span className={`flex size-11 items-center justify-center rounded-full ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-[rgb(255_242_89/0.45)] text-ink"}`}>
          <EmojiIcon glyph={c.icon} className="size-5" />
        </span>
      )}
      <h3 className={`${compact ? "mt-4 !text-[18px]" : "mt-5 !text-[20px]"} !font-bold !leading-[1.25] ${dark ? "text-white" : "text-ink"}`}>{c.title}</h3>
      <p
        className={`prose-live mt-3 ${compact ? "text-[16px]" : "text-[17px]"} leading-relaxed [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/80 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2 [&_a]:text-pink-ink [&_strong]:text-ink"}`}
        dangerouslySetInnerHTML={{ __html: c.bodyHtml }}
      />
      {c.tagsLabel && <p className={`mt-5 text-[13px] font-bold uppercase tracking-[0.08em] ${dark ? "text-white/60" : "text-ink-2"}`}>{c.tagsLabel}</p>}
      {c.tags.length > 0 && (
        <ul className={`${c.tagsLabel ? "mt-2" : "mt-5"} flex flex-wrap gap-2`}>
          {c.tags.map((t) => (
            <li key={t} className={`rounded-full px-3 py-1 text-[13px] font-medium ${dark ? "bg-white/10 text-white/85" : "bg-panel text-ink-2"}`}>
              {t}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/** A person's quote: the founder block under a group of cards, and any live "name, role, quote" card. */
export function QuoteCard({ q, dark, className = "mt-10" }: { q: PersonQuote; dark?: boolean; className?: string }) {
  return (
    <figure className={`${className} relative isolate flex flex-col gap-5 overflow-hidden rounded-[24px] p-7 sm:flex-row sm:items-start sm:gap-7 sm:p-9 ${dark ? "border-2 border-white/20 bg-white/[0.04]" : "border border-white/80 bg-white/50 shadow-[0_12px_40px_rgb(13_13_30/0.10)] backdrop-blur-xl"}`}>
      {/* Light quote card: frosted glass over soft lemon/pink glows (owner 2026-12-02). */}
      {!dark && (
        <>
          <span aria-hidden className="pointer-events-none absolute -left-16 -top-20 -z-10 size-[300px] rounded-full bg-[var(--color-lemon)] opacity-50 blur-[90px]" />
          <span aria-hidden className="pointer-events-none absolute -bottom-24 right-0 -z-10 size-[300px] rounded-full bg-pink opacity-[0.22] blur-[90px]" />
        </>
      )}
      {q.initials && (
        <span aria-hidden className={`flex size-14 shrink-0 items-center justify-center rounded-full font-[family-name:var(--font-display)] text-[18px] font-black ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-white"}`}>
          {q.initials}
        </span>
      )}
      <div className="min-w-0">
        <blockquote
          className={`prose-live font-[family-name:var(--font-display)] text-[clamp(19px,1.9vw,23px)] font-medium leading-[1.45] [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white [&_a]:text-[var(--color-lemon)]" : "text-ink [&_a]:text-pink-ink"}`}
          dangerouslySetInnerHTML={{ __html: q.quoteHtml }}
        />
        <figcaption className={`mt-4 text-[15px] ${dark ? "text-on-stage-muted" : "text-ink-2"}`}>
          <strong className={`font-semibold ${dark ? "text-white" : "text-ink"}`}>{q.name}</strong>
          {q.role && <span className="block">{q.role}</span>}
        </figcaption>
      </div>
    </figure>
  );
}
