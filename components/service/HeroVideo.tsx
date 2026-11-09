"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

export type HeroVideoData = {
  name: string;
  caption: string;
  label: string;
  description: string;
  base: string; // e.g. /work/llc-booster/llc-booster-saas-launch
  width: number;
  height: number;
  duration: string; // ISO 8601, e.g. PT36S
  uploadDate: string;
};

// Hero preview: poster is the LCP image; the muted loop attaches after window load
// (skipped for reduced motion / Save-Data). Click opens the full version with sound.
export function HeroVideo({ v }: { v: HeroVideoData }) {
  const preview = useRef<HTMLVideoElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const [live, setLive] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    const on = () => setLive(true);
    if (document.readyState === "complete") on();
    else window.addEventListener("load", on, { once: true });
    return () => window.removeEventListener("load", on);
  }, []);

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
    <figure className="min-w-0">
      <button
        type="button"
        aria-label={`Play ${v.label} with sound`}
        onClick={() => {
          track("video_play", { label: "llc_booster", location: "hero" });
          setOpen(true);
        }}
        className="group relative block aspect-video w-full overflow-hidden rounded-[20px] border-2 border-ink bg-[#dfe9fb]"
      >
        <picture>
          <source srcSet={`${v.base}-poster.webp`} type="image/webp" />
          <img src={`${v.base}-poster.jpg`} alt={v.label} width={v.width} height={v.height} fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />
        </picture>
        {live && (
          <video ref={preview} muted loop playsInline preload="metadata" aria-hidden tabIndex={-1} className="absolute inset-0 size-full object-cover">
            <source src={`${v.base}-preview.webm`} type="video/webm" />
            <source src={`${v.base}-preview.mp4`} type="video/mp4" />
          </video>
        )}
        <span aria-hidden className="absolute left-1/2 top-1/2 flex size-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-lemon)] text-xl text-ink transition-transform group-hover:scale-105 motion-reduce:transition-none">
          ▶
        </span>
      </button>
      <figcaption className="mt-3 text-[15px] font-semibold text-ink-2">{v.caption}</figcaption>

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
    </figure>
  );
}
