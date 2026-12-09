import "server-only";
import { Check, Clock } from "lucide-react";
import type { PackageCard } from "@/lib/liveSections";
import { EmojiIcon } from "@/components/service/sections/icons";
import { BTN_LEMON } from "@/components/service/sections/ui";
import { ClampText } from "@/components/service/sections/Mobile";

/** A delivery line in a list of inclusions ("7 to 10 day delivery", "4 to 6 week timeline") is the card's timing. */
const TIMING = /\b(delivery|turnaround|timeline)\b/i;

/**
 * Service packages in the pricing-card language of the explainer page, for services that are quoted rather than
 * listed (anime, 3D, motion graphics: owner rule R7, no prices). Each card carries its own inclusions as a
 * checklist, its delivery time as a chip, and its own quote button. Generic: any live page whose services are
 * written as icon, name, sentence, inclusions and a button.
 */
export function PackageCards({ cards, dark, className = "mt-12", timingFor }: { cards: PackageCard[]; dark?: boolean; className?: string; /** Chip text for a card whose live copy has no delivery line (owner-approved, page config). */ timingFor?: Record<string, string> }) {
  if (!cards.length) return null;
  return (
    <div className={`${className} grid gap-6 lg:grid-cols-3`}>
      {cards.map((c) => {
        const live = c.items.find((x) => TIMING.test(x));
        const list = c.items.filter((x) => x !== live);
        // No delivery dates on quote-only services (owner 2026-12-02): a timing with a number reads "Timeline based on scope".
        const raw = live ?? timingFor?.[c.title];
        const timing = raw && /\d/.test(raw) ? "Timeline based on scope" : raw;
        return (
          <section key={c.title} className={`flex flex-col rounded-[28px] border-2 p-7 ${dark ? "border-white/20 bg-white/[0.04]" : "border-line-2 bg-white"}`}>
            <p className="flex items-center gap-3">
              {c.icon && (
                <span className={`flex size-11 shrink-0 items-center justify-center rounded-full ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-[rgb(255_242_89/0.45)] text-ink"}`}>
                  <EmojiIcon glyph={c.icon} className="size-5" />
                </span>
              )}
              {/* Two title lines reserved from lg up, so a one-line name ("Motion Manga PV") does not lift that card's
                  intro, chip and checklist above its neighbours (owner, 2026-11-26). */}
              <span className={`font-[family-name:var(--font-display)] text-[clamp(20px,2vw,24px)] font-black leading-tight lg:min-h-[2.5em] tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>{c.title}</span>
            </p>
            {/* Three lines, then "Read more": the live intros differ by several lines, which pushed each card's
                delivery chip and checklist to a different height (owner, 2026-11-25). Every word stays in the HTML. */}
            <ClampText lines={3} lineHeight={25} dark={dark} className="mt-4">
              <p
                className={`prose-live text-[16px] leading-relaxed [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/80 [&_a]:text-[var(--color-lemon)]" : "text-ink-2 [&_a]:text-pink-ink"}`}
                dangerouslySetInnerHTML={{ __html: c.bodyHtml }}
              />
            </ClampText>
            {timing && (
              <p className={`mt-5 inline-flex items-center gap-2 self-start rounded-full px-4 py-1.5 font-[family-name:var(--font-display)] text-[14px] font-bold ${dark ? "bg-white/10 text-white" : "bg-panel text-ink"}`}>
                <Clock aria-hidden strokeWidth={2} className="size-4" />
                {timing}
              </p>
            )}
            <ul className={`mt-5 flex flex-col gap-2.5 border-t-2 pt-5 lg:mt-auto ${dark ? "border-white/15" : "border-line-2"}`}>
              {list.map((x) => (
                <li key={x} className={`flex gap-3 text-[15px] leading-snug ${dark ? "text-white/85" : "text-ink"}`}>
                  <Check aria-hidden strokeWidth={2.5} className={`mt-0.5 size-4 shrink-0 ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`} />
                  {x}
                </li>
              ))}
            </ul>
            {c.cta && (
              <p className="mt-7 lg:mt-auto lg:pt-7">
                <a href={c.cta.href} className={`${BTN_LEMON} w-full`}>{c.cta.text}</a>
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}
