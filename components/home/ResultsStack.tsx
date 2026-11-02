"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export type StackItem = {
  path: string;
  title: string;
  tag: string;
  headline: string;
  story: string;
  poster: string;
  preview: string;
  metrics: { value: string; label: string }[];
  quote?: { text: string; who: string; source: string };
  facts?: string[];
};

const TINTS = ["bg-pink-tint", "bg-yellow-tint", "bg-panel-2"];
const NAV = 96; // sticky offset below the floating nav

// "Work that did a job": stacked sticky cards (desktop). Each card sticks below the nav; the next slides over it and the
// ones underneath scale to ~0.95 and dim. Only the active card's loop plays. Mobile + reduced motion: plain list.
export function ResultsStack({ items }: { items: StackItem[] }) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const stacked = useSyncExternalStore(subscribeMq, stackedNow, () => false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      let current = 0;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const next = refs.current[i + 1];
        const top = el.getBoundingClientRect().top;
        if (top <= NAV + 24 + i * 14) current = i;
        // How far the next card has slid over this one (0 → 1).
        const p = stacked && next ? Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - NAV) / el.offsetHeight)) : 0;
        el.style.setProperty("--p", p.toFixed(3));
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [stacked]);

  // Play only the active card's preview (and only when motion is allowed and the stack is on screen).
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && !reduce) {
        if (!v.src) v.src = v.dataset.src!;
        v.play().catch(() => {});
      } else v.pause();
    });
  }, [active]);

  return (
    <ol className="flex flex-col gap-6 lg:gap-10">
      {items.map((w, i) => (
        <li
          key={w.path}
          ref={(el) => {
            refs.current[i] = el;
          }}
          style={stacked ? { top: NAV + i * 14, transform: "scale(calc(1 - 0.05 * var(--p, 0)))", filter: "brightness(calc(1 - 0.12 * var(--p, 0)))" } : undefined}
          className={`origin-top rounded-[28px] border border-line bg-paper p-4 shadow-[0_20px_60px_rgb(18_18_20/0.08)] sm:p-6 ${stacked ? "sticky will-change-transform" : ""}`}
        >
          <article className="grid items-center gap-5 lg:grid-cols-[280px_minmax(0,1fr)_320px]">
            <div className="flex flex-col gap-3 py-2 lg:pl-2">
              <span className="text-[13px] text-faint">{w.tag}</span>
              <h3 className="text-[24px] font-semibold leading-snug tracking-[-0.02em]">{w.headline}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{w.story}</p>
            </div>
            <Link href={w.path} aria-label={`${w.title} case study`} className="relative block aspect-video overflow-hidden rounded-[20px] border border-line bg-ink">
              {/* eslint-disable-next-line @next/next/no-img-element -- poster under the loop; sized by the 16:9 box */}
              <img src={w.poster} alt={`${w.title}: ${w.headline}`} loading={i < 2 ? "eager" : "lazy"} decoding="async" className="absolute inset-0 size-full object-cover" />
              {w.preview && (
                <video
                  ref={(v) => {
                    vids.current[i] = v;
                  }}
                  data-src={w.preview}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden
                  className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
                />
              )}
              <span aria-hidden className="absolute left-1/2 top-1/2 flex size-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/95 text-xl shadow-[0_10px_30px_rgb(0_0_0/0.15)]">
                ▶
              </span>
            </Link>
            <div className={`flex flex-col gap-4 rounded-[20px] border border-line p-6 ${TINTS[i % 3]}`}>
              <span className="text-xl font-semibold">{w.title}</span>
              {w.quote ? (
                <figure>
                  <blockquote className="text-[16px] leading-snug">{w.quote.text}</blockquote>
                  <figcaption className="mt-2 text-[13px] text-muted">
                    {w.quote.who} · {w.quote.source}
                  </figcaption>
                </figure>
              ) : (
                <div>
                  <p className="text-sm font-semibold">▶ Watch the film</p>
                  <ul className="mt-2 flex flex-col gap-1 text-[14px] text-muted">{w.facts?.map((f) => <li key={f}>· {f}</li>)}</ul>
                </div>
              )}
              <dl className="grid grid-cols-2 gap-2.5">
                {w.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl border border-line-2 bg-paper/70 p-3 text-center">
                    <dt className="text-xl font-semibold leading-tight">{m.value}</dt>
                    <dd className="mt-0.5 text-xs leading-snug text-faint">{m.label}</dd>
                  </div>
                ))}
              </dl>
              <Link href={w.path} className="rounded-full bg-ink px-5 py-3 text-center text-[15px] font-semibold text-paper hover:bg-ink-2">
                Read case study
              </Link>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}

const QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const subscribeMq = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const stackedNow = () => window.matchMedia(QUERY).matches;
