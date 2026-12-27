"use client";

import site from "@/content/site.json";
import { useEffect, useRef, useState } from "react";
import { ClientLogos } from "@/components/ClientLogos";

// Proof Band (owner brief 2026-11-04; background changed to white by owner): full-bleed white, ink #0D0D1E only, hard edge under the hero.
// Verified figures only. Statement is always visible; only stats with `count` count up, once; logo marquee drifts ~40px/s
// (slower on phones), pauses on hover/focus. Reduced motion: no count-up, no drift (static logo grid).
export type ProofStat = { value: string; label: string; count?: boolean };

const STATS: ProofStat[] = [
  { value: site.rating.value, label: site.rating.label },
  { value: "1,000+", label: "videos delivered", count: true },
  { value: "3M+", label: "views across client work", count: true },
  { value: "210K+", label: "views on X for BitBrawl" },
];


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


export function ProofBand({
  eyebrow,
  heading = { before: "Every frame made to earn", accent: "attention." },
  headingAs = "p",
  summary,
  summaryLink,
  stats = STATS,
  compact = false,
}: {
  /** Omitted on pages where the shared explainer label does not fit (3D, motion graphics). */
  eyebrow?: string;
  heading?: { before: string; accent: string; after?: string };
  headingAs?: "p" | "h2";
  summary?: string;
  /** Optional sentence with one internal link after the summary (main explainer page only, owner 2026-12-27). */
  summaryLink?: { lead: string; label: string; href: string };
  stats?: ProofStat[];
  /** Service template: smaller statement on phones (owner mobile rule 2026-11-18). Homepage keeps the full size. */
  compact?: boolean;
}) {
  const Heading = headingAs;
  const box = useRef<HTMLElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setRun(true);
        io.disconnect();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);


  return (
    <section ref={box} aria-label="Proof" className="bg-white text-ink">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 lg:py-20">
        {eyebrow && <p className="font-[family-name:var(--font-display)] text-[17px] font-bold">{eyebrow}</p>}
        {/* Statement: DM Sans 900, one Pacifico accent (ink). */}
        <Heading className={`mt-6 max-w-[1000px] font-[family-name:var(--font-display)] ${compact ? "max-sm:!text-[36px] max-sm:!leading-[1.05]" : ""} !text-[clamp(48px,6.4vw,92px)] !font-black !leading-[1.02] !tracking-[-0.035em] text-ink`}>
          {heading.before} <span className="font-serif !font-normal text-ink">{heading.accent}</span>{heading.after}
        </Heading>
        {summary && (
          <p className="mt-6 max-w-[64ch] text-[18px] leading-relaxed text-ink-2 lg:text-[20px]">
            {summary}
            {summaryLink && (
              <>
                {" "}
                {summaryLink.lead}{" "}
                <a className="underline underline-offset-4 hover:text-ink" href={summaryLink.href}>
                  {summaryLink.label}
                </a>
                .
              </>
            )}
          </p>
        )}
        {/* Stats: one row of 4 split by 2px ink rules (2×2 on phones), no boxes. */}
        <dl className="mt-12 grid grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex min-w-0 flex-col-reverse px-5 py-6 lg:px-8 lg:py-2 ${i % 2 ? "border-l-2 border-ink" : ""} ${i >= 2 ? "border-t-2 border-ink lg:border-t-0" : ""} ${i === 2 ? "lg:border-l-2" : ""}`}
            >
              <dt className="mt-2 text-[16px] lg:text-[17px]">{s.label}</dt>
              <dd className="font-[family-name:var(--font-display)] text-[clamp(38px,4.4vw,64px)] font-black leading-none tracking-[-0.04em] tabular-nums">
                {s.count ? <Count value={s.value} run={run} /> : s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <ClientLogos />
    </section>
  );
}
