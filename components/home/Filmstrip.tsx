"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

export type StripWork = {
  kind: "work";
  name: string;
  type: string;
  href: string;
  img: string; // base path; files are {img}-{w}.avif / .webp
  shape: "wide" | "portrait";
  tone: string; // dominant colour, shown until the image decodes
};
export type StripProof = { kind: "proof"; tone: "lemon" | "grey"; big: string; label: string };
export type StripTile = StripWork | StripProof;

const MOTION = "(prefers-reduced-motion: no-preference)";
const sub = (cb: () => void) => {
  const m = window.matchMedia(MOTION);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const EAGER = 4; // the first screen of tiles loads normally; everything after (and every clone) is lazy

// Tile box sizes are fixed per breakpoint in CSS, so nothing can shift when images arrive (CLS 0).
const BOX = {
  // Height: 200 mobile · 230 tablet · 250 desktop (1280+) · 280 very large (1536+). Widths keep fixed ratios
  // (wide 1.56, portrait 0.72, proof 1.2) so the cropped AVIF/WebP banners fill them exactly.
  wide: "h-[200px] w-[312px] md:h-[230px] md:w-[359px] xl:h-[250px] xl:w-[390px] 2xl:h-[280px] 2xl:w-[437px]",
  portrait: "h-[200px] w-[144px] md:h-[230px] md:w-[166px] xl:h-[250px] xl:w-[180px] 2xl:h-[280px] 2xl:w-[202px]",
  proof: "h-[200px] w-[240px] md:h-[230px] md:w-[276px] xl:h-[250px] xl:w-[300px] 2xl:h-[280px] 2xl:w-[336px]",
};

// "Living Filmstrip": a full-bleed ribbon of still work banners + proof tiles drifting left, seamless loop.
// Images only (no video). Drag / swipe with momentum; hover or keyboard focus pauses quietly.
// Reduced motion: static strip the visitor scrolls manually. Clones are inert and hidden from assistive tech.
export function Filmstrip({ tiles }: { tiles: StripTile[] }) {
  const motion = useSyncExternalStore(sub, () => window.matchMedia(MOTION).matches, () => false);
  const [hold, setHold] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLElement | null)[]>([]);
  const list = useMemo(() => (motion ? [...tiles, ...tiles] : tiles), [motion, tiles]);
  const n = tiles.length;
  const holdRef = useRef(hold);
  useEffect(() => {
    holdRef.current = hold;
  }, [hold]);

  useEffect(() => {
    if (!motion) return;
    const el = track.current;
    const wrap = box.current;
    if (!el || !wrap) return;
    // One set's exact width = distance from the first tile to its first clone (includes the gap), so the
    // wrap point lands on an identical frame: no jump at the loop.
    let setW = 0;
    const measure = () => {
      const a = items.current[0];
      const b = items.current[n];
      setW = a && b ? b.offsetLeft - a.offsetLeft : 0;
    };
    measure();
    let x = 0;
    let vel = 0; // px/ms after a fling
    let dragging = false;
    let moved = 0;
    let lastX = 0;
    let lastT = 0;
    let last = 0;
    let raf = 0;
    let visible = true;
    const speed = () => (window.innerWidth < 768 ? 55 : 80); // px per second
    const frame = (t: number) => {
      const dt = last ? Math.min(48, t - last) : 16;
      last = t;
      if (visible && !document.hidden && setW > 0) {
        if (!dragging && Math.abs(vel) > 0.01) {
          x += vel * dt;
          vel *= Math.pow(0.94, dt / 16);
        } else if (!dragging && !holdRef.current) x -= (speed() * dt) / 1000;
        x = ((x % setW) - setW) % setW; // keep x in (-setW, 0]
        el.style.transform = `translate3d(${x}px,0,0)`;
      }
      raf = requestAnimationFrame(frame);
    };
    const down = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      vel = 0;
      lastX = e.clientX;
      lastT = performance.now();
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      if (moved < 6 && moved + Math.abs(dx) >= 6) el.setPointerCapture?.(e.pointerId);
      moved += Math.abs(dx);
      x += dx;
      vel = dx / Math.max(1, now - lastT);
      lastX = e.clientX;
      lastT = now;
    };
    const up = () => {
      dragging = false;
    };
    const click = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(wrap);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("click", click, true);
    window.addEventListener("resize", measure);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("click", click, true);
      window.removeEventListener("resize", measure);
    };
  }, [motion, n]);

  return (
    <div
      ref={box}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocusCapture={() => setHold(true)}
      onBlurCapture={() => setHold(false)}
      className={
        motion
          ? "overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
          : "snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      }
    >
      <div
        ref={track}
        role={motion ? undefined : "list"}
        aria-label={motion ? undefined : "Recent work"}
        className="flex w-max touch-pan-y select-none gap-3 px-4 will-change-transform sm:px-8"
      >
        {list.map((t, i) => {
          const clone = i >= n;
          const lazy = clone || i >= EAGER;
          const shared = {
            ref: (el: HTMLElement | null) => {
              items.current[i] = el;
            },
            "aria-hidden": clone || undefined,
            inert: clone || undefined,
            role: motion ? undefined : "listitem",
          };
          if (t.kind === "proof")
            return (
              <div
                key={i}
                {...shared}
                className={`${BOX.proof} flex shrink-0 snap-center flex-col justify-between rounded-[28px] p-5 xl:p-6 ${t.tone === "lemon" ? "bg-[#fff4b0]" : "bg-panel"} text-ink`}
              >
                <p className="text-[16px] font-medium leading-snug text-ink/75">{t.label}</p>
                <p className="font-[family-name:var(--font-display)] text-[40px] font-black leading-none tracking-[-0.04em] xl:text-[48px]">
                  {t.big}
                </p>
              </div>
            );
          const wide = t.shape === "wide";
          const [w1, w2] = wide ? [440, 880] : [205, 410];
          const sizes = wide
            ? "(min-width: 1536px) 437px, (min-width: 1280px) 390px, (min-width: 768px) 359px, 312px"
            : "(min-width: 1536px) 202px, (min-width: 1280px) 180px, (min-width: 768px) 166px, 144px";
          return (
            <div key={i} {...shared} className={`${wide ? BOX.wide : BOX.portrait} shrink-0 snap-center overflow-hidden rounded-[28px]`} style={{ background: t.tone }}>
              <Link
                href={t.href}
                tabIndex={clone ? -1 : undefined}
                draggable={false}
                aria-label={`${t.name}, ${t.type}: view the case study`}
                className="group relative block size-full focus-visible:outline-offset-[-4px]"
              >
                {/* Pre-sized AVIF/WebP pair inside <picture> (not next/image, which would route through the optimizer). */}
                <picture>
                  <source type="image/avif" srcSet={`${t.img}-${w1}.avif ${w1}w, ${t.img}-${w2}.avif ${w2}w`} sizes={sizes} />
                  <img
                    src={`${t.img}-${w1}.webp`}
                    srcSet={`${t.img}-${w1}.webp ${w1}w, ${t.img}-${w2}.webp ${w2}w`}
                    sizes={sizes}
                    alt=""
                    width={w1}
                    height={wide ? 282 : 285}
                    loading={lazy ? "lazy" : undefined}
                    fetchPriority="low"
                    decoding="async"
                    draggable={false}
                    className="size-full object-cover transition-transform duration-[600ms] ease-[var(--ease-out)] group-hover:scale-[1.02] group-focus-visible:scale-[1.02] motion-reduce:transition-none"
                  />
                </picture>
                <span className="absolute bottom-3 left-3 max-w-[calc(100%-24px)] translate-y-1 truncate rounded-full bg-white px-3 py-1 text-[13px] font-bold text-ink opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
                  {t.name} <span className="font-normal text-muted">· {t.type}</span>
                </span>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
