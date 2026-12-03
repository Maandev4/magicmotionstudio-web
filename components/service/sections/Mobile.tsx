"use client";

import { Children, useId, useState } from "react";

/**
 * Mobile-only "show more" (under md): items after `initial` are hidden until expanded; md+ always shows everything.
 * Every item stays in the HTML (hidden with CSS, not removed).
 */
export function MobileMore({
  children,
  initial,
  more,
  less = "Show less",
  className = "",
  itemClassName = "",
  buttonClassName = "",
}: {
  children: React.ReactNode;
  initial: number;
  more: string;
  less?: string;
  className?: string;
  itemClassName?: string;
  buttonClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const items = Children.toArray(children);
  return (
    <>
      <ul id={id} className={className}>
        {items.map((c, i) => (
          <li key={i} className={`${itemClassName} ${!open && i >= initial ? "max-md:hidden" : ""}`}>
            {c}
          </li>
        ))}
      </ul>
      {items.length > initial && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className={`mt-6 flex min-h-12 w-full items-center justify-center rounded-full border-2 font-[family-name:var(--font-display)] text-[16px] font-bold md:hidden ${buttonClassName || "border-ink text-ink"}`}
        >
          {open ? less : more}
        </button>
      )}
    </>
  );
}

/** Mobile-only disclosure: on md+ the content is always shown and the toggle is hidden. */
export function MobileDisclosure({
  label,
  children,
  className = "",
  buttonClassName = "",
}: {
  label: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  buttonClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={className} data-open={open || undefined}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={`flex min-h-12 w-full items-center justify-between gap-4 text-left font-[family-name:var(--font-display)] font-bold md:hidden ${buttonClassName}`}
      >
        <span>{label}</span>
        <span aria-hidden className="text-[20px] leading-none">{open ? "−" : "+"}</span>
      </button>
      <div id={id} className={open ? "" : "max-md:hidden"}>
        {children}
      </div>
    </div>
  );
}

/** Comparison table on mobile: only the factor + Magic Motion Studio value until "Compare" is opened. */
export function CompareToggle({ children, label = "Compare with other options" }: { children: React.ReactNode; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="svc-compare-wrap" data-open={open || undefined}>
      {children}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="mt-4 flex min-h-12 w-full items-center justify-center rounded-full border-2 border-ink font-[family-name:var(--font-display)] text-[16px] font-bold text-ink md:hidden"
      >
        {open ? "Hide comparison" : label}
      </button>
    </div>
  );
}

/**
 * Clamp long text to `lines` (at the given line height in px) with "Read more". The full text stays in the HTML;
 * the button only appears when the text actually overflows.
 */
export function ClampText({ children, lines = 6, lineHeight = 27.2, className = "", dark = false }: { children: React.ReactNode; lines?: number; lineHeight?: number; className?: string; dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const [over, setOver] = useState(false);
  const id = useId();
  const max = Math.round(lines * lineHeight);
  return (
    <div className={className}>
      <div
        id={id}
        ref={(el) => {
          if (el && !open) {
            const o = el.scrollHeight > max + 4;
            if (o !== over) setOver(o);
          }
        }}
        style={open ? undefined : { maxHeight: max, overflow: "hidden" }}
        className={!open && over ? "[mask-image:linear-gradient(to_bottom,black_70%,transparent)]" : ""}
      >
        {children}
      </div>
      {over && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className={`mt-2 inline-flex min-h-11 items-center font-[family-name:var(--font-display)] text-[15px] font-bold underline underline-offset-4 ${dark ? "text-[var(--color-lemon)]" : "text-ink hover:text-pink-ink"}`}
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}

/** Table rows past `rows` hidden behind "Show full comparison" (owner 2026-12-03). Rows stay in the HTML. */
export function RowsToggle({ rows, total, children }: { rows?: number; total: number; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  if (!rows || total <= rows) return <>{children}</>;
  return (
    <div data-rows={open ? undefined : rows}>
      {children}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="mt-6 inline-flex min-h-12 items-center rounded-full border-2 border-ink px-7 font-[family-name:var(--font-display)] text-[16px] font-bold text-ink transition hover:bg-[var(--color-lemon)]"
      >
        {open ? "Show fewer rows" : "Show full comparison"}
      </button>
    </div>
  );
}
