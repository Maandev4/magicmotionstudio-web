import { PrimaryCta } from "@/components/Button";
import { Filmstrip, type StripTile } from "@/components/home/Filmstrip";
import { ReelButton } from "@/components/home/ReelButton";
import copy from "@/content/copy/home.json";

// v5 hero, "The Living Filmstrip": centred copy on flat ivory (first paint = text, the LCP), then a full-bleed
// ribbon of work that develops from still to colour to motion at the viewport centre.
export function Hero({ tiles, reel, reelTitle }: { tiles: StripTile[]; reel?: string; reelTitle?: string }) {
  return (
    <section className="relative isolate overflow-hidden pb-14 lg:pb-20">
      {/* Soft premium wash behind the copy only: lemon + pink with a touch of blue, fading fully to white
          well before the page edges and the filmstrip. Pure CSS gradients (no blur filter: too costly to paint on phones), absolutely positioned (no CLS). */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-140px] -z-10 h-[760px] w-[min(1400px,140vw)] -translate-x-1/2 [mask-image:radial-gradient(closest-side,#000_50%,transparent)]"
        style={{
          background:
            "radial-gradient(46% 50% at 30% 45%, rgb(255 236 128 / 0.31), rgb(255 236 128 / 0.12) 45%, transparent 80%), radial-gradient(44% 48% at 70% 40%, rgb(255 170 214 / 0.25), rgb(255 170 214 / 0.1) 45%, transparent 80%), radial-gradient(38% 42% at 55% 70%, rgb(170 205 255 / 0.19), rgb(170 205 255 / 0.07) 45%, transparent 80%)",
        }}
      />
      <div className="mx-auto flex max-w-[1000px] flex-col items-center px-4 pt-10 text-center sm:px-8 lg:pt-8">
        <span className="text-[13px] font-medium uppercase tracking-[0.12em] text-muted">{copy.hero.badge}</span>
        {/* H1 = "Better than a template explainer." (real text). Two Pacifico accents by owner request: pink "Better", blue "explainer". */}
        <h1 className="mt-5 [text-wrap:balance]">
          <span className="font-serif text-pink">Better</span> than a template{" "}
          <span className="relative inline-block whitespace-nowrap font-serif text-[#2f6bff]">
            explainer.
            {/* One hand-drawn underline that draws on once (static under reduced motion). */}
            <svg aria-hidden viewBox="0 0 400 24" preserveAspectRatio="none" className="absolute -bottom-[0.06em] left-[2%] h-[0.2em] w-[94%] overflow-visible">
              <path
                d="M3 15 C 60 7, 120 19, 190 12 S 320 6, 397 13"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                pathLength={1}
                className="draw-on"
              />
            </svg>
          </span>
        </h1>
        <p className="mt-6 max-w-[640px] text-[20px] leading-relaxed text-muted lg:text-[22px]">{/* Keep "3–4 weeks" together (no break after the en dash). */}
          {copy.hero.sub.split("3–4 weeks")[0]}
          <span className="whitespace-nowrap">3–4 weeks</span>
          {copy.hero.sub.split("3–4 weeks")[1]}
        </p>
        <div className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-6">
          <PrimaryCta className="w-full sm:w-auto">{copy.hero.primary}</PrimaryCta>
          {reel && (
            <ReelButton
              embed={reel}
              title={reelTitle ?? "Showreel"}
              label={copy.hero.secondary}
              className="group inline-flex min-h-12 items-center gap-2.5 font-semibold text-ink underline-offset-4 hover:underline"
            >
              <span aria-hidden className="flex size-8 items-center justify-center rounded-full border border-ink/25 transition group-hover:border-ink">
                <svg viewBox="0 0 24 24" className="ml-0.5 size-3.5" fill="currentColor">
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                </svg>
              </span>
              {copy.hero.secondary}
            </ReelButton>
          )}
        </div>
        <p className="mt-5 text-[15px] text-muted">
          <span aria-hidden className="text-star">★</span> <strong className="text-ink">5.0</strong> on Google · <strong className="text-ink">1,000+</strong>{" "}
          videos · <strong className="text-ink">3–4 weeks</strong> brief to final cut
        </p>
      </div>
      <div className="mt-7 lg:mt-8">
        <Filmstrip tiles={tiles} />
      </div>
    </section>
  );
}
