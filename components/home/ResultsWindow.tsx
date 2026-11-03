"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { SpotlightItem } from "@/components/home/ResultsSpotlight";

// Pin only where three full rows fit (short laptop screens get the plain list, never sliced rows).
const QUERY = "(min-width: 1024px) and (min-height: 860px) and (prefers-reduced-motion: no-preference)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const pinNow = () => window.matchMedia(QUERY).matches;
const GAP = 24;

/** Count simple numbers ("210K+", "8") up once when `run` turns on; anything else stays as written. */
function CountUp({ value, run }: { value: string; run: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);
  useEffect(() => {
    const m = value.match(/^(\d+(?:\.\d+)?)([KM]?)(\+?)$/);
    const el = ref.current;
    if (!m || !run || done.current || !el || (parseFloat(m[1]) < 20 && !m[2])) return;
    done.current = true;
    const target = parseFloat(m[1]);
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 900);
      el.textContent = `${Math.round(target * (1 - Math.pow(1 - k, 3)))}${m[2]}${m[3]}`;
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

function Row({ w, active, pinned, height }: { w: SpotlightItem; active: boolean; pinned: boolean; height?: number }) {
  const video = useRef<HTMLVideoElement>(null);
  const [yt, setYt] = useState(false);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (active) {
      if (!v.src) v.src = v.dataset.src!;
      v.play().catch(() => {});
    } else v.pause();
  }, [active]);
  const metrics = (
    <dl className="grid grid-cols-2 gap-2.5">
      {w.metrics.map((m) => (
        <div key={m.label} className={`rounded-2xl border border-line-2 bg-panel ${pinned ? "px-3 py-2.5" : "p-3.5"}`}>
          <dt className={`${pinned ? "text-[22px]" : "text-[26px]"} font-semibold leading-none tracking-[-0.02em]`}>
            <CountUp value={m.value} run={active && pinned} />
          </dt>
          <dd className="mt-1 text-xs leading-snug text-faint">{m.label}</dd>
        </div>
      ))}
    </dl>
  );
  return (
    <article className="grid gap-5 lg:grid-cols-[28fr_44fr_28fr]" style={pinned ? { height } : undefined}>
      <div className={`flex min-h-0 flex-col ${pinned ? "gap-1.5" : "gap-2.5 py-1"}`}>
        <h3 className={`${pinned ? "line-clamp-2 text-[21px]" : "text-[24px]"} font-semibold leading-[1.15] tracking-[-0.025em]`}>{w.headline}</h3>
        <p className={`text-[15px] leading-relaxed text-muted ${pinned ? "line-clamp-2" : ""}`}>{w.story}</p>
        <div className="mt-auto hidden lg:block">{metrics}</div>
      </div>
      <div className={`relative overflow-hidden rounded-[20px] border border-line bg-ink ${pinned ? "h-full" : "aspect-[16/10]"}`}>
        {yt && w.youtube ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${w.youtube}?autoplay=1&rel=0`} title={`${w.title} by Magic Motion Studio`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="absolute inset-0 size-full" />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- final-frame poster under the loop */}
            <img src={w.poster} alt={`${w.title}: ${w.headline}`} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
            {w.preview && <video ref={video} data-src={w.preview} muted loop playsInline preload="none" aria-hidden className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`} />}
            {w.youtube ? (
              <button type="button" onClick={() => setYt(true)} aria-label={`Play ${w.title}`} className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-paper/95 text-lg shadow-[0_10px_30px_rgb(0_0_0/0.15)]">▶</span>
              </button>
            ) : (
              <Link href={w.path} aria-label={`${w.title} case study`} className="absolute inset-0" />
            )}
          </>
        )}
      </div>
      <div className="lg:hidden">{metrics}</div>
      <div
        className={`flex min-h-0 flex-col rounded-[20px] border border-line ${pinned ? "gap-2 p-4" : "gap-3 p-5"}`}
        style={{ background: "radial-gradient(120% 70% at 50% 118%, rgb(255 197 49 / .5), rgb(255 61 139 / .18) 45%, rgb(255 255 255 / 0) 75%), var(--color-panel)" }}
      >
        <span className="text-lg font-semibold">{w.title}</span>
        {w.quote ? (
          <figure className="flex min-h-0 flex-col gap-2">
            <blockquote className="line-clamp-3 text-[15px] leading-snug">{w.quote.text}</blockquote>
            <figcaption className="text-xs text-muted">
              {w.quote.who} · {w.quote.source}
            </figcaption>
          </figure>
        ) : (
          <div>
            <p className="text-sm font-semibold">▶ Watch the film</p>
            <ul className={`mt-1 flex flex-col gap-0.5 text-muted ${pinned ? "text-[13px]" : "text-[14px]"}`}>{w.facts?.slice(0, 2).map((f) => <li key={f} className={pinned ? "line-clamp-1" : ""}>· {f}</li>)}</ul>
          </div>
        )}
        <Link href={w.path} className={`mt-auto rounded-full bg-ink px-5 text-center text-[15px] font-semibold text-paper hover:bg-ink-2 ${pinned ? "py-2.5" : "py-3"}`}>
          Read case study
        </Link>
      </div>
    </article>
  );
}

