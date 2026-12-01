import "server-only";
import type { Chapter } from "@/lib/liveSections";
import { WRAP } from "./ui";
import { EstimateButton } from "@/components/EstimateQuiz";

/**
 * A numbered guide chapter in the locked design (docs/DESIGN-LOCK.md): number and H3 in a sticky column on the left
 * (lg+), paragraphs and the label/text rows as 24px cards on the right. Single column at 390. Words unchanged.
 */
export function ChapterBlock({ c, label, tone }: { c: Chapter; label: string; tone: "white" | "panel" }) {
  const card = `rounded-[24px] border-2 p-6 ${tone === "panel" ? "border-line bg-white" : "border-line-2 bg-white"}`;
  return (
    <section data-block="live" data-live={label} className={tone === "panel" ? "bg-panel" : "bg-white"}>
      <div className={`${WRAP} grid gap-8 py-14 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-16 lg:py-20`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink">{c.n}</p>
          <h3 className="mt-3 !text-[clamp(28px,2.8vw,40px)] !font-semibold !leading-[1.08] !tracking-[-0.03em] text-ink">{c.h3}</h3>
        </div>
        <div className="min-w-0">
          {c.parts.map((p, i) =>
            p.kind === "button" ? (
              <p key={i} className="mt-8">
                <EstimateButton location={`service-${label}`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-lemon)] px-7 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95">{p.text}</EstimateButton>
              </p>
            ) : p.kind === "p" ? (
              <p key={i} className={`${i ? "mt-5" : ""} max-w-[68ch] text-[18px] leading-[1.65] text-ink-2 [&_a]:text-pink-ink [&_a]:underline [&_strong]:text-ink`} dangerouslySetInnerHTML={{ __html: p.html }} />
            ) : (
              <ul key={i} className={`${i ? "mt-8" : ""} grid gap-4 sm:grid-cols-2`}>
                {p.items.map((it) => (
                  <li key={it.label} className={card}>
                    <p className="font-[family-name:var(--font-display)] text-[18px] font-bold leading-snug text-ink">{it.label}</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-2 [&_strong]:text-ink" dangerouslySetInnerHTML={{ __html: it.textHtml }} />
                  </li>
                ))}
              </ul>
            ),
          )}
          {c.extraHtml.map((x, i) => (
            <p key={`x${i}`} className="mt-5 max-w-[68ch] text-[18px] leading-[1.65] text-ink-2" dangerouslySetInnerHTML={{ __html: x }} />
          ))}
        </div>
      </div>
    </section>
  );
}
