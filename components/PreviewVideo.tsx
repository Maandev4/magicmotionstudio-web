"use client";

import { useEffect, useRef, useState } from "react";

// Muted preview loop: poster first, video only loads and plays while visible.
// Skipped for reduced motion and Save-Data, so it never competes with LCP.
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
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = src;
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  // Poster is an <img> under the video (a video poster attribute downloads eagerly, even far below the fold).
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- poster frame */}
      {showPoster && <img src={poster} alt="" decoding="async" className={className} />}
      <video ref={ref} muted loop playsInline preload="none" aria-label={label} className={className} />
    </>
  );
}
