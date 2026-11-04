"use client";

import { useEffect, useRef, useState } from "react";
import data from "@/content/clients.json";

// Proof Band (owner brief 2026-11-04; background changed to white by owner): full-bleed white, ink #0D0D1E only, hard edge under the hero.
// Verified figures only. Statement reveals word by word once; stats count up once; logo marquee drifts ~40px/s
// (slower on phones), pauses on hover/focus. Reduced motion: no reveal, no count-up, no drift (static logo grid).
const STATS = [
  { value: "5.0", label: "Google rating" },
  { value: "1,000+", label: "videos delivered" },
  { value: "3M+", label: "views across client work" },
  { value: "210K+", label: "views on X for BitBrawl" },
];
const MIN_LOGOS = 4; // below this the marquee would look broken, so it isn't rendered (see content/clients.json)

type Client = { name: string; logo?: string; w?: number; h?: number; height?: number };

function Count({ value, run }: { value: string; run: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
    if (!run || !el || !m) return;
    const target = parseFloat(m[1].replace(/,/g, ""));
    const dec = (m[1].split(".")[1] ?? "").length;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 900);
      const v = target * (1 - Math.pow(1 - k, 3));
      el.textContent = `${v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}${m[2]}`;
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value, run]);
  return <span ref={ref}>{value}</span>;
}

function Logo({ c }: { c: Client }) {
  // Pre-sized single-tone client logo inside <picture> (next/image would route it through the optimizer).
  return (
    <picture>
      <source type="image/webp" srcSet={`${c.logo}.webp`} />
      <img
        src={`${c.logo}.png`}
        alt={c.name}
        width={c.w}
        height={c.h}
        loading="lazy"
        decoding="async"
        className="h-[var(--lh-m)] w-auto lg:h-[var(--lh)]"
        style={{ "--lh": `${c.height ?? 40}px`, "--lh-m": `${Math.round((c.height ?? 40) * 0.75)}px` } as React.CSSProperties}
      />
    </picture>
  );
}

export function ProofBand({ eyebrow }: { eyebrow: string }) {
  const box = useRef<HTMLElement>(null);
  const [run, setRun] = useState(false);
  const [reveal, setReveal] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setRun(true);
        setReveal(true);
        io.disconnect();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = ["Every", "frame", "made", "to", "earn"];
  const logos = (data.clients as Client[]).filter((c) => c.logo);
  const strip = (hidden: boolean) =>
    logos.map((c) => (
      <li key={`${c.name}-${hidden}`} aria-hidden={hidden || undefined} className={`flex shrink-0 items-center px-8 lg:px-12 ${hidden ? "motion-reduce:hidden" : ""}`}>
        <Logo c={c} />
      </li>
    ));
  // Hidden only until the reveal runs; reduced motion (and no-JS) never hides the words.
  const word = `inline-block transition-[opacity,transform] duration-700 ease-[var(--ease-out)] motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none ${reveal ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`;

  return (
    <section ref={box} aria-label="Proof" className="bg-white text-ink">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 lg:py-20">
        <p className="font-[family-name:var(--font-display)] text-[17px] font-bold">{eyebrow}</p>
        {/* Statement: DM Sans 900, one Pacifico accent (ink), word-by-word reveal once. */}
        <p className="mt-6 max-w-[1000px] font-[family-name:var(--font-display)] text-[clamp(48px,6.4vw,92px)] font-black leading-[1.02] tracking-[-0.035em]">
          {words.map((w, i) => (
            <span key={w} className={word} style={{ transitionDelay: `${i * 90}ms` }}>
              {w}&nbsp;
            </span>
          ))}
          <span className={`${word} font-serif text-ink`} style={{ transitionDelay: `${words.length * 90}ms` }}>
            attention.
          </span>
        </p>
        {/* Stats: one row of 4 split by 2px ink rules (2×2 on phones), no boxes. */}
        <dl className="mt-12 grid grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse py-6 lg:py-2 ${i % 2 ? "border-l-2 border-ink pl-5 lg:pl-8" : "pr-5 lg:pr-0"} ${i >= 2 ? "border-t-2 border-ink lg:border-t-0" : ""} ${i === 2 ? "lg:border-l-2 lg:pl-8" : ""}`}
            >
              <dt className="mt-2 text-[16px] lg:text-[17px]">{s.label}</dt>
              <dd className="font-[family-name:var(--font-display)] text-[clamp(48px,5.4vw,78px)] font-black leading-none tracking-[-0.04em] tabular-nums">
                <Count value={s.value} run={run} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {logos.length > 0 && (
        <div className="group border-y-2 border-ink py-6 lg:py-8">
          {logos.length >= MIN_LOGOS ? (
            <div className="overflow-hidden">
              <ul
                aria-label="Clients"
                className="flex w-max animate-[marquee_60s_linear_infinite] items-center group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] lg:animate-[marquee_40s_linear_infinite] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6"
              >
                {strip(false)}
                {strip(true)}
              </ul>
            </div>
          ) : (
            // Fewer than 4 real logos: a calm static row (a 2-logo marquee would look broken).
            <ul aria-label="Clients" className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-4 gap-y-6 px-4 sm:px-8">
              {strip(false)}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
