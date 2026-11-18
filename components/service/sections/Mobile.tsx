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
