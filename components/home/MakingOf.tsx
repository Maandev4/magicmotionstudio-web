"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY =
  "(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)";
const sub = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export type Step = { n: string; week: string; title: string; caption: string; scene?: number };

export const STEPS: Step[] = [
  {
    n: "01",
    week: "WK 1",
    title: "Strategy call",
    caption: "We find the one thing your audience must remember.",
  },
  {
    n: "02",
    week: "WK 1–2",
    title: "Script + storyboard",
    caption: "Every word and frame approved before we animate.",
  },
  {
    n: "03",
    week: "WK 2–3",
    title: "Animation + voice",
    caption: "Your story gets motion, color and a pro US voice.",
  },
  {
    n: "04",
    week: "WK 3–4",
    title: "Delivery",
    caption: "Final cut in every format you need, revisions included.",
  },
];

/** The "monitor": one real Hyper shot (rainy alley) evolving from brief to final. */
function Monitor({
  step,
  playing,
  only = false,
}: {
  step: number;
  playing: boolean;
  only?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [waveActive, setWaveActive] = useState(false);
  // Only run the 48-bar CSS waveform animation while scene 03 is actually visible in the viewport.
  useEffect(() => {
    const el = box.current;
    if (!el || step !== 2) return;
    const io = new IntersectionObserver(([e]) => setWaveActive(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, [step]);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const calm =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (step !== 3 || !playing || calm) {
      v.pause();
      return;
    }
    // Load + play only while on screen (the stacked mobile view mounts every monitor at once).
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.src) v.src = v.dataset.src!;
        v.play().catch(() => {});
      } else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [step, playing]);
  const layer = (i: number) =>
    `absolute inset-0 transition-opacity duration-700 ${step === i ? "opacity-100" : "opacity-0"}`;
  // Stacked (mobile) monitors render only their own scene; the pinned monitor renders all four for crossfades.
  const show = (i: number) => !only || step === i;
  return (
    <div ref={box} className="relative aspect-video overflow-hidden rounded-[18px] border-[6px] border-ink bg-ink shadow-[0_30px_80px_rgb(18_18_20/0.25)]">
      {/* 01 brief: sticky note on paper (studio UI, not a client document) */}
      {show(0) && (
        <div
          className={layer(0)}
          style={{
            background:
              "repeating-linear-gradient(0deg, #fbfaf6 0 27px, #ece9e0 27px 28px)",
          }}
        >
          <div className="absolute left-[12%] top-[16%] w-[42%] -rotate-3 rounded-sm bg-yellow p-5 shadow-[0_12px_24px_rgb(0_0_0/0.15)]">
            <p className="font-serif text-[clamp(16px,1.6vw,24px)] italic leading-snug text-ink">
              One message.
              <br />
              One feeling.
              <br />
              One next step.
            </p>
          </div>
          <svg
            aria-hidden
            viewBox="0 0 400 60"
            className="absolute bottom-[18%] left-[14%] w-[60%] text-ink/70"
          >
            <path
              d="M5 40 C 60 5, 110 55, 170 25 S 280 10, 330 35 S 380 45, 395 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
      {/* 02 storyboard: the real animatic frame */}
      {show(1) && (
        // eslint-disable-next-line @next/next/no-img-element -- small pre-sized webp inside an animated monitor; next/image adds a wrapper that breaks the crossfade layers
        <img
          src="/work-assets/making-of/02-storyboard.webp"
          alt="Storyboard: car arrives in a rainy alley (Hyper, animatic)"
          loading="lazy"
          className={`${layer(1)} size-full object-cover`}
        />
      )}
      {/* 03 colour: painted background + voice waveform (bars animate only while this scene is shown) */}
      {show(2) && (
        <div className={layer(2)}>
          {/* eslint-disable-next-line @next/next/no-img-element -- process frame */}
          <img
            src="/work-assets/making-of/03-colour.webp"
            alt="Painted background of the same alley"
            loading="lazy"
            className="size-full object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-x-[8%] bottom-[8%] flex h-12 items-end gap-[3px] rounded-xl bg-ink/60 px-3 py-2 backdrop-blur"
          >
            {Array.from({ length: 48 }, (_, i) => (
              <span
                key={i}
                className={`w-full rounded-full bg-yellow ${step === 2 && waveActive ? "motion-safe:animate-[wave_1.1s_ease-in-out_infinite]" : ""}`}
                style={{
                  height: `${25 + ((i * 37) % 70)}%`,
                  animationDelay: `${(i % 12) * 70}ms`,
                }}
              />
            ))}
          </div>
        </div>
      )}
      {/* 04 final: muted 7 s loop + delivery chip */}
      {show(3) && (
        <div className={layer(3)}>
          {/* Poster as a lazy image under the video (a video poster attribute would load eagerly). */}
          {/* eslint-disable-next-line @next/next/no-img-element -- poster frame */}
          <img
            src="/video/hyper-ep02-poster-sm.webp"
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
          <video
            ref={video}
            data-src="/video/hyper-ep02-preview.mp4"
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            className="relative size-full object-cover"
          />
          <span className="absolute bottom-4 right-4 rounded-full bg-paper px-3 py-1.5 text-[13px] font-semibold">
            Final_cut_v1.mp4 ✓
          </span>
        </div>
      )}
      <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[13px] text-paper">
        {
          [
            "Brief",
            "Storyboard",
            "Background painted · voice recorded",
            "Final",
          ][step]
        }
      </span>
    </div>
  );
}

// "The making of your film": pinned scroll story (desktop, 150vh ≈ 1,350px at 900px tall) through the 4 steps; stacked scenes on mobile / reduced motion.
export function MakingOf({
  heading,
  cta,
  steps = STEPS,
}: {
  heading: React.ReactNode;
  cta: React.ReactNode;
  steps?: Step[];
}) {
  // Pages with more than 4 steps map each step onto one of the 4 monitor scenes.
  const scene = (i: number) => steps[i].scene ?? i;
  const pinned = useSyncExternalStore(
    sub,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const s = section.current;
      const st = stage.current;
      if (!s || !st) return;
      // Progress over the pinned distance: the stage sticks under the header (88px) for the spacer's height.
      const p = Math.min(
        0.999,
        Math.max(0, (88 - s.getBoundingClientRect().top) / Math.max(1, s.offsetHeight - st.offsetHeight)),
      );
      const i = Math.floor(p * steps.length);
      setStep((prev) => (prev === i ? prev : i));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [pinned, steps.length]);

  const list = (
    <ol className={pinned ? "sr-only" : "mt-10 flex flex-col gap-14"}>
      {steps.map((s, i) => (
        <li key={s.n}>
          {!pinned && (
            <div className="mb-5">
              <Monitor step={scene(i)} playing only />
            </div>
          )}
          <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-ink">
            Scene {s.n} · {s.week}
          </p>
          <h3 className="mt-1 text-[28px] !font-black tracking-[-0.025em]">
            {s.title}
          </h3>
          <p className="mt-1 text-[17px] text-muted">{s.caption}</p>
        </li>
      ))}
    </ol>
  );

  if (!pinned)
    return (
      <section className="mx-auto max-w-[1200px] px-4 pb-[72px] pt-8 [contain-intrinsic-size:auto_1600px] [content-visibility:auto] sm:px-8 lg:pb-[120px] lg:pt-10">
        {heading}
        {list}
        <div className="mt-12">{cta}</div>
      </section>
    );

  const s = steps[step];
  return (
    // Pinned stage is only as tall as its content (owner 2026-11-19: no white band under the last scene on tall screens).
    // It sticks under the fixed header while the 60vh spacer scrolls past, then the next section follows directly.
    <section ref={section} className="relative">
      <div ref={stage} className="sticky top-[88px] flex items-start pb-10 pt-4">
        <div className="mx-auto w-full max-w-[1200px] px-8">
          {heading}
          {/* Film-strip progress: 01–04, WK 1 → WK 4 */}
          <div aria-hidden className="mt-8 flex items-center gap-4">
            <span className="font-[family-name:var(--font-display)] text-[14px] font-bold text-ink">WK 1</span>
            <ol className="flex flex-1 gap-1.5 rounded-full border-2 border-ink bg-white p-1.5">
              {steps.map((x, i) => (
                <li
                  key={x.n}
                  className={`flex-1 rounded-full py-1.5 text-center font-[family-name:var(--font-display)] text-[14px] font-black transition-colors duration-500 ${i === step ? "bg-ink text-white" : i < step ? "bg-[#fff259] text-ink" : "bg-white text-ink/70"}`}
                >
                  {x.n}
                </li>
              ))}
            </ol>
            <span className="font-[family-name:var(--font-display)] text-[14px] font-bold text-ink">WK 4</span>
          </div>
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div aria-live="polite">
              <p className="font-[family-name:var(--font-display)] text-[clamp(56px,7vw,104px)] font-black leading-none tracking-[-0.045em]">
                Scene{" "}
                <span className="font-serif text-ink">
                  {s.n}
                </span>
              </p>
              <h3 className="mt-5 text-[30px] !font-black tracking-[-0.025em]">
                {s.title}
              </h3>
              <p className="mt-2 max-w-[36ch] text-lg text-muted">
                {s.caption}
              </p>
              <p className="mt-4 font-[family-name:var(--font-display)] text-[15px] font-bold text-muted">{s.week}</p>
              <div className="mt-8">{cta}</div>
            </div>
            <Monitor step={scene(step)} playing />
          </div>
          {list}
        </div>
      </div>
      <div aria-hidden className="h-[60vh]" />
    </section>
  );
}
