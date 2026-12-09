"use client";

import { useState } from "react";

export type CaseStudyCard = {
  href: string;
  src: string;
  alt: string;
  label: string;
  title: string;
  body: string;
  cta: string;
  preview?: string;
  category: string;
};

/**
 * Awwwards interactive hover-play showcase for /case-studies/.
 * - Preserves 100% of live WP card copy, images, alts, and links in the SSR DOM for SEO parity.
 * - Plays muted MP4 previews on hover/focus (skipped on touch & reduced-motion).
 * - First card renders as a wide horizontal cinema spotlight when "All" is selected.
 */
export function CaseStudiesShowcase({ cards }: { cards: CaseStudyCard[] }) {
  const categories = ["All", ...Array.from(new Set(cards.map((c) => c.category).filter(Boolean)))];
  const [activeCat, setActiveCat] = useState("All");

  const play = (e: React.SyntheticEvent<HTMLElement>, on: boolean) => {
    const v = e.currentTarget.querySelector("video");
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    if (on) {
      if (!v.getAttribute("src") && v.dataset.src) v.src = v.dataset.src;
      void v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  return (
    <div>
      {/* Category filter bar */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-[family-name:var(--font-display)] text-[14px] font-bold uppercase tracking-[0.09em] text-[var(--color-lemon)]">
            Selected Breakdowns · {cards.length} Projects
          </p>
          <h2 className="mt-2 !text-[clamp(34px,4vw,56px)] tracking-[-0.035em] text-white">
            Inside the <span className="font-serif text-[var(--color-lemon)]">craft.</span>
          </h2>
        </div>

        <div role="group" aria-label="Filter case studies" className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const on = activeCat === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={on}
                onClick={() => setActiveCat(cat)}
                className={`min-h-11 rounded-full px-5 font-[family-name:var(--font-display)] text-[14px] font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)] ${
                  on
                    ? "bg-[var(--color-lemon)] text-ink"
                    : "border border-white/20 text-white/85 hover:border-white hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards grid (all cards mounted in SSR DOM; filter toggles hidden) */}
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c, idx) => {
          const visible = activeCat === "All" || c.category === activeCat;
          const spotlight = activeCat === "All" && idx === 0;
          return (
            <li
              key={c.href}
              hidden={!visible}
              className={spotlight ? "sm:col-span-2 lg:col-span-3" : ""}
            >
              <a
                href={c.href}
                onMouseEnter={(e) => play(e, true)}
                onMouseLeave={(e) => play(e, false)}
                onFocus={(e) => play(e, true)}
                onBlur={(e) => play(e, false)}
                className={`group flex h-full flex-col overflow-hidden rounded-[24px] border border-white/15 bg-stage-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[var(--color-lemon)]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-lemon)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                  spotlight ? "lg:grid lg:grid-cols-12 lg:items-stretch" : ""
                }`}
              >
                <span
                  className={`relative block overflow-hidden bg-ink ${
                    spotlight ? "aspect-video lg:col-span-7 lg:aspect-auto lg:min-h-[380px]" : "aspect-video w-full"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- exact live WP src/alt preserved for SEO parity */}
                  <img
                    src={c.src}
                    alt={c.alt}
                    loading={idx === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  {c.preview && (
                    <video
                      aria-hidden
                      data-src={c.preview}
                      muted
                      loop
                      playsInline
                      preload="none"
                      className="pointer-events-none absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:hidden"
                    />
                  )}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(13_13_30/0)_48%,rgb(13_13_30/0.72)_100%)]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3.5 py-1.5 font-[family-name:var(--font-display)] text-xs font-bold text-[var(--color-lemon)] backdrop-blur-md">
                    {c.label}
                  </span>
                  {c.preview && (
                    <span
                      aria-hidden
                      className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 font-[family-name:var(--font-display)] text-xs font-bold text-ink transition-opacity duration-300 group-hover:opacity-0"
                    >
                      ▶ Preview
                    </span>
                  )}
                </span>

                <span
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                    spotlight ? "lg:col-span-5 lg:p-10" : ""
                  }`}
                >
                  <span>
                    {spotlight && (
                      <span className="mb-3 inline-flex items-center rounded-full border border-[var(--color-lemon)]/40 bg-[var(--color-lemon)]/10 px-3 py-1 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.09em] text-[var(--color-lemon)]">
                        Featured Case Study
                      </span>
                    )}
                    <span
                      className={`block font-[family-name:var(--font-display)] font-black leading-tight text-white transition-colors group-hover:text-[var(--color-lemon)] ${
                        spotlight ? "text-[clamp(26px,2.8vw,38px)] tracking-[-0.025em]" : "text-[24px] tracking-[-0.02em]"
                      }`}
                    >
                      {c.title}
                    </span>
                    <span className={`mt-3 block leading-relaxed text-on-stage-muted ${spotlight ? "text-[17px]" : "text-[15px]"}`}>
                      {c.body}
                    </span>
                  </span>

                  <span className="mt-6 inline-flex min-h-11 items-center gap-2 font-[family-name:var(--font-display)] text-[15px] font-bold text-white transition-colors group-hover:text-[var(--color-lemon)]">
                    <span className="underline underline-offset-4">{c.cta || "Read case study"}</span>
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
