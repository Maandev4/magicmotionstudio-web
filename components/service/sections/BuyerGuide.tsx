import "server-only";
import type { BuyerGuide } from "@/lib/liveSections";
import { Prose } from "@/components/service/sections/GuideSection";

/**
 * The city pages' buyer's guide. Live, it was a row of tab buttons over one panel per question; here every question
 * is shown as a card under its own tab label, with the live "Red flag" / "Where we stand" notes as two panels.
 * Words unchanged (rollout batch B, owner 2026-12-01).
 */
export function BuyerGuideBlock({ g, dark }: { g: BuyerGuide; dark?: boolean }) {
  const card = `rounded-[24px] border-2 p-6 lg:p-8 ${dark ? "border-white/20 bg-white/[0.04]" : "border-line-2 bg-white"}`;
  const strong = dark ? "text-white" : "text-ink";
  const soft = dark ? "text-white/75" : "text-ink-2";
  return (
    <>
      {g.pre.map((q, i) =>
        q.kind === "p" ? (
          <Prose key={i} items={[q.html]} dark={dark} className="mt-8" />
        ) : q.kind === "list" ? (
          <ul key={i} className="mt-6 flex max-w-[68ch] flex-col gap-3">
            {q.items.map((x, j) => (
              <li key={j} className={`flex gap-3 text-[17px] leading-relaxed ${soft} ${dark ? "[&_strong]:text-white" : "[&_strong]:text-ink"}`}>
                <span aria-hidden className="mt-[9px] size-2 shrink-0 rounded-full bg-[var(--color-lemon)]" />
                <span dangerouslySetInnerHTML={{ __html: x }} />
              </li>
            ))}
          </ul>
        ) : (
          <ul key={i} className="mt-10 grid gap-5 md:grid-cols-3">
            {q.cards.map((c) => (
              <li key={c.h3} className={card}>
                <h3 className={`!text-[clamp(19px,1.8vw,22px)] !font-black !leading-[1.2] ${strong}`}>{c.h3}</h3>
                <p className={`mt-3 text-[16px] leading-relaxed ${soft}`} dangerouslySetInnerHTML={{ __html: c.bodyHtml }} />
              </li>
            ))}
          </ul>
        ),
      )}
      <ol className="mt-12 grid gap-5 lg:grid-cols-2">
        {g.items.map((x) => (
          <li key={x.n} className={`${card} flex flex-col`}>
            <p className="flex items-center gap-3">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-[var(--color-lemon)] font-[family-name:var(--font-display)] text-[15px] font-black text-ink">{x.n}</span>
              <span className={`font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.1em] ${dark ? "text-white/60" : "text-ink-2"}`}>{x.tab}</span>
            </p>
            <h3 className={`mt-5 !text-[clamp(20px,2vw,24px)] !font-black !leading-[1.2] !tracking-[-0.015em] ${strong}`}>{x.h3}</h3>
            {x.bodyHtml.map((b, j) => (
              <p key={j} className={`mt-3 text-[16px] leading-relaxed ${soft}`} dangerouslySetInnerHTML={{ __html: b }} />
            ))}
            {x.notes.length > 0 && (
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-auto lg:pt-6">
                {x.notes.map((o, j) => (
                  <div key={j} className={`rounded-[16px] p-4 ${j === 0 ? (dark ? "bg-white/[0.06]" : "bg-panel") : "bg-[var(--color-lemon)]/30"}`}>
                    <p className={`font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.1em] ${j === 0 ? (dark ? "text-white/60" : "text-pink-ink") : strong}`}>{o.label}</p>
                    <p className={`mt-1.5 text-[15px] leading-relaxed ${j === 0 ? soft : strong}`} dangerouslySetInnerHTML={{ __html: o.bodyHtml }} />
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </>
  );
}
