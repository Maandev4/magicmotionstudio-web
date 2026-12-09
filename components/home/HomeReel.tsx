"use client";

import { useState } from "react";
import { PreviewVideo } from "@/components/PreviewVideo";
import { track } from "@/lib/track";

// Mid-page peak on the light page: a full-bleed reel. Muted preview loop only near/in view (PreviewVideo: max 2
// at once, off for reduced motion + Save-Data); the real reel is a YouTube facade, loaded only on click.
export function HomeReel({ embed, title }: { embed: string; title: string }) {
  const [open, setOpen] = useState(false);
  const id = embed.match(/embed\/([\w-]+)/)?.[1] ?? "";
  const NAME = "bitzer-ag-animated-explainer-video-final-magic-motion-studio";
  return (
    <section id="reel" aria-label="Studio reel" className="px-4 py-[72px] sm:px-8 lg:py-[120px]">
      <div className="relative mx-auto aspect-[4/5] max-w-[1600px] overflow-hidden rounded-[28px] border border-line bg-[#c8e8f8] sm:aspect-video lg:aspect-[21/9]">
        {open ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              track("video_play", { label: "reel", location: "home_reel" });
              setOpen(true);
            }}
            aria-label={`Watch the reel: ${title}`}
            className="group absolute inset-0 block size-full text-left"
          >
            <PreviewVideo
              src={`/video/${NAME}-preview.mp4`}
              poster={`/video/${NAME}-poster.webp`}
              label="Studio reel preview"
              className="absolute inset-0 size-full object-cover"
            />
            <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" aria-hidden />
            <span className="absolute bottom-6 left-6 flex items-center gap-4 sm:bottom-10 sm:left-10">
              <span
                aria-hidden
                className="flex size-20 items-center justify-center rounded-full bg-yellow text-ink shadow-[0_10px_30px_rgb(0_0_0/0.25)] transition duration-300 group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transition-none sm:size-24"
              >
                <svg viewBox="0 0 24 24" className="ml-1.5 size-9" fill="currentColor">
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                </svg>
              </span>
              <span className="text-[clamp(24px,3vw,44px)] font-semibold leading-none tracking-[-0.03em] text-paper [text-shadow:0_2px_12px_rgb(0_0_0/0.35)]">
                Watch the <span className="font-serif font-normal italic">reel</span>
              </span>
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
