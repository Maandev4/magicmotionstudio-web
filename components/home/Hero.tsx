import { PrimaryCta } from "@/components/Button";
import { LivingWall, type WallTile } from "@/components/home/LivingWall";
import { ReelButton } from "@/components/home/ReelButton";
import copy from "@/content/copy/home.json";

// Hero, "Living Wall": a full-screen wall of our work drifting in columns behind the floating nav, under one
// continuous brand gradient (CSS only). The text is the first paint (LCP); the wall's images load after window load.
const W = "/wall";
const t = (img: string, shape: WallTile["shape"], tone: string): WallTile => ({ img: `${W}/${img}`, shape, tone });
// Alternating wide / portrait; our own work only, no close-ups, no third-party IP.
const L: WallTile[] = [
  t("bitzer", "wide", "#cfe3ee"),
  t("bitbrawl", "portrait", "#c87850"),
  t("entertech", "wide", "#182848"),
  t("hyper", "portrait", "#0e2a33"),
  t("larry", "wide", "#d8d8d8"),
  t("entertech-basics", "portrait", "#2a1e5a"),
  t("beebot", "wide", "#58b8e8"),
  t("bitzer-tablet", "portrait", "#5aa8a0"),
  t("noir", "wide", "#2a0a0a"),
  t("hyper-alley", "portrait", "#14141c"),
  t("bitbrawl-island", "wide", "#c8805a"),
  t("bitbrawl-city", "portrait", "#3a2a5a"),
  t("noir-sunset", "wide", "#3a0e0e"),
];
// 6 tiles per column, stride 6 over 13: neighbouring columns never share an image (0-5 | 6-11 | 12,0-4 | 5-10 | 11,12,0-3).
const COLUMNS = Array.from({ length: 5 }, (_, c) => Array.from({ length: 6 }, (_, k) => L[(c * 6 + k) % L.length]));

export function Hero({ reel, reelTitle }: { reel?: string; reelTitle?: string }) {
  return (
    <section className="relative isolate -mt-[84px] flex h-[100svh] min-h-[820px] items-center justify-center overflow-hidden bg-ink pb-12 pt-[124px] text-white">
      <LivingWall columns={COLUMNS} />
      {/* One continuous brand overlay across the whole hero (CSS only, no blur): diagonal ink → indigo → magenta at
          ~78-82%, plus a deeper ink layer behind the copy so every line passes AA over the brightest tile, and a
          very soft pink/sky glow for depth. The artwork stays recognisable around the edges. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgb(13_13_30/0.82)_0%,rgb(35_26_92/0.78)_50%,rgb(107_20_94/0.8)_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_44%_at_50%_52%,rgb(13_13_30/0.5)_0%,rgb(13_13_30/0.42)_45%,rgb(13_13_30/0.22)_72%,rgb(13_13_30/0)_100%)] lg:bg-[radial-gradient(ellipse_42%_46%_at_50%_52%,rgb(13_13_30/0.5)_0%,rgb(13_13_30/0.42)_45%,rgb(13_13_30/0.22)_72%,rgb(13_13_30/0)_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_30%_22%_at_38%_30%,rgb(255_63_172/0.10),transparent_70%),radial-gradient(ellipse_30%_22%_at_64%_74%,rgb(96_165_245/0.10),transparent_70%)]"
      />
      <div className="relative z-10 mx-auto flex max-w-[1180px] flex-col items-center px-4 text-center sm:px-8">
        {/* H1 = "Better than a template explainer." (real text). Two Pacifico accents by owner request: pink "Better", sky blue "explainer". */}
        {/* Hero H1 scale is set inline (the global main h1 rule caps at 78px): ~54px @390 (3 lines), ~80px @768, 108px on tall desktops; capped at 13vh so short laptops (1280×720) keep the copy above the fold.
            Thin dark outline painted under the fill (paint-order) + soft shadow, so even the Pacifico letters stay clean. */}
        <h1
          className="max-w-[1100px] text-white [text-wrap:balance] lg:[text-shadow:0_2px_22px_rgb(13_13_30/0.45)]"
          style={{
            fontSize: "clamp(52px, min(calc(27px + 6.9vw), 13vh), 108px)",
            lineHeight: 1,
            WebkitTextStroke: "1px rgb(13 13 30 / 0.55)",
            paintOrder: "stroke fill",
          }}
        >
          {/* Eyebrow lives inside the H1 (keyword contract: primary keyword in the H1) but keeps its small look.
              Reads naturally: "Animated explainer videos for SaaS, fintech and healthcare: Better than a template explainer." */}
          <span
            className="mb-5 block font-[family-name:var(--font-display)] text-[17px] font-bold leading-snug tracking-normal text-white/85 [text-shadow:0_1px_12px_rgb(13_13_30/0.5)] lg:text-[18px]"
            style={{ WebkitTextStroke: "0" }}
          >
            {copy.hero.badge}
            <span className="sr-only">:</span>
          </span>{" "}
          <span className="font-serif text-pink">Better</span> than a template{" "}
          <span className="relative inline-block whitespace-nowrap font-serif text-[#60a5f5]">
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
        <p className="mt-6 max-w-[760px] text-[20px] leading-relaxed text-white [text-shadow:0_1px_14px_rgb(13_13_30/0.55)] lg:text-[24px]">{/* Keep "3–4 weeks" together (no break after the en dash). */}
          {copy.hero.sub.split("3–4 weeks")[0]}
          <span className="whitespace-nowrap">3–4 weeks</span>
          {copy.hero.sub.split("3–4 weeks")[1]}
        </p>
        <div className="mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-5">
          <PrimaryCta className="!min-h-[52px] w-full !bg-[#fbef6e] !px-9 text-[18px] !text-ink sm:w-auto lg:!min-h-16 lg:text-[19px]">{copy.hero.primary}</PrimaryCta>
          {reel && (
            <ReelButton
              embed={reel}
              title={reelTitle ?? "Showreel"}
              label={copy.hero.secondary}
              className="group inline-flex min-h-[52px] items-center gap-3 rounded-full border-2 border-white bg-transparent pl-2.5 pr-8 text-[18px] font-semibold text-white transition hover:bg-white/10 lg:min-h-16 lg:pl-3 lg:text-[19px]"
            >
              <span aria-hidden className="flex size-9 items-center justify-center rounded-full bg-white text-ink lg:size-11">
                <svg viewBox="0 0 24 24" className="ml-0.5 size-3.5" fill="currentColor">
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                </svg>
              </span>
              {copy.hero.secondary}
            </ReelButton>
          )}
        </div>
        <p className="mt-6 text-[17px] text-white/85 [text-shadow:0_1px_12px_rgb(13_13_30/0.55)] lg:text-[18px]">
          <span aria-hidden className="text-[#fbef6e]">★</span> <strong className="text-white">5.0</strong> on Google · <strong className="text-white">1,000+</strong> videos
        </p>
      </div>
    </section>
  );
}
