"use client";

import { useEffect, useRef, useState } from "react";

const PLAY_EVENT = "mms:case-study-play";

/** Secondary outline pill CTA in the hero that scrolls to and launches the cinema stage. */
export function WatchFilmButton({
  label = "Watch the film",
  duration,
}: {
  label?: string;
  duration?: string;
}) {
  const handleClick = () => {
    const el = document.getElementById("hero-cinema");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.dispatchEvent(new CustomEvent(PLAY_EVENT));
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full border-2 border-white/75 bg-transparent pl-2.5 pr-7 font-[family-name:var(--font-display)] text-[17px] font-bold text-white transition duration-300 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-lemon)] min-[480px]:w-auto"
    >
      <span
        aria-hidden
        className="flex size-9 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none"
      >
        <svg viewBox="0 0 24 24" className="ml-0.5 size-3.5" fill="currentColor">
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
        </svg>
      </span>
      <span>{label}</span>
      {duration && <span className="text-sm font-normal text-white/65">{duration}</span>}
    </button>
  );
}

/**
 * Full-width cinematic 16:9 hero film stage.
 * - Uses pre-sized responsive WebP poster (480w / 1280w) for sub-2s mobile LCP.
 * - Hover plays muted preview loop lazily (skipped under reduced-motion & Save-Data).
 * - Click or WatchFilmButton launches full youtube-nocookie iframe or local MP4 with native controls.
 */
export function HeroVideoStage({
  title,
  youtube,
  preview,
  poster,
  posterSm,
  duration,
  vertical = false,
  captions,
  film,
  id = "hero-cinema",
  listenForPlay = true,
  lazy = false,
}: {
  title: string;
  youtube?: string;
  preview?: string;
  poster: string;
  posterSm?: string;
  duration?: string;
  vertical?: boolean;
  /** Full local film played on click (no hover loading); falls back to the preview loop when absent. */
  film?: string;
  /** WebVTT tracks for the local MP4 (standard case studies). */
  captions?: { src: string; lang: string; label: string; default?: boolean }[];
  /** Element id; a page with more than one film gives each its own. */
  id?: string;
  /** Only the hero film answers the "Watch the film" button. */
  listenForPlay?: boolean;
  /** Below-the-fold film: lazy poster, normal priority. */
  lazy?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const [hovering, setHovering] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!listenForPlay) return;
    const onPlay = () => setPlaying(true);
    window.addEventListener(PLAY_EVENT, onPlay);
    return () => window.removeEventListener(PLAY_EVENT, onPlay);
  }, [listenForPlay]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !preview || playing) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;

    if (hovering) {
      if (!v.getAttribute("src")) v.src = preview;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [hovering, preview, playing]);

  return (
    <div
      id={id}
      className={`relative mx-auto overflow-hidden rounded-[22px] border border-white/15 bg-stage-2 shadow-[0_32px_90px_rgb(0_0_0/0.55)] lg:rounded-[28px] ${
        vertical ? "aspect-[9/16] max-w-[420px]" : "aspect-video w-full"
      }`}
    >
      {playing ? (
        youtube ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={`${title} by Magic Motion Studio`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : film || preview ? (
          <video
            src={film ?? preview}
            controls
            autoPlay
            playsInline
            aria-label={`${title} film`}
            className="absolute inset-0 size-full object-cover"
          >
            {captions?.map((c) => (
              <track key={c.src} kind="captions" src={c.src} srcLang={c.lang} label={c.label} default={c.default} />
            ))}
          </video>
        ) : null
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
          aria-label={`Play ${title} film`}
          className="group relative block size-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-lemon)]"
        >
          {posterSm ? (
            <picture>
              <source media="(max-width: 639px)" srcSet={posterSm} />
              <img
                src={poster}
                alt=""
                width={1280}
                height={720}
                loading={lazy ? "lazy" : "eager"}
                fetchPriority={lazy ? "auto" : "high"}
                decoding="async"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </picture>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element -- above-the-fold cinema LCP poster */
            <img
              src={poster}
              alt=""
              width={1280}
              height={720}
              loading={lazy ? "lazy" : "eager"}
              fetchPriority={lazy ? "auto" : "high"}
              decoding="async"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          )}
          {preview && (
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden
              className={`pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:hidden ${
                hovering ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
          {/* Subtle bottom gradient for caption legibility */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(13_13_30/0)_45%,rgb(13_13_30/0.65)_100%)] transition-opacity duration-500 group-hover:opacity-80"
          />
          {/* Centre magnetic play medallion */}
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-lemon)] text-ink shadow-[0_14px_40px_rgb(0_0_0/0.35)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transition-none sm:size-24"
          >
            <svg viewBox="0 0 24 24" className="ml-1 size-8 sm:size-9" fill="currentColor">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
            </svg>
          </span>
          {/* Bottom cinema bar */}
          <span className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-end gap-3 sm:inset-x-6 sm:bottom-5 sm:justify-between">
            <span className="hidden items-center gap-2 rounded-full bg-ink/80 px-4 py-2 font-[family-name:var(--font-display)] text-sm font-bold text-white backdrop-blur-md sm:inline-flex">
              <span aria-hidden className="size-2 rounded-full bg-[var(--color-lemon)]" />
              Play full film
            </span>
            {duration && (
              <span className="whitespace-nowrap rounded-full border border-white/20 bg-ink/80 px-3 py-1 font-mono text-xs font-semibold text-white/90 backdrop-blur-md sm:px-3.5 sm:py-1.5">
                {duration}
              </span>
            )}
          </span>
        </button>
      )}
    </div>
  );
}
