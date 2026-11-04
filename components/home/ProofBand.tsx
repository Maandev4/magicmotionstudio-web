"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import data from "@/content/clients.json";

// v5 Proof Band: paper band directly under the stage hero (clean hard edge). Verified figures only (see content/claims-sources.md).
const STATS = [
  { value: "5.0", label: "Google rating" },
  { value: "1,000+", label: "videos delivered" },
  { value: "3M+", label: "views across client videos" },
  { value: "210K+", label: "views on X for BitBrawl" },
];

/** Counts the leading number up once when the band enters view; formatting (commas, suffix, decimals) is kept. */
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

export function ProofBand({ eyebrow }: { eyebrow: string }) {
  const box = useRef<HTMLElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setRun(true), io.disconnect()), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={box} aria-label="Proof" className="border-b border-line">
      <div className="mx-auto max-w-[1200px] px-4 py-20 sm:px-8 lg:py-28">
        <p className="text-sm text-muted">{eyebrow}</p>
        <div className="mt-6 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-end lg:gap-16">
          <p className="text-[clamp(40px,5vw,72px)] font-semibold leading-[1.02] tracking-[-0.04em]">
            Every frame made to <span className="font-serif font-normal italic text-pink">earn attention.</span>
          </p>
          <dl className="grid grid-cols-2 border-l border-t border-line">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse border-b border-r border-line p-5 sm:p-7">
                <dt className="mt-3 text-sm text-muted">{s.label}</dt>
                <dd className="text-[clamp(36px,4vw,56px)] font-semibold leading-none tracking-[-0.04em] tabular-nums">
                  <Count value={s.value} run={run} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
        {/* Client row: names in small caps until logo rights exist; a "logo" field in content/clients.json swaps them in. */}
        {/* Mobile/tablet: compact border-lineline cells; desktop: one quiet single row divided by border-linelines. */}
        <ul aria-label="Clients" className="mt-16 grid grid-cols-2 border-l border-t border-line sm:grid-cols-4 lg:flex lg:flex-nowrap lg:justify-between lg:border-0 lg:border-y lg:py-5">
          {data.clients.map((c: { name: string; logo?: string }) => (
            <li key={c.name} className="flex min-h-14 items-center justify-center border-b border-r border-line px-3 text-center lg:min-h-0 lg:border-0 lg:px-0">
              {c.logo ? (
                <Image src={c.logo} alt={c.name} width={140} height={40} className="h-8 w-auto opacity-85" />
              ) : (
                <span className="smallcaps whitespace-nowrap text-[17px] font-medium text-ink/80 lg:text-[18px]">{c.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
