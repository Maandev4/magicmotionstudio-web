import Image from "next/image";
import Link from "next/link";
import { getHome } from "@/lib/home";
import { toMetadata } from "@/lib/seo";
import site from "@/content/site.json";
import copy from "@/content/copy/home.json";
import {
  WorkShowcase,
  type ShowcaseItem,
} from "@/components/home/WorkShowcase";
import { Hero } from "@/components/home/Hero";
import type { StripTile } from "@/components/home/Filmstrip";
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

// Living Filmstrip (hero). Commercial work first, then range. Verified proof only, placed next to its project.
// Only BitBrawl has a real storyboard frame aligned to its shot (SC017: animatic board → final trailer shot).
const V = "/video";
const STRIP: StripTile[] = [
  { kind: "work", name: "Bitzer AG", type: "2D explainer", href: "/bitzer-ag-animated-explainer-video/", clip: `${V}/bitzer-ag-business-preview.mp4`, still: `${V}/bitzer-ag-business-poster.webp`, stillSm: `${V}/bitzer-ag-business-poster-sm.webp`, ratio: "wide", tone: "#78d8d8" },
  { kind: "proof", tone: "ivory", big: "5.0", label: "\u2605\u2605\u2605\u2605\u2605 Google rating" },
  { kind: "work", name: "Enter Tech", type: "Explainer series", href: "/educational-animation-series/", clip: `${V}/Video-05_Software-Development_V3-preview.mp4`, still: `${V}/Video-05_Software-Development_V3-poster.webp`, stillSm: `${V}/Video-05_Software-Development_V3-poster-sm.webp`, ratio: "wide", tone: "#182848" },
  { kind: "work", name: "BitBrawl", type: "Anime game trailer", href: "/bitbrawl/", clip: `${V}/bitbrawl-sc017-final.mp4`, still: `${V}/bitbrawl-sc017-final.webp`, board: `${V}/bitbrawl-sc017-board.webp`, ratio: "wide", tone: "#c87850" },
  { kind: "proof", tone: "ink", big: "210K+", label: "views on X for the BitBrawl launch videos" },
  { kind: "work", name: "Bee-Bot", type: "Educational 2D series", href: "/bee-bot-educational-animation/", clip: `${V}/beebot-session1-animation-preview.mp4`, still: `${V}/beebot-session1-animation-poster.webp`, stillSm: `${V}/beebot-session1-animation-poster-sm.webp`, ratio: "std", tone: "#58b8e8" },
  { kind: "work", name: "3D character reel", type: "3D animation", href: "/work/3d-character-animation-reel/", clip: `${V}/3d-reel-final-preview.mp4`, still: `${V}/3d-reel-final-poster.webp`, stillSm: `${V}/3d-reel-final-poster-sm.webp`, ratio: "portrait", tone: "#884828" },
  { kind: "work", name: "Larry N' Leonard", type: "Adult comedy pilot", href: "/larry-n-leonard-adult-animated-comedy-pilot/", clip: `${V}/larry-n-leonard-preview.mp4`, still: `${V}/larry-n-leonard-poster.webp`, stillSm: `${V}/larry-n-leonard-poster-sm.webp`, ratio: "wide", tone: "#d8d8d8" },
  { kind: "proof", tone: "ivory", quote: true, big: "\u201cThis was by far my best experience. Communicative, professional, and more importantly efficient with A grade skill.\u201d", label: "Angelo C., creator of Larry N\u2019 Leonard" },
  { kind: "work", name: "Hyper", type: "Animated series", href: "/work/hyper-episode-2/", clip: `${V}/hyper-ep02-preview.mp4`, still: `${V}/hyper-ep02-poster.webp`, stillSm: `${V}/hyper-ep02-poster-sm.webp`, ratio: "portrait", tone: "#080808" },
  { kind: "work", name: "Sweden Rock Festival", type: "Noir action short", href: "/work/sweden-rock-festival/", clip: `${V}/noir-action-animation-preview.mp4`, still: `${V}/noir-action-animation-poster.webp`, stillSm: `${V}/noir-action-animation-poster-sm.webp`, ratio: "wide", tone: "#080808" },
];

// Reel Selector media: the most commercial approved clip per service, captioned with the real project.
const CLIP: Record<string, { clip: string; caption: string; tone: string }> = {
  "/explainer-video-production/": { clip: "bitzer-ag-business", caption: "Bitzer AG · 2D explainer for a plumbing and renovation company", tone: "#78d8d8" },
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
      tint: "", tone: "#78d8d8",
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
  // Featured Bitzer uses the business-context cut (van, technician), not the bathroom close-up.
  windowItems[0] = { ...windowItems[0], poster: "/video/bitzer-ag-business-poster.webp", preview: "/video/bitzer-ag-business-preview.mp4" };
  // Held claim (owner, 2026-11-02): drop the FAQ paragraph citing "96%" until a source is confirmed.
  const faq = h.faq.items.map((f) => ({ ...f, a: stripHeldClaims(f.a) }));
  return (
    <>
      {/* 1. Hero (opening shot) */}
      <Hero tiles={STRIP} reel={h.work.reel} reelTitle={h.work.reelTitle} />

      {/* 2. Proof Band (stage, rounded top edge over the paper hero) */}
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
      {/* No content-visibility here: axe/Lighthouse misread the stage background in skipped sections. */}
      <section className="mx-auto max-w-[1200px] px-4 py-[72px] sm:px-8 lg:py-[120px]">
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
                    <blockquote className="mt-4 font-[family-name:var(--font-display)] text-[clamp(24px,2.6vw,36px)] font-bold leading-[1.2] tracking-[-0.02em] text-on-stage">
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
      </section>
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
