"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { track } from "@/lib/track";

export type WorkRow = {
  name: string; // client / project name shown on the card
  logo?: { src: string; w: number; h: number }; // white logo on ink, only where a real file exists
  href: string;
  headline: string;
  story: string;
  /** A tail of the headline that must never break across lines, e.g. "episode by episode." */
  nowrap?: string;
  /** Category chip for a row with no case study behind it: shown instead of repeating the name on the card. */
  badge?: string;
  stats: { value: string; label: string }[]; // verified results or honest deliverable stats
  poster: string;
  /** Live alt text when the poster is the live page's own still (kept for parity). */
  posterAlt?: string;
  youtube?: string; // full film (youtube-nocookie, loads on click only)
  preview?: string; // local clip, used when no full upload exists
  quote?: { text: string; who: string };
  bullets?: string[]; // 2 deliverables when there is no real quote
  tag?: string; // industry id for the optional tabs
  cta?: string; // card button label (defaults by link target)
};

/**
 * A headline with its tail held on one line (owner, 2026-11-24). `text-wrap: balance` alone still broke "A neon city,
 * episode by episode." into three lines in the 216-283px column the three-column row leaves between 1024 and 1440,
 * with "episode" alone in the middle.
 */
const Headline = ({ text, nowrap }: { text: string; nowrap?: string }) => {
  if (!nowrap || !text.endsWith(nowrap)) return <>{text}</>;
  return (
    <>
      {text.slice(0, -nowrap.length)}
      <span className="whitespace-nowrap">{nowrap}</span>
    </>
  );
};

