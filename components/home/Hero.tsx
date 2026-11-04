import Image from "next/image";
import { PreviewVideo } from "@/components/PreviewVideo";
import { PrimaryCta, SecondaryCta } from "@/components/Button";
import copy from "@/content/copy/home.json";

// Opening shot. Two variants for the owner to compare behind one prop:
//  "stage": dark cinematic hero, drifting media mosaic, one amber→pink glow.
//  "paper": flat ivory, no card, calmer static composition with larger media.
// Both lead with B2B frames (Bitzer business cut, Enter Tech, 3D reel). The H1 text stays the LCP element;
// On mobile the two small tiles come first, so the large Bitzer poster (loaded after window load) never becomes the LCP element.
// media posters load after window load (PreviewVideo) over a poster-coloured fallback, so no LCP weight is added.
export type HeroVariant = "stage" | "paper";

const U = "/wp-content/uploads";
type Tile = { kind: "video"; name: string; alt: string; tone: string } | { kind: "img"; src: string; alt: string };
const V = (name: string, alt: string, tone: string): Tile => ({ kind: "video", name, alt, tone });

const BZ = V("bitzer-ag-business", "Bitzer AG explainer: branded service van and technician", "#78d8d8");
const ET = V("Video-05_Software-Development_V3", "Enter Tech software development explainer preview", "#182848");
const D3 = V("3d-reel-final", "3D character animation reel preview", "#884828");

const COLS: Tile[][] = [
  [BZ, V("bitbrawl-final", "BitBrawl anime fight scene preview", "#080818"), { kind: "img", src: `${U}/2026/05/anime-action-fight-scene-character-animation-magic-motion-studio.jpg`, alt: "BitBrawl anime action fight scene" }],
  [ET, V("larry-n-leonard", "Larry N' Leonard adult animated pilot preview", "#d8d8d8"), { kind: "img", src: `${U}/2026/05/anime-style-character-animation-driving-scene-magic-motion-studio.jpg`, alt: "Anime-style driving scene animation" }],
  [D3, V("hyper-ep02", "Hyper episode 2 animated series preview", "#080808"), V("beebot-session1-animation", "Bee-Bot educational 2D animation preview", "#58b8e8")],
];
const SPEEDS = ["110s", "130s", "120s"];

function Media({ t, className, sizes }: { t: Tile; className: string; sizes: string }) {
  if (t.kind === "video")
    return (
      <div className={`relative overflow-hidden ${className}`} style={{ background: t.tone }}>
        <PreviewVideo src={`/video/${t.name}-preview.mp4`} poster={`/video/${t.name}-poster-sm.webp`} label={t.alt} className="absolute inset-0 size-full object-cover" />
      </div>
    );
  return (
    <div className={`relative overflow-hidden bg-[#1b1b22] ${className}`}>
      <Image src={t.src} alt={t.alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

function Copy({ dark }: { dark: boolean }) {
  const mute = dark ? "text-on-stage-muted" : "text-muted";
  const strong = dark ? "text-on-stage" : "text-ink";
  return (
    <div className="flex flex-col justify-center gap-7">
      <span className={`self-start text-[13px] font-medium uppercase tracking-[0.12em] ${mute}`}>{copy.hero.badge}</span>
      <h1 className="text-[clamp(44px,5.4vw,84px)] font-semibold leading-[0.98] tracking-[-0.04em]">
        {copy.hero.h1} <span className="font-serif font-normal italic text-pink">{copy.hero.h1Accent}</span>
      </h1>
      <p className={`max-w-[44ch] text-lg leading-relaxed ${mute}`}>{copy.hero.sub}</p>
      <div className="flex flex-wrap gap-3">
        <PrimaryCta>{copy.hero.primary}</PrimaryCta>
        <SecondaryCta className={dark ? "border border-[rgb(245_239_230/0.28)]" : ""} />
      </div>
      <p className={`text-sm leading-relaxed ${mute}`}>
        <span aria-hidden className="text-star">★</span> <strong className={strong}>5.0</strong> on Google · <strong className={strong}>1,000+</strong> videos ·{" "}
        <strong className={strong}>3M+</strong> views · <strong className={strong}>10+ yrs</strong> in production · <strong className={strong}>3–4 wks</strong> brief to final cut
      </p>
    </div>
  );
}

export function Hero({ variant }: { variant: HeroVariant }) {
  if (variant === "stage")
    return (
      <section className="stage stage-glow -mt-[84px] pt-[84px] [--gx:80%] [--gy:110%]">
        <div className="mx-auto grid max-w-[1360px] gap-10 px-4 pb-16 pt-10 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14 lg:pb-24">
          <Copy dark />
          <div aria-label="Recent work" role="region" className="grid h-[420px] grid-cols-3 gap-3 overflow-hidden rounded-[20px] sm:h-[620px] sm:gap-4">
            {COLS.map((col, i) => (
              <div key={i} className="overflow-hidden">
                <div className={`flex flex-col gap-3 sm:gap-4 ${i === 1 ? "col-down" : "col-up"}`} style={{ animationDuration: SPEEDS[i] }}>
                  {[...col, ...col].map((t, j) => (
                    <div key={j} aria-hidden={j >= col.length || undefined}>
                      <Media t={t} className="aspect-[4/5] rounded-[14px]" sizes="(min-width: 1024px) 16vw, 30vw" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  return (
    <section className="mx-auto grid max-w-[1360px] gap-10 px-4 pb-6 pt-10 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14 lg:pt-16">
      <Copy dark={false} />
      <div aria-label="Recent work" role="region" className="grid grid-cols-2 gap-3 sm:gap-4">
        <Media t={BZ} className="order-last col-span-2 aspect-[16/9] rounded-[24px] lg:order-first" sizes="(min-width: 1024px) 55vw, 100vw" />
        <Media t={ET} className="aspect-[4/3] rounded-[24px]" sizes="(min-width: 1024px) 27vw, 50vw" />
        <Media t={D3} className="aspect-[4/3] rounded-[24px]" sizes="(min-width: 1024px) 27vw, 50vw" />
      </div>
    </section>
  );
}
