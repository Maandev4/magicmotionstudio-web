import "server-only";
import type { CompareGrid } from "@/lib/liveSections";

/**
 * A two-option comparison. A real table from 640px up, where the header row carries the option names; below that a
 * card per option with its own rows, because an eight-row two-column table cannot be read on a phone.
 */
export function CompareTable({ grid, dark, className = "mt-10" }: { grid: CompareGrid; dark?: boolean; className?: string }) {
  const line = dark ? "border-white/15" : "border-line-2";
  const muted = dark ? "text-on-stage-muted" : "text-ink-2";
  return (
    <div className={className}>
      <table className={`hidden w-full border-collapse text-left sm:table`}>
        <thead>
          <tr>
            <th className={`border-b-2 pb-4 pr-6 align-bottom text-[15px] font-bold ${dark ? "border-white/25 text-white/70" : "border-ink text-ink-2"}`}>
              <span className="sr-only">Attribute</span>
            </th>
            {grid.columns.map((c) => (
              <th key={c} className={`border-b-2 pb-4 pr-6 align-bottom font-[family-name:var(--font-display)] text-[clamp(17px,1.7vw,21px)] font-black leading-tight tracking-[-0.02em] ${dark ? "border-white/25 text-white" : "border-ink text-ink"}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grid.rows.map((r) => (
            <tr key={r.label}>
              <th scope="row" className={`border-b py-5 pr-6 align-top font-[family-name:var(--font-display)] text-[15px] font-bold ${line} ${dark ? "text-white" : "text-ink"}`}>
                {r.label}
              </th>
              {r.cells.map((c, i) => (
                <td key={`${r.label}-${i}`} className={`border-b py-5 pr-6 align-top text-[16px] leading-relaxed ${line} ${muted}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {/* Phones: one card per option, each row as a label and its value. */}
      <div className="flex flex-col gap-5 sm:hidden">
        {grid.columns.map((col, i) => (
          <section key={col} className={`rounded-[24px] border-2 p-6 ${dark ? "border-white/20 bg-white/[0.04]" : "border-ink bg-white"}`}>
            <h3 className={`!text-[21px] !font-black !leading-tight !tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>{col}</h3>
            <dl className="mt-4 flex flex-col gap-4">
              {grid.rows.map((r) => (
                <div key={r.label}>
                  <dt className={`font-[family-name:var(--font-display)] text-[14px] font-bold ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{r.label}</dt>
                  <dd className={`mt-1 text-[16px] leading-relaxed ${muted}`}>{r.cells[i]}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