// "Work that did a job": pinned window that shows 3 rows; page scroll moves the list up one row at a time.
export function ResultsWindow({ items, heading }: { items: SpotlightItem[]; heading: React.ReactNode }) {
  const pinned = useSyncExternalStore(subscribe, pinNow, () => false);
  const section = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const rowEls = useRef<(HTMLLIElement | null)[]>([]);
  const [rowH, setRowH] = useState(260);
  const [active, setActive] = useState(0);
  const n = items.length;
  const step = rowH + GAP;

  // Row height: three rows always fit under the heading (clamped 240–280px).
  useEffect(() => {
    if (!pinned) return;
    const measure = () => {
      // Space under the heading, minus the window margin and a bottom breathing gap: three full rows must fit.
      const avail = window.innerHeight - (head.current?.offsetHeight ?? 180) - 20 - 28;
      setRowH(Math.max(180, Math.min(260, Math.floor((avail - 2 * GAP) / 3))));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pinned]);

  useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    let cur = 0;
    const frame = () => {
      const s = section.current;
      if (s) {
        const dist = Math.max(1, s.offsetHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, -s.getBoundingClientRect().top / dist));
        const steps = Math.max(0, n - 3);
        const target = Math.min(steps, Math.round(p * steps)); // settle on whole rows
        cur += (target - cur) * 0.12; // eased
        if (Math.abs(target - cur) < 0.001) cur = target;
        if (list.current) list.current.style.transform = `translate3d(0, ${-cur * step}px, 0)`;
        const a = Math.round(cur);
        setActive((prev) => (prev === a ? prev : a));
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [pinned, n, step]);

  // Keyboard: focusing anything inside a row scrolls the page so that row becomes the active (middle) one.
  const focusRow = useCallback(
    (i: number) => {
      const s = section.current;
      if (!pinned || !s) return;
      const dist = s.offsetHeight - window.innerHeight;
      const steps = Math.max(1, n - 3);
      window.scrollTo({ top: s.getBoundingClientRect().top + window.scrollY + (Math.min(i, steps) / steps) * dist });
    },
    [pinned, n],
  );

  if (!pinned)
    return (
      <section id="work" className="mx-auto max-w-[1360px] px-4 pt-24 sm:px-8">
        <div>{heading}</div>
        <ol className="mt-12 flex flex-col gap-12">
          {items.map((w) => (
            <li key={w.path} className="motion-safe:animate-[fadeup_.7s_ease-out_both]">
              <Row w={w} active={false} pinned={false} />
            </li>
          ))}
        </ol>
      </section>
    );

  return (
    <section id="work" ref={section} className="relative" style={{ height: `calc(100vh + ${Math.max(0, n - 3)} * max(${step}px, 70vh))` }}>
      <div className="sticky top-0 flex h-screen flex-col">
        <div ref={head} className="mx-auto w-full max-w-[1360px] px-8 pt-[88px]">
          {heading}
        </div>
        <div className="relative mx-auto mt-5 w-full max-w-[1360px] px-8">
          <div
            className="overflow-hidden"
            style={{ height: 3 * rowH + 2 * GAP }}
          >
            <ol ref={list} className="flex flex-col will-change-transform" style={{ gap: GAP }}>
              {items.map((w, i) => (
                <li
                  key={w.path}
                  ref={(el) => {
                    rowEls.current[i] = el;
                  }}
                  onFocusCapture={() => focusRow(i)}
                >
                  <Row w={w} active={i === active} pinned height={rowH} />
                </li>
              ))}
            </ol>
          </div>
          <div aria-hidden className="absolute -right-2 top-0 hidden h-full w-6 flex-col items-center gap-2 xl:flex">
            <span className="h-full w-[3px] overflow-hidden rounded-full bg-line">
              <span className="block w-full rounded-full bg-ink transition-[height] duration-300" style={{ height: `${((active + 1) / n) * 100}%` }} />
            </span>
          </div>
          <p aria-live="polite" className="absolute -top-8 right-8 text-sm font-semibold tabular-nums">
            {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </p>
        </div>
      </div>
    </section>
  );
}
