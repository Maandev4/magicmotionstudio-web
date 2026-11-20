"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

export type GridItem = {
  title: string;
  sub: string;
  tags: string[];
  /** Case study page: the card links there. Otherwise the card opens the video in a lightbox. */
  href?: string;
  poster: string;
  posterSm: string;
  preview: string;
  youtube?: string;
  /** Self-hosted full video (LLC Booster). */
  full?: string;
  alt: string;
  duration?: string;
};

/**
 * Portfolio grid on the ink stage (portfolio + case studies, 2026-11-20). Every card is server-rendered; filter chips
 * only hide/show. A 7 s muted loop plays on hover/focus (fine pointers only, never with reduced motion). Cards without a
 * case study open the full video (YouTube, click-to-play) or, until it is uploaded, the preview, in a lightbox.
 */
export function WorkGrid({ items, tags, filter = true, label = "Work" }: { items: GridItem[]; tags?: string[]; filter?: boolean; label?: string }) {
  const [tag, setTag] = useState("All");
  const [open, setOpen] = useState<GridItem | null>(null);
  const close = useRef<HTMLButtonElement>(null);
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
  const shown = (i: GridItem) => tag === "All" || i.tags.includes(tag);
  const play = (e: React.SyntheticEvent<HTMLElement>, on: boolean) => {
    const v = e.currentTarget.querySelector("video");
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    if (on) {
      if (!v.src) v.src = v.dataset.src ?? "";
      void v.play().catch(() => {});
    } else v.pause();
  };
  return (
    <div>
      {filter && tags && (
        <div role="group" aria-label={`Filter ${label.toLowerCase()}`} className="flex flex-wrap gap-2">
          {["All", ...tags].map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(t)}
              className={`min-h-11 rounded-full px-[18px] text-[15px] font-semibold transition ${tag === t ? "bg-[var(--color-lemon)] text-ink" : "border border-white/25 text-white hover:border-white"}`}
            >
              {t}
            </button>
          ))}
        </div>
      )}
      <ul className={`${filter ? "mt-8" : ""} grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3`}>
        {items.map((i) => {
          const media = (
            <>
              <span className="relative block aspect-video overflow-hidden rounded-[18px] bg-stage-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={i.posterSm}
                  srcSet={`${i.posterSm} 480w, ${i.poster} 1280w`}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  alt={i.alt}
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {i.preview && <video aria-hidden data-src={i.preview} muted loop playsInline preload="none" className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />}
                {i.duration && <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 text-xs font-semibold text-white">{i.duration}</span>}
                {!i.href && (
                  <span aria-hidden className="absolute left-3 top-3 flex size-10 items-center justify-center rounded-full bg-[var(--color-lemon)] text-ink">
                    ▶
                  </span>
                )}
              </span>
              <span className="mt-4 flex items-start justify-between gap-3">
                <span>
                  <span className="block font-[family-name:var(--font-display)] text-[19px] font-bold leading-snug text-white">{i.title}</span>
                  <span className="mt-1 block text-[15px] text-white/65">{i.sub}</span>
                </span>
                {i.href && (
                  <span aria-hidden className="mt-1 text-[var(--color-lemon)]">
                    →
                  </span>
                )}
              </span>
            </>
          );
          return (
            <li key={i.title + i.poster} hidden={!shown(i)}>
              {i.href ? (
                <a href={i.href} className="group block rounded-[18px] focus-visible:outline-offset-4" onMouseEnter={(e) => play(e, true)} onMouseLeave={(e) => play(e, false)} onFocus={(e) => play(e, true)} onBlur={(e) => play(e, false)}>
                  {media}
                </a>
              ) : (
                <button
                  type="button"
                  aria-label={`Play ${i.title}`}
                  className="group block w-full rounded-[18px] text-left focus-visible:outline-offset-4"
                  onMouseEnter={(e) => play(e, true)}
                  onMouseLeave={(e) => play(e, false)}
                  onFocus={(e) => play(e, true)}
                  onBlur={(e) => play(e, false)}
                  onClick={() => {
                    track("video_play", { label: i.title, location: "portfolio_grid" });
                    setOpen(i);
                  }}
                >
                  {media}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.title} className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4" onClick={() => setOpen(null)}>
          <div className="w-full max-w-[1100px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-4 pb-3 text-white">
              <p className="font-[family-name:var(--font-display)] text-[18px] font-bold">
                {open.title}
                {!open.youtube && !open.full && <span className="ml-3 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold">Preview</span>}
              </p>
              <button ref={close} type="button" onClick={() => setOpen(null)} className="flex size-11 items-center justify-center rounded-full border border-white/30 text-xl hover:border-white" aria-label="Close video">
                ✕
              </button>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-[18px] bg-black">
              {open.youtube ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${open.youtube}?autoplay=1&rel=0`}
                  title={open.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 size-full"
                />
              ) : open.full ? (
                <video src={open.full} poster={open.poster} autoPlay playsInline controls className="absolute inset-0 size-full object-contain" />
              ) : (
                <video src={open.preview} poster={open.poster} autoPlay muted loop playsInline controls className="absolute inset-0 size-full object-contain" />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
