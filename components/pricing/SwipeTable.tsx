"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Wide table in a sideways scroll box (owner 2026-12-15). Under 768px, while the table is wider than the screen: a fade
 * on the right edge until the last column is reached, and "Swipe to see more →" under the table.
 */
export function SwipeTable({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(true);
  const [end, setEnd] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      setWide(el.scrollWidth > el.clientWidth + 1);
      setEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    const ro = new ResizeObserver(read);
    ro.observe(el);
    el.addEventListener("scroll", read, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", read);
    };
  }, []);
  return (
    <div>
      <div className={`relative overflow-hidden rounded-[20px] border-2 border-line ${className}`}>
        {/* relative: sr-only labels in the cells stay inside the scroll box at 390px. */}
        <div ref={ref} className="relative overflow-x-auto">
          {children}
        </div>
        {wide && (
          <span
            aria-hidden
            data-swipe-fade
            className={`pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-white to-transparent transition-opacity md:hidden ${end ? "opacity-0" : ""}`}
          />
        )}
      </div>
      {wide && (
        <p aria-hidden data-swipe-hint className="mt-2.5 text-right text-[14px] font-semibold text-muted md:hidden">
          Swipe to see more →
        </p>
      )}
    </div>
  );
}
