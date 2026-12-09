"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export type ReelService = {
  title: string;
  href: string;
  body: string;
  clip: string; // /video/{clip}-preview.mp4 + -poster.webp / -poster-sm.webp
  caption: string; // the real project shown
  tone: string; // poster colour fallback
};

const DESKTOP = "(min-width: 1024px)";
const calmNow = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const noSub = () => () => {};
const src = (c: string) => `/video/${c}-preview.mp4`;

// v5 Reel Selector: five service rows (tabs) + one sticky 16:10 stage (desktop); stacked rows with their own
// 16:9 poster on mobile. Only the active clip plays; the next one preloads once the section is near the viewport.
// Reduced motion / Save-Data: posters only.
export function ReelSelector({ items, heading, after }: { items: ReelService[]; heading: React.ReactNode; after?: React.ReactNode }) {
  const desktop = useSyncExternalStore(subscribe, () => window.matchMedia(DESKTOP).matches, () => false);
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);
  // Server snapshot = calm (posters only); the browser decides after hydration.
  const calm = useSyncExternalStore(noSub, calmNow, () => true);
  const root = useRef<HTMLElement>(null);
  const dv = useRef<(HTMLVideoElement | null)[]>([]); // desktop stage clips
  const mv = useRef<(HTMLVideoElement | null)[]>([]); // mobile row clips
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Desktop: play the active clip only, preload the next one; everything paused when the section is far away.
  useEffect(() => {
    if (!desktop || calm) return;
    mv.current.forEach((v) => v?.pause());
    dv.current.forEach((v, i) => {
      if (!v) return;
      if (near && i === active) {
        if (!v.getAttribute("src")) v.src = src(items[i].clip);
        v.play().catch(() => {});
      } else {
        v.pause();
        if (near && i === (active + 1) % items.length && !v.getAttribute("src")) {
          v.preload = "auto";
          v.src = src(items[i].clip);
        }
      }
    });
  }, [desktop, calm, near, active, items]);

  // Mobile: one clip at a time, the most visible row's.
  useEffect(() => {
    if (desktop || calm) return;
    dv.current.forEach((v) => v?.pause());
    const ratios = new Map<Element, number>();
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => ratios.set(e.target, e.isIntersecting ? e.intersectionRatio : 0));
        let best: Element | null = null;
        let r = 0.5;
        ratios.forEach((v, k) => v > r && ((best = k), (r = v)));
        mv.current.forEach((v, i) => {
          if (!v) return;
          if (v === best) {
            if (!v.getAttribute("src")) v.src = src(items[i].clip);
            v.play().catch(() => {});
          } else v.pause();
        });
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    mv.current.forEach((v) => v && io.observe(v));
    return () => io.disconnect();
  }, [desktop, calm, items]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + items.length) % items.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  const media = (s: ReelService, i: number, show: boolean, ratio: string, big: boolean) => (
    <div className={`relative overflow-hidden ${ratio}`} style={{ background: s.tone }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- poster frame under the clip */}
      <img
        src={`/video/${s.clip}-poster${big ? "" : "-sm"}.webp`}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
      <video
        ref={(el) => {
          (big ? dv : mv).current[i] = el;
        }}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${s.title}: ${s.caption}`}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ease-[var(--ease-out)] ${show ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );

  return (
    <section ref={root} id="services" className="bg-white text-ink">
      <div className="mx-auto max-w-[1200px] px-4 pb-8 pt-16 sm:px-8 lg:pb-6 lg:pt-20">
        {heading}
        {/* Both layouts are in the HTML (CSS picks one), so hydration never shifts layout; JS only drives playback. */}
        <div className="mt-14 hidden grid-cols-[minmax(0,4fr)_minmax(0,6fr)] gap-14 lg:grid">
            <div role="group" aria-label="Services" className="border-t border-line-3">
              {items.map((s, i) => {
                const on = i === active;
                return (
                  <div key={s.href} className="border-b border-line-3">
                    <button
                      ref={(el) => {
                        tabs.current[i] = el;
                      }}
                      id={`svc-tab-${i}`}
                      aria-pressed={on}
                      aria-controls="svc-stage"
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onKeyDown={(e) => onKey(e, i)}
                      className="flex w-full items-baseline gap-5 py-5 text-left"
                    >
                      <span className={`font-mono text-sm tabular-nums transition-colors duration-700 ${on ? "text-pink-ink" : "text-muted"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`text-[clamp(28px,2.8vw,40px)] font-semibold leading-tight tracking-[-0.03em] transition-colors duration-700 ${on ? "text-ink" : "text-ink/55"}`}
                      >
                        {s.title}
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out)] motion-reduce:transition-none ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-2 pl-11 text-[17px] text-muted">{s.body}</p>
                        <Link
                          href={s.href}
                          tabIndex={on ? 0 : -1}
                          className="ml-11 mb-5 inline-flex min-h-11 items-center gap-2 font-semibold text-ink hover:text-pink-ink"
                        >
                          Explore {s.title.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())} <span aria-hidden>→</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div>
              <div id="svc-stage" aria-live="polite" aria-labelledby={`svc-tab-${active}`} className="sticky top-[110px]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-line-3">
                  {items.map((s, i) => (
                    <div
                      key={s.href}
                      aria-hidden={i !== active}
                      className={`absolute inset-0 transition-opacity duration-700 ease-[var(--ease-out)] motion-reduce:transition-none ${i === active ? "opacity-100" : "opacity-0"}`}
                    >
                      {media(s, i, !calm, "size-full", true)}
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm text-muted">
                  <span className="text-ink">Now showing:</span> {items[active].caption}
                </p>
              </div>
            </div>
          </div>
          <ol className="mt-10 flex flex-col border-t border-line-3 lg:hidden">
            {items.map((s, i) => (
              <li key={s.href} className="border-b border-line-3 py-8">
                <div className="overflow-hidden rounded-[16px] border border-line-3">{media(s, i, !calm, "aspect-video", false)}</div>
                <p className="mt-2 text-[13px] text-muted">{s.caption}</p>
                <h3 className="mt-4 flex items-baseline gap-4 text-[28px] font-semibold tracking-[-0.03em]">
                  <span className="font-mono text-sm text-pink-ink">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h3>
                <p className="mt-2 text-[17px] text-muted">{s.body}</p>
                <Link href={s.href} className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-ink">
                  Explore {s.title.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ol>
        {after}
      </div>
    </section>
  );
}
