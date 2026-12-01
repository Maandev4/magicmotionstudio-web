import "server-only";
import { Check, X } from "lucide-react";
import type { CompareGrid } from "@/lib/liveSections";

/** A cell that is really a yes or a no reads as one, in the same tick and cross the compare section uses. */
const YES = /^(yes|included|✓|✔)\b/i;
const NO = /^(no|none|not included|✕|✗|×)\b/i;

function Cell({ text, dark }: { text: string; dark?: boolean }) {
  const yes = YES.test(text);
  const no = NO.test(text);
  if (!yes && !no) return <>{text}</>;
  // A live tick or cross glyph leading the text is now the icon; it stays for screen readers.
  const glyph = text.match(/^([✓✔✗✕×])\s*/);
  const shown = glyph ? text.slice(glyph[0].length) : text;
  return (
    <span className="flex gap-2.5">
      <span
        aria-hidden
        className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${
          yes ? (dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-[var(--color-lemon)]") : dark ? "border-[1.5px] border-white/30 text-white/50" : "border-[1.5px] border-line-3 text-faint"
        }`}
      >
        {yes ? <Check strokeWidth={3} className="size-3.5" /> : <X strokeWidth={3} className="size-3.5" />}
      </span>
      <span className={yes ? (dark ? "font-semibold text-white" : "font-semibold text-ink") : ""}>
        {glyph && <span className="sr-only">{glyph[1]} </span>}
        {shown}
      </span>
    </span>
  );
}

/**
 * A two-option comparison in the same language as "What changes when you work with us" on the explainer page:
 * a tinted chip per column, ticks and crosses where a value is a yes or a no, tight rows. A real table from 640px
 * up; below that a card per option, because an eight-row two-column table cannot be read on a phone.
 */
export function CompareTable({ grid, dark, className = "mt-10", corner, highlight = 1 }: { grid: CompareGrid; /** The column to tint lemon: the option we offer. */ highlight?: number; dark?: boolean; className?: string; /** The live table's own first header ("Technique / Quality"), shown instead of a hidden label. */ corner?: string }) {
  const line = dark ? "border-white/15" : "border-line";
  const muted = dark ? "text-on-stage-muted" : "text-muted";
  const chip = (i: number) =>
    i === highlight
      ? `inline-flex items-center gap-2 rounded-full px-4 py-2 font-[family-name:var(--font-display)] text-[15px] font-bold ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-[var(--color-lemon)] text-ink"}`
      : `inline-flex items-center gap-2 rounded-full px-4 py-2 font-[family-name:var(--font-display)] text-[15px] font-bold ${dark ? "bg-white/10 text-white" : "bg-panel text-ink"}`;
  return (
    <div className={className}>
      <table className="hidden w-full border-collapse text-left sm:table">
        <thead>
          <tr>
            <th className={`w-[20%] border-b-2 pb-5 pr-6 ${dark ? "border-white/25" : "border-ink"}`}>
              {corner ? <span className={`font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.08em] ${dark ? "text-white/60" : "text-ink-2"}`}>{corner}</span> : <span className="sr-only">Attribute</span>}
            </th>
            {grid.columns.map((c, i) => (
              <th key={c} className={`border-b-2 pb-5 pr-6 align-bottom ${dark ? "border-white/25" : "border-ink"}`}>
                <span className={chip(i)}>{c}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grid.rows.map((r) => (
            <tr key={r.label}>
              <th scope="row" className={`border-b py-4 pr-6 align-top font-[family-name:var(--font-display)] text-[15px] font-bold ${line} ${dark ? "text-white" : "text-ink"}`}>
                {r.label}
              </th>
              {r.cells.map((c, i) => (
                <td key={`${r.label}-${i}`} className={`border-b py-4 pr-6 align-top text-[16px] leading-snug ${line} ${i === highlight ? (dark ? "text-white/90" : "text-ink") : muted}`}>
                  <Cell text={c} dark={dark} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex flex-col gap-5 sm:hidden">
        {grid.columns.map((col, i) => (
          <section key={col} className={`rounded-[24px] border-2 p-6 ${dark ? "border-white/20 bg-white/[0.04]" : "border-ink bg-white"}`}>
            <p className={chip(i)}>{col}</p>
            <dl className={`mt-5 flex flex-col divide-y ${dark ? "divide-white/15" : "divide-line"}`}>
              {grid.rows.map((r) => (
                <div key={r.label} className="py-3 first:pt-0 last:pb-0">
                  <dt className={`font-[family-name:var(--font-display)] text-[14px] font-bold ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{r.label}</dt>
                  <dd className={`mt-1 text-[16px] leading-snug ${i === highlight ? (dark ? "text-white" : "text-ink") : muted}`}>
                    <Cell text={r.cells[i]} dark={dark} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
