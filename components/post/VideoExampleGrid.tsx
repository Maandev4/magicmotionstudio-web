"use client";

import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import type { VideoExampleItem } from "@/lib/postProse";

function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 size-full border-0"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className="group/play relative block size-full cursor-pointer overflow-hidden bg-[#0d0d1e] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-lemon)]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- YouTube hqdefault thumbnail loaded lazily only for visible facade */}
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt={title}
        loading="lazy"
        decoding="async"
        width={480}
        height={360}
        className="size-full object-cover transition-transform duration-300 ease-out motion-safe:group-hover/play:scale-[1.04] motion-reduce:transition-none"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0d0d1e]/75 via-[#0d0d1e]/20 to-transparent"
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-lemon)] text-ink shadow-[0_12px_30px_rgba(13,13,30,0.45)] transition-transform duration-200 motion-safe:group-hover/play:scale-110 motion-reduce:transition-none"
      >
        <Play className="ml-0.5 size-6 fill-ink text-ink" />
      </span>
      <span className="absolute bottom-2.5 left-3 rounded-full bg-ink/80 px-2.5 py-0.5 font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.06em] text-white backdrop-blur-sm">
        Click to play
      </span>
    </button>
  );
}

/**
 * 2-column desktop / 1-column mobile grid of video examples.
 * Automatically upgrades "Watch: ... (YouTube)" breakdown lists into click-to-play cards
 * while keeping every original H3 heading, link, and "Why it works" explanation intact for SEO.
 */
export function VideoExampleGrid({ items }: { items: VideoExampleItem[] }) {
  return (
    <div className="vid-grid my-8 grid gap-6 md:grid-cols-2">
      {items.map((item) => {
        const isStudio = /our studio|magic motion studio/i.test(`${item.org ?? ""} ${item.headingHtml}`);
        const isExt = !!item.watchHref && /^https?:\/\//i.test(item.watchHref);
        return (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_8px_24px_rgb(13_13_30/0.05)] transition hover:border-ink/30"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#0d0d1e]">
              {item.youtubeId ? (
                <LiteYouTube id={item.youtubeId} title={item.title} />
              ) : (
                <div className="flex size-full flex-col justify-between bg-gradient-to-br from-[#0d0d1e] via-[#1b1a3d] to-[#271845] p-5 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--color-lemon)] px-3 py-1 font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
                      {isStudio ? "Our Studio Case Study" : "Featured Example"}
                    </span>
                  </div>
                  <p className="font-[family-name:var(--font-display)] text-[19px] font-bold leading-snug text-white">
                    {item.title}
                  </p>
                  {item.watchHref && (
                    <a
                      href={item.watchHref}
                      className="inline-flex min-h-11 w-fit items-center gap-1.5 rounded-full bg-white/12 px-4 font-[family-name:var(--font-display)] text-[13px] font-bold text-[var(--color-lemon)] transition hover:bg-white/20"
                    >
                      Watch case study <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              {item.org && (
                <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.08em] text-pink-ink">
                  {item.org}
                </p>
              )}
              <h3
                className="!m-0 !mt-1 font-[family-name:var(--font-display)] !text-[19px] !font-bold !leading-[1.28] text-ink"
                dangerouslySetInnerHTML={{ __html: item.headingHtml }}
              />

              {item.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-panel px-2.5 py-0.5 text-[12px] font-semibold text-ink-2"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {item.whyHtml && (
                <div className="mt-4 rounded-[14px] border-l-[3px] border-[var(--color-lemon)] bg-panel/75 px-3.5 py-3 text-[15px] leading-relaxed text-ink-2 [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_strong]:text-ink">
                  <span className="mb-1 block font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
                    Why it works
                  </span>
                  <div dangerouslySetInnerHTML={{ __html: item.whyHtml }} />
                </div>
              )}

              {item.extraBulletsHtml.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-[14.5px] leading-relaxed text-ink-2">
                  {item.extraBulletsHtml.map((b, idx) => (
                    <li key={idx} dangerouslySetInnerHTML={{ __html: b }} />
                  ))}
                </ul>
              )}

              {item.watchHref && (
                <div className="mt-auto pt-4">
                  <a
                    href={item.watchHref}
                    {...(isExt ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex min-h-11 items-center gap-1.5 font-[family-name:var(--font-display)] text-[14px] font-bold text-ink underline decoration-2 underline-offset-4 transition hover:text-pink-ink"
                  >
                    {item.watchLabel || (item.youtubeId ? "Watch on YouTube" : "Watch case study")}
                    <ArrowUpRight className="size-4 shrink-0" />
                  </a>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
