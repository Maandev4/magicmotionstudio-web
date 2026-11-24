"use client";

import { useState } from "react";

// lite-youtube pattern: real poster + play button; the iframe loads only on click.
export function YouTubeFacade({ embed, title, poster, posterSm, posterSet, priority = false }: { embed: string; title: string; poster?: string; /** 480 px poster for phones. */ posterSm?: string; /** srcset of the same poster at the widths the box asks for (lib/render.ts imgSet). Wins over posterSm. */ posterSet?: string; /** Above the fold (case-study hero): eager, high priority. */ priority?: boolean }) {
  const [on, setOn] = useState(false);
  const id = embed.match(/embed\/([\w-]+)/)?.[1] ?? "";
  const img = poster ?? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  return (
    <div className="relative aspect-video overflow-hidden rounded-[20px] border border-line bg-ink">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 size-full">
          {/* eslint-disable-next-line @next/next/no-img-element -- remote YouTube poster, sized by the box */}
          <img
            src={img}
            srcSet={posterSet ?? (posterSm ? `${posterSm} 480w, ${img} 1280w` : undefined)}
            sizes={posterSet || posterSm ? "(min-width: 1024px) 700px, 100vw" : undefined}
            alt=""
            width={1280}
            height={720}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
            className="size-full object-cover"
          />
          <span className="absolute left-1/2 top-1/2 flex size-[76px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/95 text-xl text-ink shadow-[0_10px_30px_rgb(0_0_0/0.15)] transition group-hover:scale-105">
            ▶
          </span>
        </button>
      )}
    </div>
  );
}
