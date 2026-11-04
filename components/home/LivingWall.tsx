"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export type WallTile = { img: string; shape: "wide" | "portrait"; tone: string };

const RATIO = { wide: 1.56, portrait: 0.72 };
// Desktop px/s per column (alternating up/down, slightly different speeds). Mobile runs at 65%.
const SPEED = [32, 26, 38, 29, 35];
const noSub = () => () => {};
const saveDataNow = () => !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

// "Living Wall": decorative columns of our work drifting up/down behind the hero copy.
// Transform-only CSS animation (compositor), duration set from each column's real height so the speed is in px/s
// and the loop (second identical copy, translate by exactly -50%) never jumps. Images load after window load,
// so the text is the first paint. Paused off screen / tab hidden. Reduced motion: static. Save-Data: fewer tiles, static.
export function LivingWall({ columns }: { columns: WallTile[][] }) {
  const saveData = useSyncExternalStore(noSub, saveDataNow, () => false);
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
    const tune = () => {
      const mobile = window.innerWidth < 768;
      tracks.forEach((t, i) => {
        const half = t.scrollHeight / 2;
        const v = SPEED[i % SPEED.length] * (mobile ? 0.65 : 1);
        t.style.animationDuration = `${Math.max(10, half / v)}s`;
      });
    };
    tune();
    const ro = new ResizeObserver(tune);
    tracks.forEach((t) => ro.observe(t));
    let visible = true;
    const apply = () => el.style.setProperty("--wall-state", visible && !document.hidden ? "running" : "paused");
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      apply();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", apply);
    return () => {
      ro.disconnect();
      io.disconnect();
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
        const loop = !saveData; // Save-Data: one static set, no animation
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
                  {ready && (
                    // Decorative, pre-sized AVIF/WebP pair (not next/image, which would route through the optimizer).
                    <picture>
                      <source type="image/avif" srcSet={`${t.img}-360.avif 360w, ${t.img}-720.avif 720w`} sizes="(min-width: 1536px) 20vw, (min-width: 1024px) 25vw, 33vw" />
                      <img
                        src={`${t.img}-360.webp`}
                        srcSet={`${t.img}-360.webp 360w, ${t.img}-720.webp 720w`}
                        sizes="(min-width: 1536px) 20vw, (min-width: 1024px) 25vw, 33vw"
                        alt=""
                        loading={i < 3 ? undefined : "lazy"}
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
