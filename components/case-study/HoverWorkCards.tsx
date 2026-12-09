"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type RelatedCardItem = {
  path: string;
  title: string;
  tags: string[];
  summary: string;
  poster: string;
  preview?: string;
  duration?: string;
};

function HoverCard({ item }: { item: RelatedCardItem }) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !item.preview) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;

    if (hovered) {
      if (!v.getAttribute("src")) v.src = item.preview;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [hovered, item.preview]);

  return (
    <Link
      href={item.path}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="group flex flex-col overflow-hidden rounded-[24px] border border-white/15 bg-stage-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[var(--color-lemon)]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-lemon)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-ink">
        {/* eslint-disable-next-line @next/next/no-img-element -- lazy related video poster */}
        <img
          src={item.poster}
          alt={item.title}
          width={640}
          height={360}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        {item.preview && (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            className={`pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:hidden ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(13_13_30/0)_45%,rgb(13_13_30/0.72)_100%)]"
        />
        {item.tags.length > 0 && (
          <span className="absolute left-3.5 top-3.5 rounded-full bg-ink/80 px-3 py-1 font-[family-name:var(--font-display)] text-xs font-bold text-[var(--color-lemon)] backdrop-blur-md">
            {item.tags.join(" · ")}
          </span>
        )}
        {item.preview && (
          <span
            aria-hidden
            className={`absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 font-[family-name:var(--font-display)] text-xs font-bold text-ink transition-opacity duration-300 ${
              hovered ? "opacity-0" : "opacity-100"
            }`}
          >
            ▶ Preview
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-[family-name:var(--font-display)] text-[22px] font-black leading-tight text-white transition-colors group-hover:text-[var(--color-lemon)]">
            {item.title}
          </h3>
          <span
            aria-hidden
            className="text-lg font-bold text-white/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[var(--color-lemon)]"
          >
            →
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-on-stage-muted">{item.summary}</p>
      </div>
    </Link>
  );
}

/** Related case studies rendered as hover-play video cards on a dark stage. */
export function HoverWorkCards({ items }: { items: RelatedCardItem[] }) {
  if (!items.length) return null;
  return (
    <ul className={`grid gap-6 ${items.length === 2 ? "sm:grid-cols-2" : "md:grid-cols-3"}`}>
      {items.map((item) => (
        <li key={item.path}>
          <HoverCard item={item} />
        </li>
      ))}
    </ul>
  );
}
