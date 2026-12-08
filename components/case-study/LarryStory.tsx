"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Users } from "lucide-react";

type CastMember = {
  id: string;
  name: string;
  bio: string;
  img: string;
  alt: string;
};

const CAST: CastMember[] = [
  {
    id: "larry",
    name: "Larry",
    bio: "Leonard's best friend; grounded, hardworking, quick-witted. Currently employed at PoopPays feces recycling center.",
    img: "/wp-content/uploads/2026/05/larry-turnaround.jpg",
    alt: "Larry",
  },
  {
    id: "leonard",
    name: "Leonard",
    bio: "Easy-going, fun-loving, guitar-playing southern boy. Women, weed, and nachos.",
    img: "/wp-content/uploads/2026/05/leonard-turnaround.jpg",
    alt: "Leonard",
  },
  {
    id: "ms-gilfy",
    name: "Ms. Gilfy",
    bio: "Older, Madonna-esque woman (late 50s). Leonard's employer for Tuesday and Thursday chores.",
    img: "/wp-content/uploads/2026/05/ms-gilfy-turnaround.jpg",
    alt: "Ms Gilfy",
  },
  {
    id: "erica",
    name: "Erica",
    bio: "Asian-American housemate always chasing the latest woke trend.",
    img: "/wp-content/uploads/2026/05/erica-turnaround.jpg",
    alt: "Erica",
  },
  {
    id: "rodrigo",
    name: "Rodrigo",
    bio: "Friendly neighborhood ice cream cart vendor.",
    img: "/wp-content/uploads/2026/05/rodrigo-turnaround.jpg",
    alt: "Rodrigo",
  },
  {
    id: "tommy",
    name: "Tommy the Hamster",
    bio: "Ms. Gilfy's gangster-vibed Italian hamster. Cool, blunt, one-liner delivery.",
    img: "/wp-content/uploads/2026/05/tommy-hamster.jpg",
    alt: "Tommy the Hamster",
  },
  {
    id: "leroy",
    name: "Leroy the Spider",
    bio: "Cool soul-brother spider with a 70s groove. Drops from the ceiling with life advice.",
    img: "/wp-content/uploads/2026/05/leroy-spider.jpg",
    alt: "Leroy the Spider",
  },
];

/**
 * Interactive 7-Character Cast Turnaround Switcher for Larry N' Leonard.
 * All 7 character turnaround sheets & bios stay in the SSR DOM for 100% SEO parity.
 */
export function LarryCastExplorer() {
  const [active, setActive] = useState(0);
  const current = CAST[active];

  return (
    <div className="space-y-6">
      {/* Cast selector pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Meet the Cast" className="flex flex-wrap gap-2">
          {CAST.map((c, idx) => {
            const on = idx === active;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(idx)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-[family-name:var(--font-display)] text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)] ${
                  on
                    ? "border-[var(--color-lemon)] bg-[var(--color-lemon)] text-ink"
                    : "border-white/15 bg-white/[0.04] text-white/80 hover:border-white/35 hover:text-white"
                }`}
              >
                <span className="font-mono text-[11px] opacity-60">0{idx + 1}</span>
                {c.name}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActive((i) => (i - 1 + CAST.length) % CAST.length)}
            aria-label="Previous character"
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[var(--color-lemon)] hover:text-[var(--color-lemon)]"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => setActive((i) => (i + 1) % CAST.length)}
            aria-label="Next character"
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[var(--color-lemon)] hover:text-[var(--color-lemon)]"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      {/* Main Turnaround Stage */}
      <div className="overflow-hidden rounded-[28px] border border-white/15 bg-stage-2 p-5 sm:p-8">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] bg-white">
          {CAST.map((c, idx) => (
            <div
              key={c.id}
              aria-hidden={idx !== active}
              className={`absolute inset-0 flex items-center justify-center p-3 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:p-5 ${
                idx === active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- exact src/alt preserved for SEO parity */}
              <img
                src={c.img}
                alt={c.alt}
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>

        <div aria-live="polite" className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-lemon)] px-3 py-1 font-[family-name:var(--font-display)] text-xs font-black uppercase text-ink">
                <Users className="size-3.5" /> Character 0{active + 1} / 07
              </span>
              <span className="font-mono text-xs text-white/55">Model Sheet · Turnaround</span>
            </div>
            <p className="mt-3 font-[family-name:var(--font-display)] text-[26px] font-black text-white">
              {current.name}
            </p>
            <p className="mt-1.5 max-w-[66ch] text-[17px] leading-relaxed text-white/80">{current.bio}</p>
          </div>
        </div>

        {/* Full cast roster index (keeps all 7 names & bios readable in DOM) */}
        <ul className="mt-8 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {CAST.map((c, idx) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => setActive(idx)}
                className={`w-full rounded-[16px] border p-3.5 text-left transition ${
                  idx === active
                    ? "border-[var(--color-lemon)]/70 bg-white/[0.08]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25"
                }`}
              >
                <p className="font-[family-name:var(--font-display)] text-[14px] font-bold text-white">{c.name}</p>
                <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-on-stage-muted">{c.bio}</p>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
