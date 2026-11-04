"use client";

import { useEffect, useRef, useState } from "react";

// Screen reel (3 shots, 9 s, muted loop: Bitzer, Enter Tech, BitBrawl). The poster <img> under it is the first paint.
// The video is requested only after window load + idle, sized to the rendered screen × DPR:
// 960 (~0.45 MB) / 1280 (~0.63 MB) / 1920 (~1.3 MB). Reduced motion / Save-Data: poster only. Paused off screen.
export function HeroReel() {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    let io: IntersectionObserver | undefined;
    const start = () => {
      const px = v.getBoundingClientRect().width * Math.min(window.devicePixelRatio || 1, 2);
      v.src = `/video/screen-reel-${px > 1300 ? 1920 : px > 900 ? 1280 : 960}.mp4`;
      io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
      io.observe(v);
    };
    const idle = () => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(start, { timeout: 2000 });
      else setTimeout(start, 300);
    };
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
    return () => {
      window.removeEventListener("load", idle);
      io?.disconnect();
    };
  }, []);
  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setOn(true)}
      className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ease-[var(--ease-out)] ${on ? "opacity-100" : "opacity-0"}`}
    />
  );
}

// Screen grows from ~92% to 100% as it scrolls up into place (transform only; off under reduced motion).
export function ScreenScale({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const top = el.getBoundingClientRect().top;
      const vh = window.innerHeight;
      // 0 when the screen's top sits at 80% of the viewport, 1 when it reaches 20%.
      const k = Math.min(1, Math.max(0, (vh * 0.8 - top) / (vh * 0.6)));
      el.style.transform = `scale(${0.92 + 0.08 * k})`;
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div ref={ref} className="origin-top will-change-transform motion-reduce:!transform-none">
      {children}
    </div>
  );
}
