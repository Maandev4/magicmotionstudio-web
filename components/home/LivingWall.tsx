"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/** `img` is the file stem under public/wall/ (e.g. "noir"). The folder is added here, not by the server components, so
 * no bare "/wall/<name>" path (which 404s) ends up in the RSC payload where crawlers pick it up as a URL. */
export type WallTile = { img: string; shape: "wide" | "portrait"; tone: string };
const wallSrc = (img: string) => `/wall/${img}`;

const RATIO = { wide: 1.56, portrait: 0.72 };
// Desktop px/s per column (alternating up/down, slightly different speeds). Mobile runs at 65%.
const SPEED = [32, 26, 38, 29, 35];
const noSub = () => () => {};
// Columns actually shown at this width (3 / 4 from 1024 / 5 from 1536). Hidden columns render no <img> at all.
const COLS = "(min-width: 1536px)";
const COLS4 = "(min-width: 1024px)";
const colsSub = (cb: () => void) => {
  const a = window.matchMedia(COLS);
  const b = window.matchMedia(COLS4);
  a.addEventListener("change", cb);
  b.addEventListener("change", cb);
  return () => (a.removeEventListener("change", cb), b.removeEventListener("change", cb));
};
const colsNow = () => (window.matchMedia(COLS).matches ? 5 : window.matchMedia(COLS4).matches ? 4 : 3);
const saveDataNow = () => !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

// "Living Wall": decorative columns of our work drifting up/down behind the hero copy.
// Transform-only CSS animation (compositor), duration set from each column's real height so the speed is in px/s
// and the loop (second identical copy, translate by exactly -50%) never jumps. Images load after window load,
// so the text is the first paint. Paused off screen / tab hidden. Reduced motion: static. Save-Data: fewer tiles, static.
export function LivingWall({ columns }: { columns: WallTile[][] }) {
  const saveData = useSyncExternalStore(noSub, saveDataNow, () => false);
  const shown = useSyncExternalStore(colsSub, colsNow, () => 3);
  const [ready, setReady] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setReady(true);
    if (document.readyState === "complete") on();
    else window.addEventListener("load", on, { once: true });
    return () => window.removeEventListener("load", on);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const tracks = [...el.querySelectorAll<HTMLElement>("[data-track]")];
    // Batch all layout reads before writing styles so we never trigger interleaved read/write reflows.
    const tune = () => {
      const mobile = window.innerWidth < 768;
      const halves = tracks.map((t) => t.scrollHeight / 2);
      tracks.forEach((t, i) => {
        const v = SPEED[i % SPEED.length] * (mobile ? 0.65 : 1);
        t.style.animationDuration = `${Math.max(10, halves[i] / v)}s`;
      });
    };
    let ro: ResizeObserver | null = null;
    // Drift and height measurement start only once the page is idle (after load), keeping initial hydration/TBT clean.
    let visible = true;
    let idle = false;
    const apply = () => el.style.setProperty("--wall-state", idle && visible && !document.hidden ? "running" : "paused");
    apply();
    const start = () => {
      idle = true;
      tune();
      ro = new ResizeObserver(tune);
      tracks.forEach((t) => ro!.observe(t));
      apply();
    };
    const whenIdle = () => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(start, { timeout: 2500 });
      else setTimeout(start, 600);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      apply();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", apply);
    return () => {
      ro?.disconnect();
      io.disconnect();
      window.removeEventListener("load", whenIdle);
      document.removeEventListener("visibilitychange", apply);
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      className="pointer-events-none absolute inset-0 grid grid-cols-3 gap-4 lg:grid-cols-4 2xl:grid-cols-5"
    >
      {columns.map((col, c) => {
        const tiles = saveData ? col.slice(0, 3) : col;
        const loop = !saveData; // Save-Data: one static set, no animation (phones drift slower, see SPEED)
        return (
          <div key={c} className={`overflow-hidden ${c === 3 ? "hidden lg:block" : c === 4 ? "hidden 2xl:block" : ""}`}>
            <div
              data-track
              className={`flex flex-col gap-4 pb-4 will-change-transform ${loop ? (c % 2 ? "wall-down" : "wall-up") : ""}`}
            >
              {(loop ? [...tiles, ...tiles] : tiles).map((t, i) => (
                <div
                  key={i}
                  className="relative w-full shrink-0 overflow-hidden rounded-[22px] border-[1.5px] border-white/30"
                  style={{ aspectRatio: String(RATIO[t.shape]), background: t.tone }}
                >
                  {/* First 2 tiles per visible column load immediately (low priority, over their tint); the rest after load. */}
                  {c < shown && (ready || i < 2) && (
                    // Decorative, pre-sized AVIF/WebP pair (not next/image, which would route through the optimizer).
                    <picture>
                      <source type="image/avif" srcSet={`${wallSrc(t.img)}-240.avif 240w, ${wallSrc(t.img)}-360.avif 360w, ${wallSrc(t.img)}-720.avif 720w`} sizes="(min-width: 1536px) 20vw, (min-width: 1024px) 25vw, 33vw" />
                      <img
                        src={`${wallSrc(t.img)}-360.webp`}
                        srcSet={`${wallSrc(t.img)}-240.webp 240w, ${wallSrc(t.img)}-360.webp 360w, ${wallSrc(t.img)}-720.webp 720w`}
                        sizes="(min-width: 1536px) 20vw, (min-width: 1024px) 25vw, 33vw"
                        alt=""
                        loading={i < 2 ? undefined : "lazy"}
                        fetchPriority="low"
                        decoding="async"
                        className="absolute inset-0 size-full object-cover"
                      />
                    </picture>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
