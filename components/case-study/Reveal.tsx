"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scroll-triggered entrance animation (GPU transform + opacity only, 600ms, cubic-bezier(0.22, 1, 0.36, 1)).
 * Respects prefers-reduced-motion and stays visible if JS has not hydrated yet so crawlers & slow devices never see blanks.
 */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"ssr" | "hidden" | "shown">("ssr");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("shown");
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setState("shown");
      return;
    }
    setState("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("shown");
        io.disconnect();
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hidden = state === "hidden";

  return (
    <div
      ref={ref}
      className={`motion-reduce:!transform-none motion-reduce:!opacity-100 motion-reduce:!transition-none ${className}`}
      style={{
        opacity: hidden ? 0 : 1,
        transform: hidden ? `translate3d(0, ${y}px, 0)` : "translate3d(0, 0, 0)",
        transition:
          state === "ssr"
            ? undefined
            : `opacity 620ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 620ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: hidden ? "transform, opacity" : undefined,
      }}
    >
      {children}
    </div>
  );
}
