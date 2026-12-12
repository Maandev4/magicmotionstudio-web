"use client";

import { revisionsLine } from "@/lib/pricing";
import site from "@/content/site.json";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const MOTION = "(prefers-reduced-motion: no-preference)";
const subMq = (cb: () => void) => {
  const mq = window.matchMedia(MOTION);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** true once the element has scrolled into view (always true for reduced motion: final state shown). */
function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const motion = useSyncExternalStore(
    subMq,
    () => window.matchMedia(MOTION).matches,
    () => true,
  );
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !motion) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setSeen(true), io.disconnect()),
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [motion]);
  return [ref, seen || !motion, motion] as const;
}

function CountUp({
  to,
  suffix = "",
  decimals = 0,
  run,
}: {
  to: number;
  suffix?: string;
  decimals?: number;
  run: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!run || !el) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100);
      el.textContent =
        (to * (1 - Math.pow(1 - k, 3))).toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }) + suffix;
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to, suffix, decimals]);
  return (
    <span ref={ref}>
      {to.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }) + suffix}
    </span>
  );
}

const Tile = ({
  className = "",
  glow = false,
  children,
}: {
  className?: string;
  glow?: boolean;
  children: React.ReactNode;
}) => (
  <div
    className={`relative overflow-hidden rounded-[20px] border border-line p-6 ${className}`}
    style={{
      background: glow
        ? "radial-gradient(110% 70% at 50% 120%, rgb(255 197 49 / .5), rgb(255 61 139 / .18) 45%, rgb(255 255 255 / 0) 75%), var(--color-paper)"
        : "var(--color-panel)",
    }}
  >
    {children}
  </div>
);
const TileTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.015em]">
    {children}
  </h3>
);

