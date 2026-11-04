import { preload } from "react-dom";
import { PrimaryCta, SecondaryCta } from "@/components/Button";
import { HeroReel, ScreenScale } from "@/components/home/HeroReel";
import { ReelButton } from "@/components/home/ReelButton";
import copy from "@/content/copy/home.json";

const POSTER = "/video/screen-reel-poster";
const SRCSET = `${POSTER}-640.webp 640w, ${POSTER}-1120.webp 1120w, ${POSTER}-1680.webp 1680w`;
const SIZES = "(min-width: 1184px) 1120px, calc(100vw - 32px)";
// Film grain: a tiny inline SVG noise tile (no request), at very low opacity.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// v5 "Screening Room" hero: centred copy on stage, then one framed 16:9 screen playing the reel.
// First paint = optimised poster (preloaded, high priority); the reel loads after window load.
export function Hero({ reel, reelTitle }: { reel?: string; reelTitle?: string }) {
  preload(`${POSTER}-1120.webp`, { as: "image", imageSrcSet: SRCSET, imageSizes: SIZES, fetchPriority: "high" });
  return (
    <section className="stage relative -mt-[84px] overflow-hidden pt-[84px]">
      {/* Light spilling from the screen: one very soft amber→pink glow centred behind it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[75%] bg-[radial-gradient(50%_55%_at_50%_62%,rgb(255_181_71/0.20)_0%,rgb(232_36_111/0.10)_45%,transparent_75%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
      <div className="relative mx-auto max-w-[1200px] px-4 pb-16 pt-8 sm:px-8 lg:pb-24 lg:pt-10">
        <div className="mx-auto flex max-w-[900px] flex-col items-center gap-5 text-center">
          <span className="text-[13px] font-medium uppercase tracking-[0.12em] text-on-stage-muted">{copy.hero.badge}</span>
          <h1 className="text-[clamp(44px,5.4vw,76px)] font-semibold leading-[1.0] tracking-[-0.04em] text-on-stage [text-wrap:balance]">
            {copy.hero.h1} <span className="font-serif font-normal italic text-pink">{copy.hero.h1Accent}</span>
          </h1>
          <p className="max-w-[640px] text-lg leading-relaxed text-on-stage-muted">{copy.hero.sub}</p>
          <div className="mt-1 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <PrimaryCta>{copy.hero.primary}</PrimaryCta>
            <SecondaryCta className="border border-[rgb(245_239_230/0.28)]" />
          </div>
          <p className="text-[15px] text-on-stage-muted">
            <span aria-hidden className="text-star">★</span> <strong className="text-on-stage">5.0</strong> on Google ·{" "}
            <strong className="text-on-stage">1,000+</strong> videos · <strong className="text-on-stage">3–4 weeks</strong> brief to final cut
          </p>
        </div>
        <div className="mt-10 lg:mt-12">
          <ScreenScale>
            <div className="relative mx-auto aspect-video max-w-[1120px] overflow-hidden rounded-[20px] border hair bg-[#cfe3ee]">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized webp srcset; keeps the LCP poster off the image optimizer */}
              <img
                src={`${POSTER}-1120.webp`}
                srcSet={SRCSET}
                sizes={SIZES}
                alt="Bitzer AG explainer: branded service van outside a house"
                fetchPriority="high"
                width={1120}
                height={630}
                className="absolute inset-0 size-full object-cover"
              />
              <HeroReel />
              {reel && (
                <ReelButton
                  embed={reel}
                  title={reelTitle ?? "Showreel"}
                  label="Watch the reel with sound"
                  className="group absolute bottom-4 left-4 flex size-16 items-center justify-center rounded-full bg-paper text-ink transition duration-300 hover:scale-105 focus-visible:scale-105 motion-reduce:transition-none sm:bottom-6 sm:left-6 sm:size-20"
                >
                  <svg aria-hidden viewBox="0 0 24 24" className="ml-1 size-7 sm:size-8" fill="currentColor">
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                  </svg>
                </ReelButton>
              )}
            </div>
          </ScreenScale>
        </div>
      </div>
    </section>
  );
}
