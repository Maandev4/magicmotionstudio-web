"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle scroll-linked parallax wrapper for character art & cutouts.
 * Uses GPU translate3d only, rAF-throttled, disabled on small viewports and prefers-reduced-motion.
 */
export function ParallaxArt({
  children,
  range = 20,
  className = "",
}: {
  children: React.ReactNode;
  range?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < 0 || rect.top > vh) return;
      const progress = (rect.top + rect.height / 2) / vh - 0.5; // -0.5 to +0.5
      const y = Math.max(-range, Math.min(range, progress * range * -2));
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      el.style.transform = "";
    };
  }, [range]);

  return (
    <div ref={ref} className={`will-change-transform motion-reduce:!transform-none ${className}`}>
      {children}
    </div>
  );
}
