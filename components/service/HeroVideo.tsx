"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

export type HeroVideoData = {
  name: string;
  label: string;
  description: string;
  base: string; // e.g. /work/llc-booster/llc-booster-saas-launch
  width: number;
  height: number;
  duration: string; // ISO 8601, e.g. PT36S
  uploadDate: string;
};

// Self-hosted video tile. "hero": the poster is the LCP image and the muted loop attaches after window load
// (skipped for reduced motion / Save-Data). "card": poster only, lazy. Both open the full version with sound.
export function HeroVideo({ v, variant = "hero", className = "", children }: { v: HeroVideoData; variant?: "hero" | "card" | "link"; className?: string; children?: React.ReactNode }) {
  const hero = variant === "hero";
  const preview = useRef<HTMLVideoElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const [live, setLive] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!hero) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    const on = () => setLive(true);
    if (document.readyState === "complete") on();
    else window.addEventListener("load", on, { once: true });
    return () => window.removeEventListener("load", on);
  }, [hero]);

  useEffect(() => {
    const el = preview.current;
    if (!live || !el) return;
    el.load();
    el.play().catch(() => {});
  }, [live]);

  useEffect(() => {
    if (!open) return;
    const vid = preview.current;
    vid?.pause();
    const prev = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", key);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.documentElement.style.overflow = "";
      if (live) vid?.play().catch(() => {});
      prev?.focus();
    };
  }, [open, live]);

  return (
    <>
      {variant === "link" ? (
        <button type="button" onClick={() => { track("video_play", { label: "llc_booster", location: "hero_link" }); setOpen(true); }} className={className}>
          {children}
        </button>
      ) : (
      <button
        type="button"
        aria-label={`Play ${v.label} with sound`}
        onClick={() => {
          track("video_play", { label: "llc_booster", location: variant });
          setOpen(true);
        }}
        style={{ aspectRatio: `${v.width} / ${v.height}` }}
        className={`group relative block w-full cursor-pointer overflow-hidden rounded-[20px] bg-[#dfe9fb] ${className}`}
      >
        <picture>
          <source srcSet={`${v.base}-poster.webp`} type="image/webp" />
          <img
            src={`${v.base}-poster.jpg`}
            alt={v.label}
            width={v.width}
            height={v.height}
            fetchPriority={hero ? "high" : undefined}
            loading={hero ? undefined : "lazy"}
            decoding="async"
            className="absolute inset-0 size-full object-contain"
          />
        </picture>
        {live && (
          <video ref={preview} muted loop playsInline preload="metadata" aria-hidden tabIndex={-1} className="absolute inset-0 size-full object-contain">
            <source src={`${v.base}-preview.webm`} type="video/webm" />
            <source src={`${v.base}-preview.mp4`} type="video/mp4" />
          </video>
        )}
        <span aria-hidden className="absolute bottom-3 right-3 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-ink/85 px-3.5 text-[13px] font-semibold text-white transition group-hover:bg-ink motion-reduce:transition-none">
          ▶ Watch with sound
        </span>
      </button>
      )}

      {open && (
        <div role="dialog" aria-modal="true" aria-label={v.label} className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4" onClick={() => setOpen(false)}>
          <div className="w-full max-w-[1100px]" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex justify-end">
              <button ref={close} type="button" onClick={() => setOpen(false)} aria-label="Close video" className="flex size-11 items-center justify-center rounded-full bg-paper/15 text-xl text-paper hover:bg-paper/25">
                ✕
              </button>
            </div>
            <video src={`${v.base}.mp4`} poster={`${v.base}-poster.jpg`} controls autoPlay playsInline aria-label={v.label} className="aspect-video w-full rounded-[20px] bg-black" />
          </div>
        </div>
      )}
    </>
  );
}