const EFFECTS = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const REDUCE = "(prefers-reduced-motion: reduce)";
const mqSub = (q: string) => (cb: () => void) => {
  const m = window.matchMedia(q);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const subEffects = mqSub(EFFECTS);
const subReduce = mqSub(REDUCE);

// Click-to-play: poster only until play; full film via youtube-nocookie (owner decision: films live on YouTube),
// or the local clip with native controls when no upload exists. Only one video plays at a time.
function Player({ row, active, onPlay }: { row: WorkRow; active: boolean; onPlay: () => void }) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-[20px] border-[1.5px] border-white/20 bg-[#17172b]">
      {active ? (
        row.youtube ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${row.youtube}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={`${row.name}: video`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <video src={row.preview} controls autoPlay playsInline className="absolute inset-0 size-full object-cover" aria-label={`${row.name}: video`} />
        )
      ) : !row.youtube && !row.preview ? (
        // No film uploaded yet (3D page stills): the still alone, no play button that would open nothing.
        // eslint-disable-next-line @next/next/no-img-element -- lazy poster frame
        <img src={row.poster} alt={row.posterAlt ?? ""} loading="lazy" decoding="async" width={1280} height={720} className="size-full object-cover" />
      ) : (
        <button type="button" onClick={onPlay} aria-label={`Play ${row.name} video`} className="group absolute inset-0 block size-full">
          {/* eslint-disable-next-line @next/next/no-img-element -- lazy poster frame */}
          <img src={row.poster} alt={row.posterAlt ?? ""} loading="lazy" decoding="async" width={1280} height={720} className="size-full object-cover" />
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink transition duration-300 group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transition-none"
          >
            <svg viewBox="0 0 24 24" className="ml-1 size-8" fill="currentColor">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

// Work (owner brief 2026-11-04): full-bleed ink section; the heading scrolls with the section (not sticky) and the
// rows scroll normally in one column (no stacking, no hijack). The row nearest the viewport centre is in focus; others
// dim to 35% / scale .98 (desktop, motion allowed). Rows rise 24px once on first entry. Mobile: plain flow.
export function WorkRows({
  rows,
  heading,
  filters,
  afterTabs,
  location = "home_work",
  initial,
  initialMobile,
}: {
  rows: WorkRow[];
  heading: React.ReactNode;
  /** Optional industry tabs (service pages). Hidden rows stay in the HTML. */
  filters?: { id: string; label: string }[];
  afterTabs?: React.ReactNode;
  location?: string;
  /** Service pages: show this many rows (of the active tab) and put the rest behind "See more work". All rows stay in the HTML. */
  initial?: number;
  /** Rows shown under md before "See more work" (defaults to `initial`). */
  initialMobile?: number;
}) {
  const [tab, setTab] = useState("all");
  const [more, setMore] = useState(false);
  const inTab = (r: WorkRow) => tab === "all" || r.tag === tab;
  const tabRows = rows.filter(inTab);
  const visible = (r: WorkRow) => inTab(r) && (!initial || more || tabRows.indexOf(r) < initial);
  const mobileHidden = (r: WorkRow) => initialMobile !== undefined && !more && tabRows.indexOf(r) >= initialMobile;
  const moreDesktop = initial !== undefined && tabRows.length > initial;
  const moreMobile = (initialMobile ?? initial) !== undefined && tabRows.length > (initialMobile ?? initial)!;
  const [playing, setPlaying] = useState(-1);
  const [focus, setFocus] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set());
  const effects = useSyncExternalStore(subEffects, () => window.matchMedia(EFFECTS).matches, () => false);
  const reduce = useSyncExternalStore(subReduce, () => window.matchMedia(REDUCE).matches, () => false);
  const refs = useRef<(HTMLElement | null)[]>([]);

  // Entry: rise once (skipped under reduced motion).
  useEffect(() => {
    if (reduce) return;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = Number((e.target as HTMLElement).dataset.i);
          setSeen((s) => (s.has(i) ? s : new Set(s).add(i)));
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [rows, reduce]);

  // Focus: nearest row to the viewport centre (rAF-throttled scroll listener, desktop only).
  useEffect(() => {
    if (!effects) return;
    let raf = 0;
    const pick = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      let best = 0;
      let d = Infinity;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - mid);
        if (dist < d) {
          d = dist;
          best = i;
        }
      });
      setFocus((f) => (f === best ? f : best));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [effects]);

  const play = (i: number) => {
    track("video_play", { label: rows[i].name, location });
    setPlaying(i);
  };

  return (
    <section id="work" className="bg-ink text-white [contain-intrinsic-size:auto_1100px] [content-visibility:auto]">
      {/* Heading scrolls with the section. Not sticky (owner, final 2026-11-04). */}
      <div className="px-4 pb-8 pt-14 text-center sm:px-8 lg:px-16 lg:pb-10 lg:pt-16">
        {heading}
        {filters && (
          <div role="tablist" aria-label="Filter work by industry" className="mt-8 flex flex-wrap justify-center gap-2">
            {[{ id: "all", label: "All" }, ...filters].map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={tab === f.id}
                onClick={() => {
                  setTab(f.id);
                  setPlaying(-1);
                  setMore(false);
                }}
                className={`min-h-11 rounded-full border-2 px-5 font-[family-name:var(--font-display)] text-[15px] font-bold transition-colors ${tab === f.id ? "border-[#fff259] bg-[#fff259] text-ink" : "border-white/25 text-white hover:border-white"}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
        {afterTabs}
      </div>
      <div className="mx-auto flex max-w-[1400px] flex-col gap-14 px-4 pb-16 sm:px-8 lg:gap-14 lg:px-16 lg:pb-16">
        {rows.map((r, i) => {
          const dim = effects && i !== focus;
          // The first row renders visible: before hydration, with no JS and under reduced motion, so the section is
          // never a tall empty dark area while the observer waits (owner, 2026-11-24).
          const shown = reduce || i === 0 || seen.has(i);
          return (
            <article
              key={`${r.name}-${r.href}`}
              data-i={i}
              hidden={!visible(r)}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={`${mobileHidden(r) ? "max-md:hidden" : ""} grid gap-6 transition-[opacity,transform] duration-700 ease-[var(--ease-out)] focus-within:!scale-100 focus-within:!opacity-100 motion-reduce:transition-none md:grid-cols-2 lg:grid-cols-[26fr_48fr_26fr] lg:items-stretch lg:gap-8 ${
                shown ? (dim ? "scale-[0.98] opacity-70" : "scale-100 opacity-100") : "translate-y-6 opacity-0"
              }`}
            >
              {/* Centre on desktop; first on mobile/tablet (full width on tablet). */}
              <div className="md:col-span-2 lg:order-2 lg:col-span-1 lg:self-center">
                <Player row={r} active={playing === i} onPlay={() => play(i)} />
              </div>
              {/* Left: result headline, story, 2 stat boxes. */}
              <div className="flex flex-col lg:order-1">
                {/* 32px only once the column is wide enough for it. The three-column row leaves the headline 216px at
                    1024, where 32px type needs four lines, a nowrap tail would not fit, and "Coding lessons kids
                    actually watch." has no two-line split at all above about 22.6px ("kids actually watch." alone is
                    220px), so `balance` puts "Coding" on a line of its own. Scaling with the column keeps every
                    headline to two lines from 1024 up, and the design's 32px is kept from 1440, the width at which
                    the column is finally wide enough for it (314px against the 305px that line needs). */}
                <h3 className="text-[28px] !font-black leading-[1.1] tracking-[-0.02em] [text-wrap:balance] lg:text-[clamp(21px,2.1vw,32px)] [@media(min-width:1440px)]:text-[32px]">
                  <Headline text={r.headline} nowrap={r.nowrap} />
                </h3>
                {r.story && <p className="mt-3 text-[18px] leading-relaxed text-white/80">{r.story}</p>}
                {/* Two stat boxes side by side, except between 1024 and 1280 where the three-column row leaves each box
                      about 68px of text: there they stack, so a value like "Ages 3-7" is never squeezed or clipped. */}
                <dl className="mt-6 grid grid-cols-2 gap-3 lg:mt-auto lg:grid-cols-1 lg:pt-6 xl:grid-cols-2">
                  {r.stats.slice(0, 2).map((s) => (
                    <div key={s.label} className="flex flex-col-reverse rounded-[14px] border border-white/20 p-4">
                      <dt className="mt-1 text-[14px] leading-snug text-white/75">{s.label}</dt>
                      <dd className="whitespace-nowrap font-[family-name:var(--font-display)] text-[22px] font-black leading-none tracking-[-0.02em] sm:text-[24px] lg:text-[clamp(22px,1.75vw,26px)]">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              {/* Right: raised ink card with client, real quote (or 2 deliverables), lemon CTA. A row with only a
                  category and a button centres them, rather than leaving a hole between the two (owner 2026-11-25). */}
              <div className={`flex flex-col rounded-[20px] bg-[#17172b] p-6 lg:order-3 ${r.badge && !r.quote && !(r.bullets ?? []).length ? "justify-center gap-6" : ""}`}>
                {r.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element -- real client logo (white)
                  <img src={r.logo.src} alt={r.name} width={r.logo.w} height={r.logo.h} loading="lazy" className="h-9 w-auto self-start" />
                ) : r.badge && !r.quote && !(r.bullets ?? []).length ? (
                  // Owner 2026-11-25: a row with no case study behind it carried the project name twice, once in
                  // the headline and again here, over an otherwise empty card. The category stands in its place.
                  <p className="self-start rounded-full bg-white/10 px-4 py-2 font-[family-name:var(--font-display)] text-[14px] font-bold text-white">{r.badge}</p>
                ) : (
                  <p className="font-[family-name:var(--font-display)] text-[21px] font-bold">{r.name}</p>
                )}
                {r.quote ? (
                  <figure className="mt-5">
                    <blockquote className="text-[18px] leading-relaxed text-white/90">{r.quote.text}</blockquote>
                    <figcaption className="mt-3 text-[15px] text-white/70">{r.quote.who}</figcaption>
                  </figure>
                ) : (
                  <ul className="mt-5 flex flex-col gap-3 text-[17px] text-white/90">
                    {(r.bullets ?? []).slice(0, 2).map((b) => (
                      <li key={b} className="flex gap-3">
                        <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[#fff259]" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {/* The wrapper carries the spacing: `mt-auto` alone can leave no gap at all on a tall card
                    (Larry N' Leonard), so 20px of padding keeps the button clear of the attribution line. */}
                <div className={r.badge && !r.quote && !(r.bullets ?? []).length ? "" : "mt-6 lg:mt-auto lg:pt-5"}>
                  <Link
                    href={r.href}
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-white px-6 font-[family-name:var(--font-display)] font-bold text-white transition hover:border-[#fff259] hover:bg-[#fff259] hover:text-ink focus-visible:border-[#fff259] focus-visible:bg-[#fff259] focus-visible:text-ink"
                  >
                    {r.cta ?? (r.href === "/animation-portfolio/" ? "View in portfolio →" : "Read case study →")}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
        {(moreDesktop || moreMobile) && (
          <button
            type="button"
            aria-expanded={more}
            onClick={() => setMore((m) => !m)}
            className={`${moreDesktop ? "" : "md:hidden"} mx-auto inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white px-8 font-[family-name:var(--font-display)] font-bold text-white transition hover:border-[#fff259] hover:bg-[#fff259] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fff259]`}
          >
            {more ? "Show less work" : "See more work"}
          </button>
        )}
      </div>
    </section>
  );
}
