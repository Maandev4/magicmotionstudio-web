"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Clapperboard } from "lucide-react";

export type StoryScene = {
  badge: string;
  title: string;
  body: string;
  img?: string;
  alt?: string;
};

/**
 * Reusable Interactive Multi-Scene Storyboard Scrubber (Bitzer AG 8-scene arc, Homes by WestBay 8-step journey,
 * Dolan 8-scene visual storyboard with per-scene artwork).
 * Every scene stays mounted in the SSR DOM for 100% SEO parity.
 */
export function SceneStoryboardScrubber({
  scenes,
  label = "Scene Breakdown",
  accentNote,
}: {
  scenes: StoryScene[];
  label?: string;
  accentNote?: string;
}) {
  const [active, setActive] = useState(0);
  if (!scenes.length) return null;

  const cur = scenes[active];
  const hasArt = scenes.some((s) => s.img);
  const pct = ((active + 1) / scenes.length) * 100;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      {/* Left: Sticky kinetic scene monitor */}
      <div className="lg:col-span-5 lg:sticky lg:top-28">
        <div className="overflow-hidden rounded-[28px] border border-white/15 bg-[linear-gradient(155deg,#1d1d38_0%,#111126_100%)] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-lemon)]">
              <Clapperboard className="size-3.5" /> {label}
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/75">
              {String(active + 1).padStart(2, "0")} / {String(scenes.length).padStart(2, "0")}
            </span>
          </div>

          {hasArt && (
            <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-[18px] border border-white/15 bg-ink">
              {scenes.map((s, idx) =>
                s.img ? (
                  <div
                    key={s.img + idx}
                    aria-hidden={idx !== active}
                    className={`absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      idx === active ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- scene artwork */}
                    <img
                      src={s.img}
                      alt={s.alt ?? s.title}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  </div>
                ) : null,
              )}
            </div>
          )}

          <div className="mt-6 flex items-baseline gap-4">
            <span
              aria-hidden
              className="font-[family-name:var(--font-display)] text-[clamp(48px,5.4vw,76px)] font-black leading-none tracking-[-0.05em] text-[var(--color-lemon)] tabular-nums"
            >
              {String(active + 1).padStart(2, "0")}
            </span>
            {accentNote && (
              <span className="rounded-full bg-[#60a5f5]/15 px-3.5 py-1.5 font-[family-name:var(--font-display)] text-xs font-bold text-[#8cc2ff]">
                {accentNote}
              </span>
            )}
          </div>

          <p className="mt-4 font-[family-name:var(--font-display)] text-[26px] font-black leading-tight text-white">
            {cur.title}
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-white/80">{cur.body}</p>

          {/* Progress rail & Prev/Next controls */}
          <div className="mt-8">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[var(--color-lemon)] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setActive((i) => (i - 1 + scenes.length) % scenes.length)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/20 px-4 font-[family-name:var(--font-display)] text-sm font-bold text-white transition hover:border-[var(--color-lemon)] hover:text-[var(--color-lemon)]"
              >
                <ChevronLeft className="size-4" /> Prev
              </button>
              <button
                type="button"
                onClick={() => setActive((i) => (i + 1) % scenes.length)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--color-lemon)] px-5 font-[family-name:var(--font-display)] text-sm font-bold text-ink transition hover:brightness-95"
              >
                Next scene <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right: All scenes clickable list (100% in SSR DOM) */}
      <ol className="flex flex-col gap-3 lg:col-span-7">
        {scenes.map((s, idx) => {
          const on = idx === active;
          return (
            <li key={`${s.badge}-${s.title}-${idx}`}>
              <button
                type="button"
                onClick={() => setActive(idx)}
                aria-pressed={on}
                className={`group flex w-full items-start gap-5 rounded-[22px] border p-5 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)] sm:p-6 ${
                  on
                    ? "border-[var(--color-lemon)] bg-stage-2 shadow-[0_12px_36px_rgb(0_0_0/0.35)]"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                }`}
              >
                <span
                  className={`flex size-12 shrink-0 items-center justify-center rounded-2xl font-[family-name:var(--font-display)] text-base font-black tabular-nums transition-colors ${
                    on ? "bg-[var(--color-lemon)] text-ink" : "bg-white/10 text-white/80 group-hover:bg-white/15"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block font-mono text-xs text-white/50">{s.badge || `Scene 0${idx + 1}`}</span>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-[19px] font-bold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-on-stage-muted">{s.body}</p>
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
