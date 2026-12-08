import { EstimateButton } from "@/components/EstimateQuiz";
import type { Block } from "@/lib/liveSections";
import { MobileDisclosure } from "./Mobile";
import { Extras } from "./ContentSection";
import { WRAP, EYEBROW, H2_LIVE as H2 } from "./ui";

/**
 * Closing for live-content pages: the live CTA section and the form as one ending (owner 2026-11-18).
 * Left: eyebrow, H2, intro, tick list, one lemon "Get a price in 24h" + live heading links.
 * Right: live card(s) (the block's stand-alone links live inside the first card: no orphan links) and the week
 * timeline (behind a disclosure on mobile). Below: the form. Decorative live images sit in a faint layer.
 */
export function ClosingSection({ b, form, decor, extras = true, intro = true }: { b: Block; form: React.ReactNode; decor: string[]; /** The live intro paragraph under the H2; off with the old proof block (DESIGN-LOCK site-wide rule, 2026-12-01). */ intro?: boolean; /** The live lines above the form. Owner 2026-11-25: off where they only repeat the form. */ extras?: boolean }) {
  const h = intro ? b.head! : { ...b.head!, introHtml: [] };
  // Live trust lines written as an icon and a few words ("<svg/>3 to 4 week delivery") read as chips, not paragraphs.
  const isChip = (x: string) => /^\s*<svg[\s\S]*?<\/svg>\s*[^<]{1,60}$/.test(x);
  const chips = extras ? b.extraHtml.filter(isChip).map((x) => x.replace(/<svg[\s\S]*?<\/svg>/, "").trim()) : [];
  const extraHtml = extras ? b.extraHtml.filter((x) => !isChip(x)) : [];
  const ticks = extras ? b.ticks : [];
  // Slim closing: only a heading and intro (other closing content removed as repetition): centred, then the form.
  const slim = !extras || (!chips.length && !ticks.length && !b.badges.length && !b.cards.length && !b.timeline && !h.links.length && !b.links.length);
  if (slim)
    return (
      <section id="book" data-block="live" data-live="closing" aria-labelledby="closing-h" className="stage relative isolate overflow-hidden">
        <span id="contact" className="sr-only" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [&_img]:absolute [&_img]:h-auto [&_img]:w-[420px] [&_img:first-child]:-left-28 [&_img:first-child]:-top-10 [&_img:last-child]:-bottom-24 [&_img:last-child]:-right-28"
          dangerouslySetInnerHTML={{ __html: decor.join("") }}
        />
        <div className={`${WRAP} py-16 lg:py-24`}>
          <div className="mx-auto max-w-[760px] text-center">
            {h.eyebrow && <p className={`${EYEBROW} text-[var(--color-lemon)]`}>{h.eyebrow}</p>}
            <h2 id="closing-h" className={`${H2} mx-auto mt-2 text-white [&_span]:text-[var(--color-lemon)]`} dangerouslySetInnerHTML={{ __html: h.h2Html }} />
            {h.introHtml.map((p, i) => (
              <p key={i} className="prose-live mx-auto mt-4 max-w-[60ch] text-[18px] leading-relaxed text-white/80 [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: p }} />
            ))}
            <Extras items={extraHtml} dark className="mx-auto mt-5 text-left" />
          </div>
          <div className="mt-12 rounded-[32px] bg-white p-5 text-ink sm:p-10">{form}</div>
        </div>
      </section>
    );
  return (
    <section id="book" data-block="live" data-live="closing" aria-labelledby="closing-h" className="stage relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [&_img]:absolute [&_img]:h-auto [&_img]:w-[420px] [&_img:first-child]:-left-28 [&_img:first-child]:-top-10 [&_img:last-child]:-bottom-24 [&_img:last-child]:-right-28"
        dangerouslySetInnerHTML={{ __html: decor.join("") }}
      />
      <div className={`${WRAP} py-16 lg:py-24`}>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col">
            {h.eyebrow && <p className={`${EYEBROW} text-[var(--color-lemon)]`}>{h.eyebrow}</p>}
            <h2 id="closing-h" className={`${H2} mt-2 text-white [&_span]:text-[var(--color-lemon)]`} dangerouslySetInnerHTML={{ __html: h.h2Html }} />
            {h.introHtml.map((p, i) => (
              <p key={i} className="prose-live mt-4 max-w-[56ch] text-[18px] leading-relaxed text-white/80 [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: p }} />
            ))}
            <Extras items={extraHtml} dark className="mt-5" />
            {ticks.length > 0 && (
              <ul className="mt-7 flex flex-col gap-3">
                {ticks.map((t) => (
                  <li key={t} className="flex gap-3 text-[16px] leading-snug text-white/85 [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-white">
                    <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] text-[11px] text-ink">✓</span>
                    <span dangerouslySetInnerHTML={{ __html: t }} />
                  </li>
                ))}
              </ul>
            )}
            {[...chips, ...b.badges].length > 0 && (
              <ul className="mt-7 flex flex-wrap gap-2">
                {[...chips, ...b.badges].map((x) => (
                  <li key={x} className="rounded-full bg-white/10 px-4 py-2 font-[family-name:var(--font-display)] text-[14px] font-bold text-white">{x}</li>
                ))}
              </ul>
            )}
            <div className="mt-9 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center">
              <span data-block="added">
                <EstimateButton location="service-closing" className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-[var(--color-lemon)] px-8 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 min-[480px]:w-auto">
                  Get a price in 24h
                </EstimateButton>
              </span>
              {h.links.map((l, i) => (
                <a key={`${l.href}${l.text}${i}`} href={l.href} className="inline-flex min-h-12 items-center px-2 text-[17px] font-semibold text-white underline underline-offset-4 hover:text-[var(--color-lemon)]">
                  {l.text}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-5">
            {b.cards.map((c, ci) => (
              <div key={c.h3} className="rounded-[24px] bg-stage-2 p-7">
                {c.label && <p className={`${EYEBROW} text-[13px] text-[var(--color-lemon)]`}>{c.label}</p>}
                <h3 className="mt-2 !text-[24px] !font-black !leading-snug text-white">{c.h3}</h3>
                {c.bodyHtml.map((p, i) => (
                  <p key={i} className="prose-live mt-3 text-[16px] leading-relaxed text-white/75 [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: p }} />
                ))}
                {ci === 0 &&
                  b.links.map((l, i) => (
                    <a key={`${l.href}${l.text}${i}`} href={l.href} className="mt-4 inline-flex min-h-11 items-center font-[family-name:var(--font-display)] font-bold text-[var(--color-lemon)] underline underline-offset-4">
                      {l.text} <span aria-hidden className="ml-1.5">→</span>
                    </a>
                  ))}
              </div>
            ))}
            {b.timeline && (
              <MobileDisclosure
                label={b.timeline.title ?? "Timeline"}
                className="rounded-[24px] border border-white/15 px-7 py-3 md:py-7"
                buttonClassName="text-[var(--color-lemon)]"
              >
                {b.timeline.title && <p className={`${EYEBROW} text-[var(--color-lemon)] max-md:hidden`}>{b.timeline.title}</p>}
                <ol className="mt-2 flex flex-col gap-3 pb-4 md:mt-4 md:pb-0">
                  {b.timeline.items.map((x) => (
                    <li key={x.when + x.text} className="grid grid-cols-[72px_1fr] gap-3 text-[15px] leading-snug">
                      <span className="font-[family-name:var(--font-display)] font-bold text-[var(--color-lemon)]">{x.when}</span>
                      <span className="text-white/80">{x.text}</span>
                    </li>
                  ))}
                </ol>
              </MobileDisclosure>
            )}
          </div>
        </div>
        <div className="mt-14 rounded-[32px] bg-white p-5 text-ink sm:p-10">{form}</div>
      </div>
    </section>
  );
}
