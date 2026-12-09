"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

export type WallTile = { name: string; poster: string; /** Descriptive alt for the still (page config); decorative "" by default. */ alt?: string; loop?: string; full?: string; youtube?: string };

// Hero work wall: posters first; muted loops attach only after window load (never for reduced motion / Save-Data).
// Desktop: two drifting columns, rotated as a group. Mobile: one auto-scrolling strip. Click a tile: full video with sound.
export function WorkWall({ tiles, caption }: { tiles: WallTile[]; caption?: string }) {
  const [live, setLive] = useState(false);
  const [open, setOpen] = useState<WallTile | null>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const calm =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (calm) return;
    const on = () => setLive(true);
    if (document.readyState === "complete") on();
    else window.addEventListener("load", on, { once: true });
    return () => window.removeEventListener("load", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", key);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.documentElement.style.overflow = "";
      prev?.focus();
    };
  }, [open]);

  const Tile = ({ t, copy }: { t: WallTile; copy?: boolean }) => (
    <button
      type="button"
      tabIndex={copy ? -1 : undefined}
      aria-hidden={copy || undefined}
      aria-label={copy ? undefined : `Play ${t.name} explainer with sound`}
      onClick={() => {
        track("video_play", { label: t.name, location: "service_hero_wall" });
        setOpen(t);
      }}
      className="group/tile relative block aspect-video w-full shrink-0 overflow-hidden rounded-[16px] bg-stage-2 shadow-[0_20px_50px_rgb(0_0_0/0.45)] ring-1 ring-white/10 transition-transform duration-300 ease-[var(--ease-out)] hover:scale-[1.03] focus-visible:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)] motion-reduce:transition-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- 640px poster, already sized */}
      <img src={t.poster} alt={t.alt ?? ""} width={640} height={360} loading="lazy" decoding="async" fetchPriority="low" className="absolute inset-0 size-full object-cover" />
      {live && t.loop && <video src={t.loop} muted playsInline loop autoPlay preload="none" className="absolute inset-0 size-full object-cover" />}
      <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/75 via-black/10 to-transparent p-3 text-left opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100">
        <span className="font-[family-name:var(--font-display)] text-[15px] font-bold text-white">{t.name}</span>
        <span className="text-[13px] font-semibold text-[var(--color-lemon)]">▶ Play with sound</span>
      </span>
    </button>
  );

  // Rendering a column twice makes the -50% loop seamless. With 8+ frames the two columns get disjoint halves
  // (even / odd), so no frame is ever visible twice (owner rule 2026-11-18); with fewer, column 2 is the set rotated by 2.
  const cols = tiles.length >= 8 ? [tiles.filter((_, i) => i % 2 === 0), tiles.filter((_, i) => i % 2 === 1)] : [tiles, [...tiles.slice(2), ...tiles.slice(0, 2)]];
  const fade = "[mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]";

  return (
    <div className="min-w-0">
      {/* Desktop mosaic */}
      <div aria-label="Recent explainer videos" role="group" className={`relative hidden h-[min(460px,calc(100svh-260px))] overflow-hidden lg:block xl:h-[min(560px,calc(100svh-260px))] ${fade}`}>
        <div className="absolute inset-x-[4%] -inset-y-[20%] grid -rotate-[4deg] grid-cols-2 gap-5">
          {cols.map((col, c) => (
            <div key={c} className="group/col overflow-visible" style={c ? { marginTop: "calc(-0.5 * (56.25% + 1.25rem))" } : undefined}>
              <div
                className={`flex flex-col gap-5 group-hover/col:[animation-play-state:paused] motion-reduce:!animate-none animate-[wall-up_44s_linear_infinite]`}
              >
                {[...col, ...col].map((t, i) => (
                  <Tile key={`${t.name}-${i}`} t={t} copy={i >= col.length} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Mobile strip */}
      <div aria-label="Recent explainer videos" role="group" className="-mx-4 overflow-hidden lg:hidden">
        <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-3 px-4 motion-reduce:animate-none">
          {[...tiles, ...tiles].map((t, i) => (
            <div key={`${t.name}-m${i}`} className="w-[44vw] max-w-[220px] shrink-0">
              <Tile t={t} copy={i >= tiles.length} />
            </div>
          ))}
        </div>
      </div>
      {caption && <p className="mt-3 text-center text-[13px] text-white/60 lg:mt-1">{caption}</p>}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${open.name} explainer video`}
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4"
        >
          <div className="relative w-full max-w-[1100px]">
            <button
              ref={close}
              type="button"
              aria-label="Close video"
              onClick={() => setOpen(null)}
              className="absolute -top-14 right-0 flex size-11 items-center justify-center rounded-full bg-white text-2xl text-ink"
            >
              <span aria-hidden>×</span>
            </button>
            <div className="aspect-video w-full overflow-hidden rounded-[16px] bg-black">
              {open.full ? (
                <video src={open.full} controls autoPlay playsInline className="size-full" />
              ) : (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${open.youtube}?autoplay=1&rel=0`}
                  title={`${open.name} explainer by Magic Motion Studio`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="size-full"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