// "Why teams pick us": animated bento grid. Each tile animates once on scroll-in; reduced motion = final state.
export function WhyBento({ heading }: { heading: React.ReactNode }) {
  const [ref, go, motion] = useInView<HTMLDivElement>();
  const [frame, setFrame] = useState(0);
  // Toon Boom tile: alternate animatic board ↔ final frame of the same shot (SC005).
  useEffect(() => {
    if (!go || !motion) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % 2), 1600);
    return () => clearInterval(id);
  }, [go, motion]);
  const finalShown = !motion || frame === 1;
  // Script tile: the line types out once, ending on the highlighted call to action.
  const lead = "Explain it in 60 seconds. Then one ask: ";
  const ask = "Start your free trial.";
  const full = lead + ask;
  const [chars, setChars] = useState(0);
  useEffect(() => {
    if (!go || !motion) return;
    const id = setInterval(
      () =>
        setChars((c) => (c >= full.length ? (clearInterval(id), c) : c + 1)),
      38,
    );
    return () => clearInterval(id);
  }, [go, motion, full.length]);
  const shown = motion ? chars : full.length;
  return (
    <div ref={ref}>
      {heading}
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* 2×2: Built in Toon Boom Harmony */}
        <Tile className="md:col-span-2 lg:row-span-2" glow>
          <TileTitle>Built in Toon Boom Harmony</TileTitle>
          <p className="mt-1 text-[15px] text-muted">
            Animatic to final frame, shot by shot. BitBrawl, scene 005.
          </p>
          <div className="relative mt-5 aspect-video overflow-hidden rounded-[14px] border border-line bg-ink">
            {/* eslint-disable-next-line @next/next/no-img-element -- process frame */}
            <img
              src="/work-assets/bitbrawl-process/2-colour-board.webp"
              alt="BitBrawl scene 005: animatic colour board"
              loading="lazy"
              className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${finalShown ? "opacity-0" : "opacity-100"}`}
            />
            {/* eslint-disable-next-line @next/next/no-img-element -- process frame */}
            <img
              src="/work-assets/bitbrawl-process/3-final.webp"
              alt="BitBrawl scene 005: final frame"
              loading="lazy"
              className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${finalShown ? "opacity-100" : "opacity-0"}`}
            />
            <span className="absolute left-3 top-3 rounded-full bg-paper/95 px-3 py-1 text-[13px] font-semibold tabular-nums">
              SC005 · {finalShown ? "Final" : "Animatic"}
            </span>
          </div>
          <ol className="mt-4 flex gap-2 text-[13px]">
            {["Animatic", "Final"].map((s, i) => (
              <li
                key={s}
                className={`rounded-full border px-3 py-1 transition-colors ${(i === 1) === finalShown ? "border-ink bg-ink text-paper" : "border-line-2 text-faint"}`}
              >
                {i + 1}. {s}
              </li>
            ))}
          </ol>
        </Tile>

        <Tile>
          <TileTitle>You own every file</TileTitle>
          <p className="mt-1 text-[15px] text-muted">
            Source files, rigs and stems. No licensing fees.
          </p>
          {/* Chips fan out in a wrapping row (never stacked on top of each other, readable at any width). */}
          <ul className="mt-6 flex flex-wrap gap-2">
            {["MP4", "PRJ", "PSD", "WAV", "Rigs"].map((f, i) => (
              <li
                key={f}
                className="rounded-xl border border-line-2 bg-paper px-3 py-2 text-sm font-semibold shadow-[0_6px_16px_rgb(18_18_20/0.08)] transition duration-700 ease-[var(--ease-out)] motion-reduce:transition-none"
                style={{
                  opacity: go ? 1 : 0,
                  transform: `translateY(${go ? 0 : 8}px) rotate(${go ? (i - 2) * 3 : 0}deg)`,
                  transitionDelay: `${i * 60}ms`,
                }}
              >
                {f}
              </li>
            ))}
          </ul>
        </Tile>

        <Tile>
          <TileTitle>3–4 weeks, brief to final</TileTitle>
          <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-yellow transition-[width] duration-[1400ms] ease-[var(--ease-out)]"
              style={{ width: go ? "100%" : "0%" }}
            />
          </div>
          <ol className="mt-2 flex justify-between text-[13px] text-muted">
            {["Week 1", "Week 2", "Week 3", "Week 4"].map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ol>
        </Tile>

        <Tile className="lg:col-span-2">
          <TileTitle>Revisions at every stage</TileTitle>
          <ol className="mt-5 grid grid-cols-4 gap-2">
            {["Script", "Storyboard", "Animation", "Final"].map((s, i) => (
              <li
                key={s}
                className="flex flex-col items-center gap-2 text-center text-[13px]"
              >
                <span
                  aria-hidden
                  className={`flex size-9 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors duration-500 ${go ? "border-pink-ink bg-pink-ink text-paper" : "border-line-3 text-transparent"}`}
                  style={{ transitionDelay: `${i * 250}ms` }}
                >
                  ✓
                </span>
                {s}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted">
            {revisionsLine} at each stage, by plan.
          </p>
        </Tile>

        <Tile className="lg:col-span-2" glow>
          <TileTitle>Scripts built for one action</TileTitle>
          <p className="mt-4 min-h-[3.2em] text-[21px] font-medium leading-snug">
            <span className="sr-only">{full}</span>
            <span aria-hidden>
              {lead.slice(0, Math.min(shown, lead.length))}
              {shown > lead.length && (
                <mark className="rounded bg-yellow px-1 font-sans font-semibold not-italic text-ink">
                  {ask.slice(0, shown - lead.length)}
                </mark>
              )}
              {motion && shown < full.length && (
                <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[3px] animate-pulse bg-ink" />
              )}
            </span>
          </p>
          <p className="mt-6 text-sm text-muted">
            One audience · one message · one next step.
          </p>
        </Tile>

        <Tile className="lg:col-span-2">
          <TileTitle>Anime + explainer specialists</TileTitle>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              {
                src: "/video/bitbrawl-final-preview-sm.mp4",
                poster: "/video/bitbrawl-final-poster-sm.webp",
                label: "Anime · BitBrawl",
              },
              {
                src: "/video/Video-05_Software-Development_V3-preview-sm.mp4",
                poster:
                  "/video/Video-05_Software-Development_V3-poster-sm.webp",
                label: "Explainer · Enter Tech",
              },
            ].map((v) => (
              <figure key={v.src}>
                <div className="relative aspect-video overflow-hidden rounded-[12px] border border-line bg-ink">
                  {go && motion ? (
                    <video
                      src={v.src}
                      poster={v.poster}
                      muted
                      loop
                      autoPlay
                      playsInline
                      aria-hidden
                      className="absolute inset-0 size-full object-cover"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element -- poster until scrolled in
                    <img
                      src={v.poster}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover"
                    />
                  )}
                </div>
                <figcaption className="mt-1.5 text-[13px] text-muted">
                  {v.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </Tile>
      </div>

      {/* Stat strip: counts up once. */}
      <dl className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { to: 1000, suffix: "+", label: "videos delivered" },
          { to: Number(site.rating.value), suffix: "", decimals: 1, label: site.rating.label },
          { to: 20, suffix: "+", label: "voiceover languages" },
          { to: 3, suffix: "M+", label: "views across client videos" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-[20px] border border-line bg-paper p-5"
          >
            <dt className="text-[34px] font-semibold leading-none tracking-[-0.03em]">
              <CountUp
                to={s.to}
                suffix={s.suffix}
                decimals={s.decimals}
                run={go && motion}
              />
              {s.label === "on Google" && (
                <span aria-hidden className="ml-1 text-star">
                  ★
                </span>
              )}
            </dt>
            <dd className="mt-1.5 text-sm text-muted">{s.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
