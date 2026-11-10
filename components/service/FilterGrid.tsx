"use client";

import { useState } from "react";

/** Client-side filter over server-rendered items. Hidden items stay in the HTML (crawlable). */
export function FilterGrid({ filters, items, className, afterChips }: { afterChips?: React.ReactNode; filters: { id: string; label: string }[]; items: { key: string; tag: string; wide?: boolean; node: React.ReactNode }[]; className?: string }) {
  const [active, setActive] = useState("all");
  const all = [{ id: "all", label: "All" }, ...filters];
  const shown = items.filter((i) => active === "all" || i.tag === active).length;
  return (
    <>
      <div role="group" aria-label="Filter by industry" className="mt-8 flex flex-wrap gap-2">
        {all.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
            className={`min-h-11 rounded-full border-2 px-4 text-[15px] font-semibold transition-colors ${active === f.id ? "border-[var(--color-lemon)] bg-[var(--color-lemon)] text-ink" : "border-white/25 text-white hover:border-white"}`}
          >
            {f.label}
          </button>
        ))}
      </div>
      {afterChips}
      <p className="sr-only" aria-live="polite">
        {shown} projects shown
      </p>
      <ul className={className}>
        {items.map((i) => (
          <li key={i.key} hidden={active !== "all" && i.tag !== active} className={`min-w-0 ${i.wide && active === "all" ? "md:col-span-2" : ""}`}>
            {i.node}
          </li>
        ))}
      </ul>
    </>
  );
}
