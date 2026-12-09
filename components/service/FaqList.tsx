"use client";

import { useId, useState } from "react";

type Item = { q: string; a: string };

/** One FAQ row: real <button aria-expanded>, answer always in the HTML, height animated via grid rows (no CLS above it). */
function Row({ item, id }: { item: Item; id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line">
      <h3 className="!m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-a`}
          id={`${id}-q`}
          onClick={() => setOpen((o) => !o)}
          className="group/q flex min-h-12 w-full items-center justify-between gap-6 py-6 text-left font-[family-name:var(--font-display)] text-[20px] font-bold leading-snug text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink xl:text-[22px]"
        >
          <span>{item.q}</span>
          <span
            aria-hidden
            className={`relative flex size-10 shrink-0 items-center justify-center rounded-full border border-ink transition-colors duration-200 motion-reduce:transition-none group-hover/q:bg-[var(--color-lemon)] ${open ? "bg-[var(--color-lemon)]" : ""}`}
          >
            <span className="absolute h-[2px] w-3.5 bg-ink" />
            <span className={`absolute h-3.5 w-[2px] bg-ink transition-transform duration-200 motion-reduce:transition-none ${open ? "scale-y-0" : ""}`} />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out)] motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <div className="prose-live max-w-[640px] pb-7 pr-14 font-[family-name:var(--font-roboto)] text-[18px] leading-relaxed text-muted" dangerouslySetInnerHTML={{ __html: item.a }} />
        </div>
      </div>
    </div>
  );
}

export function FaqList({ top, rest }: { top: Item[]; rest: Item[] }) {
  const id = useId();
  const [more, setMore] = useState(false);
  return (
    <div>
      <div className="border-t border-line">
        {top.map((f, i) => <Row key={f.q} item={f} id={`${id}t${i}`} />)}
      </div>
      {rest.length > 0 && (
        <>
          <div id={`${id}-more`} inert={!more} className={`grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out)] motion-reduce:transition-none ${more ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden">
              {rest.map((f, i) => <Row key={f.q} item={f} id={`${id}r${i}`} />)}
            </div>
          </div>
          <button
            type="button"
            aria-expanded={more}
            aria-controls={`${id}-more`}
            onClick={() => setMore((m) => !m)}
            className="mt-8 flex min-h-14 w-full items-center justify-center gap-2 rounded-full border border-ink font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition-colors hover:bg-[var(--color-lemon)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none"
          >
            {more ? "Show fewer questions" : `Show ${rest.length} more questions`}
          </button>
        </>
      )}
    </div>
  );
}
