"use client";

import { useState } from "react";
import { Play, SlidersHorizontal, Sparkles } from "lucide-react";

type Fighter = {
  id: string;
  name: string;
  role: string;
  views: string;
  img: string;
  alt: string;
  note: string;
};

const FIGHTERS: Fighter[] = [
  {
    id: "nedunia",
    name: "Nedunia Leader",
    role: "The Warrior",
    views: "Front · Side · Back",
    img: "/wp-content/uploads/2026/06/character-nedunia-turnaround.png",
    alt: "Nedunia Leader Turnaround",
    note: "Lead combatant designed for crisp silhouette readability across high-speed dodges, aerial arcs, and close-up impacts.",
  },
  {
    id: "ghule",
    name: "Ghule Leader",
    role: "The Adversary",
    views: "Front · Side · Back",
    img: "/wp-content/uploads/2026/06/character-ghule-turnaround.png",
    alt: "Ghule Leader Turnaround",
    note: "Heavy alien bruiser armed with a battle axe — built with exaggerated mass and shoulder weight to sell every swing.",
  },
  {
    id: "punk",
    name: "Punk Leader",
    role: "Arena Fighter",
    views: "Front · Side · Back",
    img: "/wp-content/uploads/2026/06/character-punk-turnaround.png",
    alt: "Punk Leader Turnaround",
    note: "Third full turnaround sheet establishing the arena cast's shared proportions, lighting planes, and line weight.",
  },
];

/**
 * Interactive Fighter Turnaround Showcase (Act 4a for BitBrawl).
 * All 3 fighter images remain mounted in the SSR DOM for SEO parity while users interactively inspect each turnaround.
 */
export function BitBrawlFighters() {
  const [active, setActive] = useState(0);
  const f = FIGHTERS[active];

  return (
    <div className="space-y-8">
      {/* Interactive Fighter Selector Tabs */}
      <div className="grid gap-3 sm:grid-cols-3" role="tablist" aria-label="BitBrawl fighters">
        {FIGHTERS.map((item, idx) => {
          const on = idx === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(idx)}
              className={`group flex items-center justify-between gap-4 rounded-[20px] border p-5 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)] ${
                on
                  ? "border-[var(--color-lemon)] bg-stage-2 text-white shadow-[0_14px_36px_rgb(0_0_0/0.35)]"
                  : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/30 hover:text-white"
              }`}
            >
              <div>
                <p className={`font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.09em] ${on ? "text-[var(--color-lemon)]" : "text-white/50"}`}>
                  {item.role}
                </p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-[20px] font-black leading-tight text-white">
                  {item.name}
                </p>
                <p className="mt-1 font-mono text-[11px] text-white/55">{item.views}</p>
              </div>
              <span
                aria-hidden
                className={`flex size-9 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors ${
                  on ? "bg-[var(--color-lemon)] text-ink" : "bg-white/10 text-white/70"
                }`}
              >
                0{idx + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stage Turnaround Viewer (all 3 images stay in SSR DOM, crossfading cleanly) */}
      <div className="overflow-hidden rounded-[28px] border border-white/15 bg-[radial-gradient(circle_at_50%_40%,#242442_0%,#121226_75%)] p-5 sm:p-8">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] bg-white">
          {FIGHTERS.map((item, idx) => (
            <div
              key={item.id}
              aria-hidden={idx !== active}
              className={`absolute inset-0 flex items-center justify-center p-4 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:p-6 ${
                idx === active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- exact src/alt preserved for SEO parity */}
              <img
                src={item.img}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="font-[family-name:var(--font-display)] text-lg font-black text-white">
              {f.name} <span className="font-normal text-white/50">·</span>{" "}
              <span className="text-[var(--color-lemon)]">{f.role}</span>
            </p>
            <p className="mt-1 max-w-[66ch] text-[15px] leading-relaxed text-on-stage-muted">{f.note}</p>
          </div>
          <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-white/80">
            Front · Side · Back
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Animatic -> Final Comparison Scrubber + Video Switcher (Act 4b for BitBrawl).
 * Lets visitors drag/scrub directly between the raw blocked animatic and the finished full-color fight scene,
 * or play either full cut inline.
 */
export function BitBrawlAnimaticCompare() {
  const [split, setSplit] = useState(50);
  const [mode, setMode] = useState<"compare" | "animatic" | "final">("compare");

  return (
    <div className="space-y-6">
      {/* Mode selector bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex flex-wrap gap-2 rounded-full border border-white/15 bg-stage-2 p-1.5">
          {(
            [
              ["compare", "Wipe compare"],
              ["animatic", "Watch Animatic (1:10)"],
              ["final", "Watch Final Cut (1:15)"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 font-[family-name:var(--font-display)] text-sm font-bold transition ${
                mode === id ? "bg-[var(--color-lemon)] text-ink" : "text-white/80 hover:text-white"
              }`}
            >
              {id === "compare" ? <SlidersHorizontal className="size-4" /> : <Play className="size-3.5 fill-current" />}
              {label}
            </button>
          ))}
        </div>
        {mode === "compare" && (
          <p className="inline-flex items-center gap-2 text-sm text-on-stage-muted">
            <Sparkles className="size-4 text-[var(--color-lemon)]" /> Drag slider to scrub Animatic → Final
          </p>
        )}
      </div>

      {/* Interactive stage */}
      <div className="relative aspect-video w-full overflow-hidden rounded-[24px] border border-white/15 bg-black shadow-[0_24px_70px_rgb(0_0_0/0.45)]">
        {mode === "compare" ? (
          <>
            {/* Base layer: Final full-color animation */}
            {/* eslint-disable-next-line @next/next/no-img-element -- final frame */}
            <img
              src="/video/bitbrawl-final-poster.webp"
              alt="BitBrawl final rendered fight animation frame"
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover"
            />
            {/* Clipped overlay: Animatic rough blueprint */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- animatic frame */}
              <img
                src="/video/bitbrawl-animatic-poster.webp"
                alt="BitBrawl animatic rough timing blueprint frame"
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            </div>

            {/* Vertical divider line & draggable handle visual */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[var(--color-lemon)] shadow-[0_0_16px_rgba(255,242,89,0.75)]"
              style={{ left: `${split}%` }}
            >
              <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-[var(--color-lemon)] font-[family-name:var(--font-display)] text-xs font-black text-ink shadow-xl">
                ↔
              </span>
            </div>

            {/* Corner labels */}
            <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-ink/85 px-3.5 py-1.5 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.08em] text-white backdrop-blur-md">
              Animatic
            </span>
            <span className="pointer-events-none absolute right-4 top-4 z-10 rounded-full bg-[var(--color-lemon)] px-3.5 py-1.5 font-[family-name:var(--font-display)] text-xs font-black uppercase tracking-[0.08em] text-ink">
              Final 2D
            </span>

            {/* Full-area accessible range scrubber */}
            <input
              type="range"
              min={5}
              max={95}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              aria-label="Compare BitBrawl animatic and final animation"
              className="absolute inset-0 z-20 size-full cursor-ew-resize opacity-0"
            />
          </>
        ) : mode === "animatic" ? (
          <iframe
            src="https://www.youtube-nocookie.com/embed/IwPVCMxkSd4?autoplay=1&rel=0&modestbranding=1&playsinline=1"
            title="BitBrawl Animatic"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <iframe
            src="https://www.youtube-nocookie.com/embed/mxRJSxHpsD4?autoplay=1&rel=0&modestbranding=1&playsinline=1"
            title="BitBrawl Final Animation"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        )}
      </div>
    </div>
  );
}
