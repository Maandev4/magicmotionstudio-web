import "server-only";
import { Check } from "lucide-react";
import type { ComparePanel } from "@/lib/liveSections";
import { BTN_LEMON } from "@/components/service/sections/ui";
import { ClampText } from "@/components/service/sections/Mobile";

/**
 * Two options side by side, each with what it includes and its own call to action (the CSP and Toon Boom pipelines).
 * Generic: any live block that names two choices and lists what each one covers. Same card language as the pricing
 * cards, so the two read as a choice rather than as two paragraphs.
 */
export function CompareCards({ panels, dark, className = "mt-10" }: { panels: ComparePanel[]; dark?: boolean; className?: string }) {
  if (!panels.length) return null;
  return (
    <div className={`${className} grid gap-6 lg:grid-cols-2`}>
      {panels.map((p) => (
        <section key={p.title} className={`flex flex-col rounded-[24px] border-2 p-6 lg:p-7 ${dark ? "border-white/20 bg-white/[0.04]" : "border-ink bg-white"}`}>
          <p className={`font-[family-name:var(--font-display)] text-[15px] font-bold ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{p.title}</p>
          {p.subtitle && <h3 className={`mt-2 !text-[clamp(24px,2.4vw,30px)] !font-black !leading-[1.1] !tracking-[-0.03em] ${dark ? "text-white" : "text-ink"}`}>{p.subtitle}</h3>}
          {p.tagline && <p className={`mt-2 text-[16px] font-semibold ${dark ? "text-white/70" : "text-ink-2"}`}>{p.tagline}</p>}
          {/* The live paragraph runs five or six lines, which made the two cards far taller than anything else on
              the page. Three lines show; the rest is a click away, and every word is still in the HTML. */}
          <ClampText lines={3} lineHeight={26} dark={dark} className="mt-4">
            <p
              className={`prose-live text-[17px] leading-relaxed [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/80 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2 [&_a]:text-pink-ink [&_strong]:text-ink"}`}
              dangerouslySetInnerHTML={{ __html: p.bodyHtml }}
            />
          </ClampText>
          <ul className={`mt-5 flex flex-col gap-2.5 border-t-2 pt-5 ${dark ? "border-white/15" : "border-line-2"}`}>
            {p.features.map((f) => (
              <li key={f} className={`flex gap-3 text-[15px] leading-snug ${dark ? "text-white/85" : "text-ink"}`}>
                <Check aria-hidden strokeWidth={2.5} className={`mt-0.5 size-4 shrink-0 ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`} />
                {f}
              </li>
            ))}
          </ul>
          {(p.footLabel || p.footText) && (
            <p className={`mt-6 text-[15px] leading-relaxed ${dark ? "text-on-stage-muted" : "text-ink-2"}`}>
              {p.footLabel && <strong className={`font-[family-name:var(--font-display)] font-bold ${dark ? "text-white" : "text-ink"}`}>{p.footLabel}: </strong>}
              {p.footText}
            </p>
          )}
          {p.cta && (
            <p className="mt-6 lg:mt-auto lg:pt-6">
              <a href={p.cta.href} className={BTN_LEMON}>{p.cta.text}</a>
            </p>
          )}
        </section>
      ))}
    </div>
  );
}
