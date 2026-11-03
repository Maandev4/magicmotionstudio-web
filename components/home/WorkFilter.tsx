"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type WorkItem = {
  title: string;
  tag: string;
  tags?: string[];
  href?: string;
  img: string;
  alt: string;
  preview?: string;
  label?: string;
};

// Filterable work grid. Every item is server-rendered (no content behind JS); chips only hide/show.
// Cards with a preview play the 7 s muted loop on hover/focus (desktop); touch shows the poster.
export function WorkFilter({
  items,
  tags,
}: {
  items: WorkItem[];
  tags: string[];
}) {
  const [tag, setTag] = useState("All");
  const has = (w: WorkItem, t: string) => w.tag === t || w.tags?.includes(t);
  return (
    <>
      <div
        role="group"
        aria-label="Filter work"
        className="flex flex-wrap gap-2"
      >
        {["All", ...tags].map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tag === t}
            onClick={() => setTag(t)}
            className={`min-h-11 rounded-full border px-[18px] text-sm font-medium transition ${tag === t ? "border-ink bg-ink text-paper" : "border-line-3 bg-paper hover:border-ink"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((w) => {
          const card = (
            <>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] border border-line bg-panel">
                <Image
                  src={w.img}
                  alt={w.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                {w.preview && (
                  <video
                    src={w.preview}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden
                    className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                )}
                <span className="absolute left-3.5 top-3.5 rounded-full bg-paper px-3 py-1.5 text-xs font-semibold">
                  {w.label ?? w.tag}
                </span>
              </div>
              <div className="mt-3.5 flex justify-between text-[17px]">
                <span className="font-semibold">{w.title}</span>
                {w.href && (
                  <span
                    aria-hidden
                    className="text-faint transition group-hover:translate-x-1"
                  >
                    →
                  </span>
                )}
              </div>
            </>
          );
          const play = (e: React.SyntheticEvent<HTMLElement>) =>
            e.currentTarget
              .querySelector("video")
              ?.play()
              .catch(() => {});
          const stop = (e: React.SyntheticEvent<HTMLElement>) =>
            e.currentTarget.querySelector("video")?.pause();
          return (
            <li key={w.title} hidden={tag !== "All" && !has(w, tag)}>
              {w.href ? (
                <Link
                  href={w.href}
                  className="group block"
                  onMouseEnter={play}
                  onMouseLeave={stop}
                  onFocus={play}
                  onBlur={stop}
                >
                  {card}
                </Link>
              ) : (
                <div className="group">{card}</div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
