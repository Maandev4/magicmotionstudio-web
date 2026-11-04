"use client";

import Link from "next/link";
import { useState } from "react";
import { PreviewVideo } from "@/components/PreviewVideo";
import { track } from "@/lib/track";
import { Lightbox, type WindowItem } from "@/components/home/ResultsWindow";

export type ShowcaseItem = WindowItem & { tone: string }; // tone = poster's dominant colour (fallback bg)

function PlayButton({ big = false }: { big?: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/95 text-ink shadow-[0_10px_30px_rgb(0_0_0/0.25)] transition duration-300 group-hover:scale-110 group-hover:bg-yellow group-focus-visible:scale-110 group-focus-visible:bg-yellow motion-reduce:transition-none ${big ? "size-24" : "size-16"}`}
    >
      <svg viewBox="0 0 24 24" className={big ? "ml-1.5 size-9" : "ml-1 size-6"} fill="currentColor">
        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
      </svg>
    </span>
  );
}

function Media({ w, big, onPlay }: { w: ShowcaseItem; big?: boolean; onPlay: () => void }) {
  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`Play ${w.title}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-[20px] border border-line"
      style={{ background: w.tone }}
    >
      {w.preview ? (
        <PreviewVideo src={w.preview} poster={w.poster.replace(/\.webp$/, "-sm.webp")} label={`${w.title} preview`} className="absolute inset-0 size-full object-cover" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- poster frame
        <img src={w.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
      )}
      <PlayButton big={big} />
    </button>
  );
}

const Quiet = ({ w }: { w: WindowItem }) => (
  <Link href={w.path} className="group/l inline-flex min-h-11 items-center gap-1.5 font-semibold text-ink underline-offset-4 hover:underline">
    {w.linkLabel} <span aria-hidden className="transition-transform group-hover/l:translate-x-1">→</span>
  </Link>
);

// Work: one featured case (big video) + a tight 3-column grid. Previews autoplay muted in view (max 2, via PreviewVideo).
export function WorkShowcase({
  items,
  heading,
  footer,
}: {
  items: ShowcaseItem[];
  heading: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const [open, setOpen] = useState<WindowItem | null>(null);
  const play = (w: WindowItem) => {
    track("video_play", { label: w.title, location: "home_results" });
    setOpen(w);
  };
  const [lead, ...rest] = items;
  return (
    <section id="work" className="mx-auto max-w-[1200px] px-4 pt-[72px] sm:px-8 lg:pt-[120px]">
      <div>{heading}</div>
      <article className="mt-10 grid items-center gap-8 rounded-[28px] border border-line bg-panel p-4 sm:p-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10 lg:p-8">
        <Media w={lead} big onPlay={() => play(lead)} />
        <div className="flex flex-col gap-4 px-1 pb-2 lg:px-0">
          <p className="text-sm font-semibold text-pink-ink">Featured · {lead.chips}</p>
          <h3 className="text-[clamp(28px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.03em]">{lead.headline}</h3>
          <p className="text-[17px] leading-relaxed text-muted">{lead.story}</p>
          <dl className="flex gap-8 border-t border-line pt-4">
            {[lead.result, lead.second].filter(Boolean).map((r) => (
              <div key={r!.label}>
                <dt className="text-[32px] font-semibold leading-none tracking-[-0.03em]">{r!.value}</dt>
                <dd className="mt-1.5 text-sm text-muted">{r!.label}</dd>
              </div>
            ))}
          </dl>
          <div>
            <Quiet w={lead} />
          </div>
        </div>
      </article>
      <ul className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((w) => (
          <li key={w.path} className="flex flex-col gap-3">
            <Media w={w} onPlay={() => play(w)} />
            <p className="mt-1 text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">{w.chips}</p>
            <h3 className="text-xl font-semibold leading-snug tracking-[-0.02em]">{w.title}</h3>
            <p className="text-[15px] leading-relaxed text-muted">{w.story}</p>
            <p className="text-sm">
              <strong className="text-lg font-semibold">{w.result.value}</strong> <span className="text-muted">{w.result.label}</span>
            </p>
            <div className="mt-auto">
              <Quiet w={w} />
            </div>
          </li>
        ))}
      </ul>
      {footer && <div className="mt-12">{footer}</div>}
      {open && <Lightbox item={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
