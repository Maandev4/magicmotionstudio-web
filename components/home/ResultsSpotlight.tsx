"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export type SpotlightItem = {
  path: string;
  title: string;
  headline: string;
  story: string;
  metrics: { value: string; label: string }[];
  poster: string;
  preview: string;
  youtube?: string;
  quote?: { text: string; who: string; source: string };
  facts?: string[];
};

const MOTION = "(prefers-reduced-motion: no-preference)";
const DESKTOP = "(min-width: 1024px)";
const sub = (q: string) => (cb: () => void) => {
  const mq = window.matchMedia(q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useMq = (q: string) => useSyncExternalStore(sub(q), () => window.matchMedia(q).matches, () => false);

/** Count simple numbers ("210K+", "8", "3M+") up once; leave anything else ("1:06", "Ages 3–7") as is. */
function CountUp({ value, run }: { value: string; run: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);
  useEffect(() => {
    const m = value.match(/^(\d+(?:\.\d+)?)([KM]?)(\+?)$/);
    const el = ref.current;
    if (!m || !run || done.current || !el) return;
    done.current = true;
    const target = parseFloat(m[1]);
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 900);
      el.textContent = `${Math.round(target * (1 - Math.pow(1 - k, 3)))}${m[2]}${m[3]}`;
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // If interrupted, always land on the true value.
    return () => {
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value, run]);
  return <span ref={ref}>{value}</span>;
}

// "Work that did a job": Zelios-pattern results rows with a scroll spotlight (no pinning, no stacking).
export function ResultsSpotlight({ items, dim = true }: { items: SpotlightItem[]; dim?: boolean }) {
  const motion = useMq(MOTION);
  const desktop = useMq(DESKTOP);
  const rows = useRef<(HTMLElement | null)[]>([]);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(-1);
  const [seen, setSeen] = useState<Set<number>>(() => new Set());
  const [playing, setPlaying] = useState<number | null>(null);

  // Spotlight: the row crossing the middle band of the viewport is active.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  // Reveal once on entering the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = Number((e.target as HTMLElement).dataset.i);
          setSeen((s) => (s.has(i) ? s : new Set(s).add(i)));
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  // Only the active row's preview loop plays.
  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && motion) {
        if (!v.src) v.src = v.dataset.src!;
        v.play().catch(() => {});
      } else v.pause();
    });
  }, [active, motion]);

  const spot = dim && motion && desktop;
  return (
    <ol className="flex flex-col gap-12">
      {items.map((w, i) => {
        const lit = !spot || active === -1 || active === i;
        const shown = !motion || seen.has(i);
        const col = (k: number) => ({
          className: `transition-all duration-700 ease-[var(--ease-out)] ${shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`,
          style: { transitionDelay: shown && motion ? `${k * 80}ms` : "0ms" },
        });
        return (
          <li
            key={w.path}
            data-i={i}
            ref={(el) => {
              rows.current[i] = el;
            }}
            className="transition-[opacity,transform] duration-[400ms] ease-out"
            style={spot ? { opacity: lit ? 1 : 0.35, transform: `scale(${lit ? 1 : 0.98})` } : undefined}
          >
            <article className="grid gap-5 lg:grid-cols-[28fr_44fr_28fr] lg:items-stretch">
              <div {...col(0)}>
                <div className="flex h-full flex-col gap-3 py-1">
                  <h3 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.025em]">{w.headline}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{w.story}</p>
                  <dl className="mt-auto hidden grid-cols-2 gap-2.5 pt-4 lg:grid">
                    {w.metrics.map((m) => (
                      <div key={m.label} className="rounded-2xl border border-line-2 bg-panel p-4">
                        <dt className="text-[28px] font-semibold leading-none tracking-[-0.02em]">
                          <CountUp value={m.value} run={active === i && motion} />
                        </dt>
                        <dd className="mt-1.5 text-xs leading-snug text-faint">{m.label}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <div {...col(1)}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-line bg-ink lg:h-full lg:aspect-auto lg:min-h-[320px]">
                  {playing === i && w.youtube ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${w.youtube}?autoplay=1&rel=0`}
                      title={`${w.title} by Magic Motion Studio`}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 size-full"
                    />
                  ) : (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element -- poster under the loop */}
                      <img src={w.poster} alt={`${w.title}: ${w.headline}`} loading={i < 2 ? "eager" : "lazy"} decoding="async" className="absolute inset-0 size-full object-cover" />
                      {w.preview && (
                        <video
                          ref={(v) => {
                            vids.current[i] = v;
                          }}
                          data-src={w.preview}
                          muted
                          loop
                          playsInline
                          preload="none"
                          aria-hidden
                          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-0"}`}
                        />
                      )}
                      {w.youtube ? (
                        <button type="button" onClick={() => setPlaying(i)} aria-label={`Play ${w.title}`} className="absolute inset-0 flex items-center justify-center">
                          <span className="flex size-[72px] items-center justify-center rounded-full bg-paper/95 text-xl shadow-[0_10px_30px_rgb(0_0_0/0.15)] transition hover:scale-105">▶</span>
                        </button>
                      ) : (
                        <Link href={w.path} aria-label={`${w.title} case study`} className="absolute inset-0" />
                      )}
                    </>
                  )}
                </div>
              </div>
              <dl className="grid grid-cols-2 gap-2.5 lg:hidden">
                {w.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl border border-line-2 bg-panel p-4">
                    <dt className="text-2xl font-semibold leading-none">{m.value}</dt>
                    <dd className="mt-1.5 text-xs text-faint">{m.label}</dd>
                  </div>
                ))}
              </dl>
              <div {...col(2)}>
                <div
                  className="flex h-full flex-col gap-4 rounded-[20px] border border-line p-6"
                  style={{ background: "radial-gradient(120% 70% at 50% 118%, rgb(255 197 49 / .5), rgb(255 61 139 / .18) 45%, rgb(255 255 255 / 0) 75%), var(--color-panel)" }}
                >
                  <span className="text-xl font-semibold">{w.title}</span>
                  {w.quote ? (
                    <figure className="flex flex-col gap-3">
                      <blockquote className="text-[17px] leading-snug">{w.quote.text}</blockquote>
                      <figcaption className="text-[13px] text-muted">
                        {w.quote.who} · {w.quote.source}
                      </figcaption>
                    </figure>
                  ) : (
                    <div>
                      <p className="font-semibold">▶ Watch the film</p>
                      <ul className="mt-2 flex flex-col gap-1.5 text-[15px] text-muted">{w.facts?.slice(0, 2).map((f) => <li key={f}>· {f}</li>)}</ul>
                    </div>
                  )}
                  <Link href={w.path} className="mt-auto rounded-full bg-ink px-5 py-3.5 text-center text-[15px] font-semibold text-paper hover:bg-ink-2">
                    Read case study
                  </Link>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
