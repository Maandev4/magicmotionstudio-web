"use client";

import { useEffect, useRef, useState } from "react";

// Page-wide limiter: at most MAX muted previews play at once (the most visible ones win),
// so a screen full of tiles never decodes 5+ videos in parallel.
const MAX = 2;
const ratios = new Map<HTMLVideoElement, { r: number; src: string }>();
// Debounced: intersection callbacks arrive in bursts while layout settles (hydration, scroll), so the winners are
// picked once things are stable. A src is only ever assigned to a current winner, so at most MAX files download.
let timer = 0;
function schedule() {
  window.clearTimeout(timer);
  timer = window.setTimeout(pick, 200);
}
function pick() {
  const ranked = [...ratios.entries()].filter(([, v]) => v.r >= 0.25).sort((a, b) => b[1].r - a[1].r);
  const winners = new Set(ranked.slice(0, MAX).map(([el]) => el));
  for (const [el, v] of ratios) {
    if (winners.has(el)) {
      if (!el.getAttribute("src")) el.src = v.src;
      el.play().catch(() => {});
    } else if (!el.paused) el.pause();
  }
}

// Muted preview loop: poster first, video only loads and plays while visible.
// Skipped for reduced motion and Save-Data, so it never competes with LCP.
// The parent box should carry a background colour matching the poster, so no empty block ever shows.
export function PreviewVideo({ src, poster, label, className = "" }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  // Decorative poster (alt=""): fetched after window load so it never competes with the LCP text.
  const [showPoster, setShowPoster] = useState(false);
  useEffect(() => {
    const on = () => setShowPoster(true);
    if (document.readyState === "complete") on();
    else window.addEventListener("load", on, { once: true });
    return () => window.removeEventListener("load", on);
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    ratios.set(v, { r: 0, src });
    const io = new IntersectionObserver(
      ([e]) => {
        ratios.set(v, { r: e.isIntersecting ? e.intersectionRatio : 0, src });
        schedule();
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    io.observe(v);
    return () => {
      io.disconnect();
      ratios.delete(v);
      schedule();
    };
  }, [src]);
  // Poster is an <img> under the video (a video poster attribute downloads eagerly, even far below the fold).
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- poster frame */}
      {showPoster && <img src={poster} alt="" loading="lazy" decoding="async" className={className} />}
      <video ref={ref} muted loop playsInline preload="none" aria-label={label} className={className} />
    </>
  );
}
