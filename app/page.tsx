import Image from "next/image";
import Link from "next/link";
import { getHome } from "@/lib/home";
import { toMetadata } from "@/lib/seo";
import site from "@/content/site.json";
import copy from "@/content/copy/home.json";
import { PreviewVideo } from "@/components/PreviewVideo";
import {
  WorkShowcase,
  type ShowcaseItem,
} from "@/components/home/WorkShowcase";
import { ProofBand } from "@/components/home/ProofBand";
import { ReelSelector, type ReelService } from "@/components/home/ReelSelector";
import { WhyBento } from "@/components/home/WhyBento";
import { MakingOf } from "@/components/home/MakingOf";
import { RevealHeading } from "@/components/RevealHeading";
import { allWork } from "@/lib/work";
import { QuotePanel } from "@/components/QuotePanel";
import { StickyCta } from "@/components/StickyCta";
import { PrimaryCta, SecondaryCta, TextLink } from "@/components/Button";
import { stripHeldClaims } from "@/lib/render";

export const dynamic = "force-static";
export function generateMetadata() {
  return toMetadata(getHome().doc);
}

const U = "/wp-content/uploads";
type Tile =
  | { kind: "img"; src: string; alt: string }
  | { kind: "video"; name: string; alt: string; tone: string }
  | { kind: "stat"; big: string; label: string; tone: "yellow" | "pink" };

// Hero mosaic: commercial explainer/product work leads (top of each column), anime follows as range.
// Every media tile carries a fallback colour matching its poster, so no tile is ever an empty block.
const cols: Tile[][] = [
  [
    {
      kind: "video",
      name: "bitzer-ag-animated-explainer-video-final-magic-motion-studio",
      alt: "Bitzer AG 2D explainer video preview",
      tone: "#c8e8f8",
    },
    {
      kind: "video",
      name: "beebot-session1-animation",
      alt: "Bee-Bot educational 2D animation preview",
      tone: "#58b8e8",
    },
    {
      kind: "img",
      src: `${U}/2026/05/anime-female-warrior-character-design-animation-magic-motion-studio.jpg`,
      alt: "Anime female warrior character design by Magic Motion Studio",
    },
  ],
  [
    {
      kind: "video",
      name: "Video-05_Software-Development_V3",
      alt: "Enter Tech software development explainer preview",
      tone: "#182848",
    },
    { kind: "stat", big: "10+ yrs", label: "in production", tone: "yellow" },
    {
      kind: "video",
      name: "larry-n-leonard",
      alt: "Larry N' Leonard adult animated pilot preview",
      tone: "#d8d8d8",
    },
    {
      kind: "img",
      src: `${U}/2026/05/anime-style-character-animation-driving-scene-magic-motion-studio.jpg`,
      alt: "Anime-style driving scene animation",
    },
  ],
  [
    {
      kind: "video",
      name: "3D-Animation",
      alt: "3D product animation preview",
      tone: "#989898",
    },
    { kind: "stat", big: "3–4 wks", label: "brief to final cut", tone: "pink" },
    {
      kind: "video",
      name: "Japanese-Style-Animation_2",
      alt: "Japanese-style anime animation preview",
      tone: "#141418",
    },
    {
      kind: "img",
      src: `${U}/2026/05/anime-action-fight-scene-character-animation-magic-motion-studio.jpg`,
      alt: "BitBrawl anime action fight scene",
    },
  ],
];
const speeds = ["90s", "110s", "100s"];

function TileView({ t }: { t: Tile }) {
  const box =
    "relative aspect-[4/5] overflow-hidden rounded-[20px] border border-line";
  if (t.kind === "stat")
    return (
      <div
        className={`${box} flex flex-col justify-end p-4 sm:p-5 ${t.tone === "yellow" ? "bg-yellow text-ink" : "bg-pink-ink text-paper"}`}
      >
        <span className="text-[24px] font-semibold leading-none tracking-[-0.03em] sm:text-[40px]">
          {t.big}
        </span>
        <span className="mt-2 text-[13px] sm:text-sm">{t.label}</span>
      </div>
    );
  if (t.kind === "video")
    return (
      <div className={box} style={{ background: t.tone }}>
        <PreviewVideo
          src={`/video/${t.name}-preview.mp4`}
          poster={`/video/${t.name}-poster-sm.webp`}
          label={t.alt}
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    );
  return (
    <div className={`${box} bg-[#1b1b22]`}>
      <Image
        src={t.src}
        alt={t.alt}
        fill

        sizes="(min-width: 1024px) 15vw, 30vw"
        className="object-cover"
      />
    </div>
  );
}

