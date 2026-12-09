"use client";

import { useState } from "react";
import { Play, Tv } from "lucide-react";

export type EpisodeItem = {
  badge: string;
  title: string;
  body: string;
  poster?: string;
  preview?: string;
  duration?: string;
};

/**
 * Interactive 7-Episode IT Career Reel Explorer for Enter Tech (INCO Academy).
 * Click any career track to preview its real animated episode right on the dark stage.
 * All 7 episodes and descriptions remain visible in the SSR DOM for 100% SEO parity.
 */
export function EnterTechStory({ episodes }: { episodes: EpisodeItem[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  if (!episodes.length) return null;
  const cur = episodes[active];

  const select = (idx: number) => {
    setActive(idx);
    setPlaying(false);
  };

  return (
    <div className="space-y-8">
      {/* Interactive Episode Player Stage */}
      <div className="grid items-center gap-8 overflow-hidden rounded-[28px] border border-white/15 bg-stage-2 p-5 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="relative aspect-video w-full overflow-hidden rounded-[20px] border border-white/15 bg-ink">
            {playing && cur.preview ? (
              <video
                key={cur.preview}
                src={cur.preview}
                controls
                autoPlay
                playsInline
                aria-label={`Enter Tech: ${cur.title}`}
                className="absolute inset-0 size-full object-cover"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`Play ${cur.title} episode preview`}
                className="group relative block size-full cursor-pointer"
              >
                {cur.poster && (
                  /* eslint-disable-next-line @next/next/no-img-element -- episode poster */
                  <img
                    src={cur.poster}
                    alt={`Enter Tech: ${cur.title}`}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
                <span
                  aria-hidden
                  className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-lemon)] text-ink shadow-xl transition-transform duration-300 group-hover:scale-110 sm:size-20"
                >
                  <Play className="ml-1 size-7 fill-current" />
                </span>
                {cur.duration && (
                  <span className="absolute bottom-3.5 right-3.5 rounded-full bg-ink/85 px-3 py-1 font-mono text-xs font-semibold text-white">
                    {cur.duration}
                  </span>
                )}
              </button>
            )}
          </div>
        </div>

        <div aria-live="polite" className="lg:col-span-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-lemon)] px-3.5 py-1 font-[family-name:var(--font-display)] text-xs font-black uppercase text-ink">
            <Tv className="size-3.5" /> {cur.badge}
          </span>
          <p className="mt-4 font-[family-name:var(--font-display)] text-[clamp(26px,2.8vw,36px)] font-black leading-tight text-white">
            {cur.title}
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-white/80">{cur.body}</p>
          {cur.preview && !playing && (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-white/70 px-6 font-[family-name:var(--font-display)] text-sm font-bold text-white transition hover:border-[var(--color-lemon)] hover:bg-[var(--color-lemon)] hover:text-ink"
            >
              <Play className="size-4 fill-current" /> Play episode clip
            </button>
          )}
        </div>
      </div>

      {/* All 7 IT Career Path Cards (clickable to load episode, 100% in SSR DOM) */}
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {episodes.map((ep, idx) => {
          const on = idx === active;
          return (
            <li key={ep.title}>
              <button
                type="button"
                onClick={() => select(idx)}
                aria-pressed={on}
                className={`group flex h-full w-full flex-col rounded-[22px] border p-6 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)] ${
                  on
                    ? "border-[var(--color-lemon)] bg-stage-2 shadow-[0_14px_36px_rgb(0_0_0/0.35)]"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
                      on ? "bg-[var(--color-lemon)] text-ink" : "bg-white/10 text-white/75"
                    }`}
                  >
                    {ep.badge}
                  </span>
                  {ep.duration && <span className="font-mono text-xs text-white/50">{ep.duration}</span>}
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-[20px] font-black text-white">
                  {ep.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-on-stage-muted">{ep.body}</p>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
