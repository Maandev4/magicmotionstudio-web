"use client";

import { useEffect, useRef, useState } from "react";

// Section H2: as it enters, words brighten one by one (0.25 → 1). Before that the text is fully readable (contrast),
// so crawlers, no-JS and audits always see final ink. Text is plain HTML; reduced motion = static.
export function RevealHeading({ a, b, className = "" }: { a: string; b?: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const words = [...a.split(" ").map((w) => ({ w, accent: false })), ...(b ? b.split(" ").map((w) => ({ w, accent: true })) : [])];
  return (
    <h2 ref={ref} className={`text-[clamp(34px,3.8vw,56px)] font-semibold leading-[1.04] tracking-[-0.035em] ${className}`}>
      {words.map(({ w, accent }, i) => (
        <span key={i}>
          <span
            className={`inline-block ${accent ? "font-serif font-normal italic text-pink" : ""} ${on ? "motion-safe:animate-[wordin_.6s_ease-out_backwards]" : ""}`}
            style={on ? { animationDelay: `${i * 70}ms` } : undefined}
          >
            {w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </h2>
  );
}