// Reel Selector media: the most commercial approved clip per service, captioned with the real project.
const CLIP: Record<string, { clip: string; caption: string; tone: string }> = {
  "/explainer-video-production/": { clip: "bitzer-ag-animated-explainer-video-final-magic-motion-studio", caption: "Bitzer AG · character-led 2D explainer", tone: "#c8e8f8" },
  "/anime-animation-studio/": { clip: "bitbrawl-final", caption: "BitBrawl · anime fight scene for a game launch", tone: "#080818" },
  "/2d-animation-studio/": { clip: "beebot-session1-animation", caption: "Bee-Bot · educational 2D series", tone: "#58b8e8" },
  "/motion-graphics-services/": { clip: "Video-05_Software-Development_V3", caption: "Enter Tech for INCO Academy · IT careers series", tone: "#182848" },
  "/3d-animation/": { clip: "3d-reel-final", caption: "3D character animation reel", tone: "#884828" },
};
const REEL: ReelService[] = copy.whatWeDo.items.map((i) => ({ title: i.title, href: i.href, body: i.body, ...CLIP[i.href] }));

const Accent = ({ children }: { children: React.ReactNode }) => (
  <span className="font-serif font-normal italic text-pink">{children}</span>
);
const H2 = ({
  a,
  b,
  className = "",
}: {
  a: string;
  b?: string;
  className?: string;
}) => <RevealHeading a={a} b={b} className={className} />;
const Sub = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <p
    className={`mt-4 max-w-[56ch] text-lg leading-relaxed text-muted ${className}`}
  >
    {children}
  </p>
);
const Wrap = ({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <section
    id={id}
    className={`mx-auto max-w-[1200px] px-4 py-[72px] [contain-intrinsic-size:auto_900px] [content-visibility:auto] sm:px-8 lg:py-[120px] ${className}`}
  >
    {children}
  </section>
);

export default function Home() {
  const h = getHome();
  // Facts from the case-study data and project files.
  const W = (slug: string) => allWork().find((w) => w.slug === slug)!;
  const card = (
    slug: string,
    x: Omit<
      ShowcaseItem,
      | "path"
      | "title"
      | "poster"
      | "preview"
      | "youtube"
      | "quote"
      | "facts"
      | "linkLabel"
    >,
  ): ShowcaseItem => {
    const w = W(slug);
    return {
      path: w.path,
      title: w.title,
      poster: w.video.poster,
      preview: w.video.preview || undefined,
      youtube: w.video.youtube,
      quote: w.quote,
      facts: w.facts,
      linkLabel: "Read case study",
      ...x,
    };
  };
  // Lead with the commercial explainer closest to the B2B buyer, then range. Short copy written to fit (no clamping).
  // TODO(owner): no SaaS/fintech/healthcare case study exists yet; swap the featured slot when one is approved.
  const windowItems: ShowcaseItem[] = [
    card("bitzer-ag", {
      chips: "2D explainer · Home services",
      headline: "A character-led explainer, scene by scene.",
      story: "Eight scenes that walk customers from planning to installation, in German.",
      result: { value: "8", label: "scenes" },
      second: { value: "1:06", label: "runtime" },
      need: "Explainer",
      cta: "Want an explainer like this? Get a price →",
      tint: "", tone: "#c8e8f8",
    }),
    card("enter-tech", {
      chips: "Explainer series · EdTech",
      headline: "Seven IT careers, explained.",
      story: "An explainer series for adult learners, one IT career per episode.",
      result: { value: "7", label: "episodes" },
      need: "Explainer",
      cta: "",
      tint: "", tone: "#182848",
    }),
    card("bitbrawl", {
      chips: "Anime · Game launch",
      headline: "210K+ views. Two launch videos.",
      story: "A cinematic 2D fight scene and trailer for a game launch.",
      result: { value: "210K+", label: "views on X" },
      need: "Anime",
      cta: "",
      tint: "", tone: "#080818",
    }),
    card("bee-bot", {
      chips: "2D · Kids education",
      headline: "Coding lessons kids actually watch.",
      story: "A 6-session series teaching ages 3 to 7 the basics of coding.",
      result: { value: "6", label: "sessions" },
      need: "2D animation",
      cta: "",
      tint: "", tone: "#58b8e8",
    }),
    card("larry-n-leonard", {
      chips: "2D · Comedy pilot",
      headline: "A pilot episode, built from a script.",
      story: "An adult comedy pilot, from the writer's script to final cut.",
      result: { value: "7 + 7", label: "characters · backgrounds" },
      need: "2D animation",
      cta: "",
      tint: "", tone: "#d8d8d8",
    }),
    card("sweden-rock-festival", {
      chips: "2D · Music festival",
      headline: "62 seconds of noir action.",
      story: "A noir action short in a high-contrast graphic style, plus a vertical cut.",
      result: { value: "1:02", label: "short film" },
      need: "2D animation",
      cta: "",
      tint: "", tone: "#080808",
    }),
    card("hyper-episode-2", {
      chips: "2D · Animated series",
      headline: "A neon city, episode by episode.",
      story: "Episode 2 of an animated series, from animatic to finished night city.",
      result: { value: "23", label: "background paintings" },
      need: "2D animation",
      cta: "",
      tint: "", tone: "#080808",
    }),
  ];
  // Held claim (owner, 2026-11-02): drop the FAQ paragraph citing "96%" until a source is confirmed.
  const faq = h.faq.items.map((f) => ({ ...f, a: stripHeldClaims(f.a) }));
  return (
    <>
      {/* 1. Hero */}
      <section className="mx-auto grid max-w-[1360px] gap-6 px-4 pt-4 sm:px-8 lg:grid-cols-2 lg:gap-8">
        <div className="glow flex flex-col justify-center gap-7 rounded-[28px] border border-line px-6 py-12 sm:px-12 sm:py-14 lg:min-h-[600px]">
          <span className="self-start rounded-full border border-line-2 bg-paper px-3.5 py-1.5 text-[13px] font-medium text-ink-2">
            {copy.hero.badge}
          </span>
          <h1 className="text-[clamp(44px,5.2vw,80px)] font-semibold leading-[0.98] tracking-[-0.04em]">
            {copy.hero.h1} <Accent>{copy.hero.h1Accent}</Accent>
          </h1>
          <p className="max-w-[44ch] text-lg leading-relaxed text-muted">
            {copy.hero.sub}
          </p>
          <div className="flex flex-wrap gap-3">
            <PrimaryCta>{copy.hero.primary}</PrimaryCta>
            <SecondaryCta />
          </div>
          <p className="text-sm text-muted">
            <span aria-hidden className="text-star">
              ★
            </span>{" "}
            <strong className="text-ink">5.0</strong> on Google ·{" "}
            <strong className="text-ink">1,000+</strong> videos ·{" "}
            <strong className="text-ink">3M+</strong> views · Reply in 1
            business day
          </p>
        </div>
        <div
          aria-label="Recent work"
          role="region"
          className="grid h-[460px] grid-cols-3 gap-3 overflow-hidden rounded-[28px] sm:h-[600px] sm:gap-4"
        >
          {cols.map((col, i) => (
            <div key={i} className="overflow-hidden">
              <div
                className={`flex flex-col gap-3 sm:gap-4 ${i === 1 ? "col-down" : "col-up"}`}
                style={{ animationDuration: speeds[i] }}
              >
                {[...col, ...col].map((t, j) => (
                  <div key={j} aria-hidden={j >= col.length || undefined}>
                    <TileView t={t} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Proof Band (stage) */}
      <ProofBand eyebrow="Trusted by startups, product teams and educators across the US" />

      {/* 4. Work: featured case + grid; one CTA + See all work underneath */}
      <WorkShowcase
        items={windowItems}
        heading={
          <>
            <H2 a={copy.results.h2} b={copy.results.h2Accent} />
            <Sub>{copy.results.sub}</Sub>
          </>
        }
        footer={
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <PrimaryCta />
            <TextLink href="/animation-portfolio/">See all work</TextLink>
          </div>
        }
      />

      {/* 5. Reel Selector + Industries (stage) */}
      <ReelSelector
        items={REEL}
        heading={
          <h2 className="text-[clamp(40px,4.6vw,64px)] font-semibold leading-[1.02] tracking-[-0.04em]">
            What we <span className="font-serif font-normal italic text-pink">make</span>
          </h2>
        }
        after={
          <>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
              <PrimaryCta />
              <Link href="/explainer-video-pricing/" className="uline inline-flex min-h-11 items-center text-[15px] text-on-stage-muted hover:text-on-stage">
                Explainer, 2D and motion prices are published; anime and 3D are quoted per project. See pricing →
              </Link>
            </div>
            <nav aria-label="Industries" className="mt-16 border-t hair pt-10">
              <p className="text-[clamp(24px,2.6vw,36px)] font-semibold leading-snug tracking-[-0.02em]">
                <span className="mr-3 font-serif font-normal italic text-on-stage-muted">Built for</span>
                {h.industries.items.map((c, i) => (
                  <span key={c.title}>
                    <Link href={c.href!} className="uline inline-block py-1 hover:text-amber">
                      {c.title}
                    </Link>
                    {i < h.industries.items.length - 1 && <span aria-hidden className="mx-3 text-on-stage-muted">·</span>}
                  </span>
                ))}
              </p>
            </nav>
          </>
        }
      />

      {/* 6. Why teams pick us: bento + stats */}
      <Wrap>
        <WhyBento
          heading={
            <>
              <H2 a={copy.why.h2} b={copy.why.h2Accent} />
              <Sub>{copy.why.sub}</Sub>
            </>
          }
        />
      </Wrap>

      {/* 7. Process as a story: "The making of your film" */}
      <MakingOf
        heading={
          <>
            <H2 a="The making of" b="your film." />
            <Sub>
              {copy.process.h2} {copy.process.h2Accent}
            </Sub>
          </>
        }
        cta={
          <div className="flex flex-wrap gap-3">
            <PrimaryCta />
            <SecondaryCta />
          </div>
        }
      />

      {/* 8. Reviews (live reviews, verbatim) */}
      <div className="stage stage-glow stage-in [--gx:15%] [--gy:0%]">
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <H2 a={copy.reviews.h2} b={copy.reviews.h2Accent} />
          <p className="text-sm text-on-stage-muted">
            <span aria-hidden className="mr-1.5 tracking-[2px] text-star">
              ★★★★★
            </span>
            <strong className="text-on-stage">5.0</strong> Google reviews
          </p>
        </div>
        {(() => {
          // Real reviews, verbatim and never trimmed. One pulled out large; three short ones as support;
          // the rest stay in the DOM (text parity) behind a disclosure.
          const all = h.reviews.items;
          const pick = (n: string) => all.find((r) => r.name.startsWith(n));
          const lead = pick("Angelo");
          const support = ["Tiny Pixel", "Azhar", "Ulmeken"].map(pick).filter(Boolean) as typeof all;
          const more = all.filter((r) => r !== lead && !support.includes(r));
          const Card = ({ r }: { r: (typeof all)[number] }) => (
            <figure className="flex h-full flex-col gap-4 rounded-[20px] border hair bg-stage-2 p-6">
              <span aria-label="5 out of 5 stars" className="tracking-[2px] text-star">★★★★★</span>
              <blockquote className="text-[15px] leading-relaxed">{r.text}</blockquote>
              <figcaption className="mt-auto text-sm">
                <strong className="font-semibold">{r.name}</strong>
                <span className="block text-on-stage-muted">{r.role}</span>
              </figcaption>
            </figure>
          );
          return (
            <>
              {lead && (
                <figure className="mt-10 grid items-center gap-8 border-y hair py-10 sm:py-14 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-12">
                  <div>
                    <span aria-label="5 out of 5 stars" className="text-lg tracking-[3px] text-star">★★★★★</span>
                    <blockquote className="mt-4 font-serif text-[clamp(28px,3.2vw,44px)] italic leading-[1.15] tracking-[-0.01em] text-on-stage">
                      {lead.text}
                    </blockquote>
                    <figcaption className="mt-6 text-base">
                      <strong className="font-semibold">{lead.name}</strong>
                      <span className="text-on-stage-muted"> · {lead.role}</span>
                    </figcaption>
                  </div>
                  <Link
                    href="/larry-n-leonard-adult-animated-comedy-pilot/"
                    className="group block overflow-hidden rounded-[16px] border hair bg-[#d8d8d8]"
                  >
                    <Image
                      src="/video/larry-n-leonard-poster.webp"
                      alt="Larry N' Leonard pilot, the project behind this review"
                      width={640}
                      height={360}
                      sizes="(min-width: 1024px) 380px, 90vw"
                      className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="flex min-h-11 items-center justify-between bg-stage-2 px-4 py-3 text-sm font-semibold text-on-stage">
                      See the project <span aria-hidden>→</span>
                    </span>
                  </Link>
                </figure>
              )}
              <ul className="mt-4 grid gap-4 md:grid-cols-3">
                {support.map((r) => (
                  <li key={r.name}>
                    <Card r={r} />
                  </li>
                ))}
              </ul>
              {more.length > 0 && (
                <details className="group mt-4">
                  <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                    More reviews ({more.length})
                    <span aria-hidden className="transition group-open:rotate-45">+</span>
                  </summary>
                  <ul className="mt-4 grid gap-4 md:grid-cols-2">
                    {more.map((r) => (
                      <li key={r.name}>
                        <Card r={r} />
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </>
          );
        })()}
      </Wrap>
      </div>

      {/* 9. FAQ (answers in the DOM) + blog links */}
      <section className="mx-auto max-w-[960px] px-4 py-[72px] [contain-intrinsic-size:auto_1400px] [content-visibility:auto] sm:px-8 lg:py-[120px]">
        <H2 a={copy.faq.h2} b={copy.faq.h2Accent} className="text-center" />
        <div className="mt-10 flex flex-col gap-3">
          {faq.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-line bg-panel"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 px-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span
                  aria-hidden
                  className="text-faint transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div
                className="prose-live px-6 pb-5 text-base leading-relaxed text-muted"
                dangerouslySetInnerHTML={{ __html: f.a }}
              />
            </details>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-line p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-faint">
            Learn before you buy
          </p>
          <ul className="mt-3 flex flex-col gap-2">
            {h.blog.items.map((b) => (
              <li key={b.href}>
                <Link
                  href={b.href}
                  className="inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline"
                >
                  {b.title} →
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={h.blog.all.href}
                className="inline-flex min-h-11 items-center text-sm text-muted underline underline-offset-4"
              >
                {h.blog.all.label}
              </Link>
            </li>
          </ul>
        </div>
      </section>
      {/* Closing: booking stage (runs into the stage footer) */}
      <section id="book" className="stage stage-glow stage-in [--gx:50%] [--gy:100%]">
        <div className="mx-auto max-w-[1200px] px-4 py-20 sm:px-8 lg:py-28">
          <h2 className="text-center text-[clamp(38px,4.4vw,64px)] font-semibold tracking-[-0.04em]">
            {copy.book.h2} <Accent>{copy.book.h2Accent}</Accent>
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-center text-[17px] text-on-stage-muted">
            {copy.book.sub}
          </p>
          <QuotePanel calendly={site.calendly} proof />
        </div>
      </section>

      <StickyCta />
    </>
  );
}
