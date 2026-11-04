"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

export type StripWork = {
  kind: "work";
  name: string;
  type: string;
  href: string;
  clip: string; // muted preview mp4
  still: string; // poster webp (full); "-sm" variant is used on small tiles/screens when present
  stillSm?: string;
  board?: string; // REAL storyboard frame aligned to the shot (only where one exists)
  ratio: "wide" | "std"; // 16:9 or 4:3
  tone: string; // poster colour fallback
};
export type StripProof = { kind: "proof"; tone: "ink" | "ivory"; big: string; label: string; quote?: boolean };
export type StripTile = StripWork | StripProof;

const DRIFT = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
const sub = (cb: () => void) => {
  const m = window.matchMedia(DRIFT);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const noSub = () => () => {};
const saveDataNow = () => !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
const reduceNow = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// "The Living Filmstrip": a full-bleed ribbon of work. Desktop/tablet drift left (transform only); mobile and
// reduced motion get a manual, swipeable scroller. A soft "develop zone" at the viewport centre brings one tile
// at a time from a desaturated still (or its real storyboard frame) to full colour, then plays its muted clip.
// At most 2 clips hold a src (the developed tile + the next one in line); everything pauses off screen / tab hidden.
export function Filmstrip({ tiles }: { tiles: StripTile[] }) {
  const drift = useSyncExternalStore(sub, () => window.matchMedia(DRIFT).matches, () => false);
  const stillsOnly = useSyncExternalStore(noSub, () => saveDataNow() || reduceNow(), () => true);
  const [paused, setPaused] = useState(false); // user pause control (WCAG 2.2.2)
  const [hold, setHold] = useState(false); // hover / focus pause
  const [active, setActive] = useState(-1); // index into the rendered list (originals + clones)
  const [ready, setReady] = useState(false); // stills load after window load (first paint stays text)
  const [touched, setTouched] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLElement | null)[]>([]);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const list = useMemo(() => (drift ? [...tiles, ...tiles] : tiles), [drift, tiles]); // clones only when drifting
  const n = tiles.length;

  useEffect(() => {
    const on = () => setReady(true);
    if (document.readyState === "complete") on();
    else window.addEventListener("load", on, { once: true });
    return () => window.removeEventListener("load", on);
  }, []);

  // Cached tile geometry (offsetLeft/width inside the track), measured on mount and resize, so the per-frame
  // develop check never forces layout. The track's own translate is tracked in `shift`.
  const geo = useRef<{ c: number; w: number }[]>([]);
  const shift = useRef(0);
  const measure = useCallback(() => {
    geo.current = items.current.map((el) => (el ? { c: el.offsetLeft + el.offsetWidth / 2, w: el.offsetWidth } : { c: -1e9, w: 0 }));
  }, []);
  // Pick the tile whose centre is closest to the viewport centre (inside the develop zone).
  const develop = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const base = (drift ? el.parentElement!.getBoundingClientRect().left : el.getBoundingClientRect().left) + shift.current;
    const mid = window.innerWidth / 2;
    const zone = Math.max(140, window.innerWidth * 0.16);
    let best = -1;
    let d = Infinity;
    geo.current.forEach((g, i) => {
      const dist = Math.abs(base + g.c - mid);
      if (dist < d && dist < Math.max(zone, g.w / 2)) {
        d = dist;
        best = i;
      }
    });
    setActive((p) => (p === best ? p : best));
  }, [drift]);
  useEffect(() => {
    measure();
    const on = () => (measure(), develop());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, [measure, develop, list]);

  // Drift loop (transform only). Stops when off screen, tab hidden, hovered/focused or paused.
  useEffect(() => {
    if (!drift) return;
    const el = track.current;
    const box = root.current;
    if (!el || !box) return;
    let x = shift.current; // resume where it stopped (hover/pause re-runs this effect)
    let last = 0;
    let raf = 0;
    let visible = true;
    let lastDev = 0;
    const speed = 28; // px per second: slow
    const frame = (t: number) => {
      const dt = last ? Math.min(64, t - last) : 16;
      last = t;
      if (!paused && !hold && visible && !document.hidden) {
        const half = el.scrollWidth / 2;
        x -= (speed * dt) / 1000;
        if (-x >= half) x += half;
        el.style.transform = `translate3d(${x}px,0,0)`;
        shift.current = x;
      }
      // ~8 checks/s is plenty for a slow drift.
      if (t - lastDev > 120) {
        lastDev = t;
        develop();
      }
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(box);
    // Start only after window load, so the drift never competes with first paint / hydration.
    const go = () => (raf = requestAnimationFrame(frame));
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", go);
      io.disconnect();
    };
  }, [drift, paused, hold, develop]);

  // Manual scroller (mobile / reduced motion): develop on scroll.
  useEffect(() => {
    if (drift) return;
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const on = () => {
      setTouched(true);
      raf ||= requestAnimationFrame(() => ((raf = 0), develop()));
    };
    develop();
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      el.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [drift, develop]);

  // Clip playback: only the developed tile plays; it + the next tile may hold a src; all others are released.
  useEffect(() => {
    if (stillsOnly) return;
    const next = active < 0 ? -1 : (active + 1) % list.length;
    const timer = setTimeout(() => {
      vids.current.forEach((v, i) => {
        if (!v) return;
        const t = list[i] as StripWork;
        if (i === active && !paused) {
          if (!v.getAttribute("src")) v.src = t.clip;
          v.play().catch(() => {});
        } else if (i === next) {
          v.pause();
          if (!v.getAttribute("src")) {
            v.preload = "metadata";
            v.src = t.clip;
          }
        } else if (v.getAttribute("src")) {
          v.pause();
          v.removeAttribute("src");
          v.load();
        }
      });
    }, 450); // let the colour transition land first
    return () => clearTimeout(timer);
  }, [active, paused, stillsOnly, list]);

  // Pause clips when the tab is hidden.
  useEffect(() => {
    const on = () => document.hidden && vids.current.forEach((v) => v?.pause());
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);

  return (
    <div
      ref={root}
      className="relative"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocusCapture={() => setHold(true)}
      onBlurCapture={() => setHold(false)}
    >
      <div className={drift ? "overflow-hidden" : "snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"}>
        <div
          ref={track}
          role={drift ? undefined : "list"}
          aria-label={drift ? undefined : "Recent work"}
          className="flex w-max gap-4 px-[9vw] will-change-transform md:px-8"
        >
          {list.map((t, i) => {
            const clone = i >= n;
            const on = i === active;
            // Sizing is CSS-only by breakpoint (never by JS mode), so hydration can't change the strip height (CLS 0).
            const common = `relative shrink-0 snap-center overflow-hidden rounded-[24px] aspect-video w-[82vw] max-w-[520px] md:aspect-auto md:max-w-none md:h-[300px] lg:h-[340px] ${
              t.kind === "proof" ? "md:w-[240px] lg:w-[260px]" : t.ratio === "wide" ? "md:w-[533px] lg:w-[604px]" : "md:w-[400px] lg:w-[453px]"
            }`;
            const props = {
              ref: (el: HTMLElement | null) => {
                items.current[i] = el;
              },
              "aria-hidden": clone || undefined,
              inert: clone || undefined,
            };
            if (t.kind === "proof")
              return (
                <div key={i} {...props} role={drift ? undefined : "listitem"} className={`${common} flex flex-col justify-end p-6 ${t.tone === "ink" ? "bg-ink text-paper" : "border border-line-2 bg-panel text-ink"}`}>
                  {t.quote ? (
                    <p className="font-serif text-[22px] italic leading-snug">{t.big}</p>
                  ) : (
                    <p className="text-[56px] font-semibold leading-none tracking-[-0.04em]">{t.big}</p>
                  )}
                  <p className={`mt-3 text-sm ${t.tone === "ink" ? "text-on-stage-muted" : "text-muted"}`}>{t.label}</p>
                </div>
              );
            const showBoard = !!t.board && !on;
            return (
              <div key={i} {...props} role={drift ? undefined : "listitem"} className={common} style={{ background: t.tone }}>
                <Link
                  href={t.href}
                  tabIndex={clone ? -1 : undefined}
                  className="group absolute inset-0 block focus-visible:outline-offset-[-4px]"
                  aria-label={`${t.name}, ${t.type}: view case study`}
                >
                  {ready && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element -- lazy still, loaded after window load */}
                      <img
                        src={drift ? t.still : (t.stillSm ?? t.still)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className={`absolute inset-0 size-full object-cover transition-[filter,opacity] duration-700 ease-[var(--ease-out)] motion-reduce:transition-none ${on || stillsOnly && !drift ? "" : "[filter:saturate(.15)_brightness(1.02)]"} ${showBoard ? "opacity-0" : "opacity-100"}`}
                      />
                      {t.board && (
                        // Real storyboard frame for this exact shot (BitBrawl SC017). Fades to the final as it develops.
                        // eslint-disable-next-line @next/next/no-img-element -- lazy still
                        <img
                          src={t.board}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ease-[var(--ease-out)] motion-reduce:transition-none ${showBoard ? "opacity-100" : "opacity-0"}`}
                        />
                      )}
                    </>
                  )}
                  {!stillsOnly && (
                    <video
                      ref={(el) => {
                        vids.current[i] = el;
                      }}
                      muted
                      loop
                      playsInline
                      preload="none"
                      aria-hidden
                      tabIndex={-1}
                      className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`}
                    />
                  )}
                  {/* Caption on hover / focus (and on the developed tile on touch screens). */}
                  <span
                    className={`absolute bottom-3 left-3 rounded-full bg-paper px-3 py-1.5 text-[13px] font-semibold text-ink transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 ${!drift && on ? "opacity-100" : "opacity-0"}`}
                  >
                    {t.name} · {t.type} →
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mx-auto mt-4 flex max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-8">
        <p className="text-[13px] text-muted">{drift ? "Hover or focus a tile to pause it and see the project." : touched ? "" : "Swipe to see more work."}</p>
        {drift && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-3 px-4 text-sm font-semibold text-ink hover:border-ink"
          >
            <span aria-hidden>{paused ? "▶" : "❚❚"}</span> {paused ? "Play motion" : "Pause motion"}
          </button>
        )}
      </div>
    </div>
  );
}
