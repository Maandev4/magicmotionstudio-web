"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Stacked section card (owner 2026-12-02, 2D page): a rounded panel that slides over the one before it. From lg it is
 * sticky; a card taller than the screen sticks at (screen - height) so its whole content still scrolls into view.
 * Below lg the cards only overlap by their rounded top edge. Inner section backgrounds give way to the card colour.
 */
export function StackCard({ bg, first, children }: { bg: string; first?: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setTop(Math.min(0, window.innerHeight - el.offsetHeight));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);
  return (
    <div
      ref={ref}
      style={{ "--stack-top": `${top}px` } as React.CSSProperties}
      className={`relative overflow-hidden rounded-t-[32px] lg:sticky lg:top-[var(--stack-top)] lg:rounded-t-[48px] ${first ? "" : "-mt-8 lg:-mt-12"} ${bg} shadow-[0_-12px_40px_rgb(13_13_30/0.12)] [&_section]:!bg-transparent`}
    >
      {children}
    </div>
  );
}
