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
import { WhyBento } from "@/components/home/WhyBento";
import { ServicesMarquee } from "@/components/home/ServicesMarquee";
import { MakingOf } from "@/components/home/MakingOf";
import { ProofStrip } from "@/components/home/ProofStrip";
import {
  Code2,
  HeartPulse,
  LineChart,
  ShoppingBag,
  Brain,
  type LucideIcon,
} from "lucide-react";
import { RevealHeading } from "@/components/RevealHeading";
import { allWork } from "@/lib/work";
import { QuotePanel } from "@/components/QuotePanel";
import { StickyCta } from "@/components/StickyCta";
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

function TileView({ t, eager }: { t: Tile; eager: boolean }) {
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
        <span className="mt-2 text-xs sm:text-sm">{t.label}</span>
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

// Industry line icons (lucide, 1.5px), keyed by the live card title.
const INDUSTRY_ICON: Record<string, LucideIcon> = {
  "SaaS & Software": Code2,
  "FinTech & Finance": LineChart,
  "Healthcare & MedTech": HeartPulse,
  "eCommerce & Retail": ShoppingBag,
  "AI & Deep Tech": Brain,
};
// Small looping visual per service (muted preview, max 2 play at once). Tone = poster colour fallback.
const SERVICE_LOOP: Record<string, { name: string; tone: string }> = {
  "/explainer-video-production/": { name: "bitzer-ag-animated-explainer-video-final-magic-motion-studio", tone: "#c8e8f8" },
  "/anime-animation-studio/": { name: "Japanese-Style-Animation_2", tone: "#141418" },
  "/2d-animation-studio/": { name: "larry-n-leonard", tone: "#d8d8d8" },
  "/motion-graphics-services/": { name: "Video-05_Software-Development_V3", tone: "#182848" },
  "/3d-animation/": { name: "3D-Animation", tone: "#989898" },
};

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
            <a
              href="#book"
              className="inline-flex min-h-12 items-center rounded-full bg-yellow px-6 font-semibold text-ink hover:brightness-95"
            >
              {copy.hero.primary}
            </a>
            <a
              href={site.calendly}
              className="inline-flex min-h-12 items-center rounded-full border border-line-3 bg-paper px-6 font-medium hover:border-ink"
            >
              Book a call
            </a>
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
                    <TileView t={t} eager={j === 0 && i === 0} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Proof strip */}
      <ProofStrip />

      {/* 3. Services marquee */}
      <div className="mt-10 lg:mt-14">
        <ServicesMarquee />
      </div>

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
            <a
              href="#book"
              className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 py-3 text-center font-semibold leading-snug text-paper hover:bg-ink-2"
            >
              Want results like these? Get a price in 24h
            </a>
            <Link
              href="/animation-portfolio/"
              className="inline-flex min-h-12 items-center font-semibold underline-offset-4 hover:underline"
            >
              See all work →
            </Link>
          </div>
        }
      />

      {/* 5. What we do + industries */}
      <Wrap>
        <H2 a={copy.whatWeDo.h2} />
        {/* Balanced 2 + 3 layout (no orphan cell); prices live on /pricing/ so every service is treated the same. */}
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {copy.whatWeDo.items.map((i, n) => {
            const v = SERVICE_LOOP[i.href];
            return (
              <li
                key={i.href}
                className={n < 2 ? "md:col-span-1 lg:col-span-3" : n === 4 ? "md:col-span-2 lg:col-span-2" : "lg:col-span-2"}
              >
                <Link
                  href={i.href}
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-paper transition-colors hover:border-ink"
                >
                  {v && (
                    <span
                      className={`relative block overflow-hidden ${n < 2 ? "aspect-[16/7]" : "aspect-[16/8]"}`}
                      style={{ background: v.tone }}
                    >
                      <PreviewVideo
                        src={`/video/${v.name}-preview.mp4`}
                        poster={`/video/${v.name}-poster-sm.webp`}
                        label={`${i.title} sample loop`}
                        className="absolute inset-0 size-full object-cover"
                      />
                    </span>
                  )}
                  <span className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-semibold group-hover:text-pink-ink">
                      {i.title} <span aria-hidden>→</span>
                    </h3>
                    <span className="mt-1.5 text-[15px] text-muted">{i.body}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-[15px] text-muted">
          Explainer, 2D and motion prices are published; anime and 3D are quoted per project.{" "}
          <Link href="/explainer-video-pricing/" className="font-semibold text-ink underline underline-offset-4">
            See pricing →
          </Link>
        </p>
        <h3 className="mt-12 text-sm font-semibold uppercase tracking-[0.08em] text-faint">
          Industries
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {h.industries.items.map((c) => (
            <li key={c.title}>
              <Link
                href={c.href!}
                className="group flex h-full items-start gap-3 rounded-2xl border border-line p-4 hover:border-ink"
              >
                {(() => {
                  const Icon = INDUSTRY_ICON[c.title];
                  return Icon ? (
                    <Icon
                      aria-hidden
                      size={22}
                      strokeWidth={1.5}
                      className="mt-0.5 shrink-0 text-ink group-hover:text-pink-ink"
                    />
                  ) : null;
                })()}
                <span>
                  <span className="block font-semibold">{c.title}</span>
                  <span className="block text-sm text-muted">{c.cta}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Wrap>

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
          <a
            href="#book"
            className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-semibold text-paper hover:bg-ink-2"
          >
            Start your film
          </a>
        }
      />

      {/* 8. Reviews (live reviews, verbatim) */}
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <H2 a={copy.reviews.h2} b={copy.reviews.h2Accent} />
          <p className="text-sm text-muted">
            <span aria-hidden className="mr-1.5 tracking-[2px] text-star">
              ★★★★★
            </span>
            <strong className="text-ink">5.0</strong> Google reviews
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
            <figure className="flex h-full flex-col gap-4 rounded-[20px] border border-line bg-panel p-6">
              <span aria-label="5 out of 5 stars" className="tracking-[2px] text-star">★★★★★</span>
              <blockquote className="text-[15px] leading-relaxed">{r.text}</blockquote>
              <figcaption className="mt-auto text-sm">
                <strong className="font-semibold">{r.name}</strong>
                <span className="block text-muted">{r.role}</span>
              </figcaption>
            </figure>
          );
          return (
            <>
              {lead && (
                <figure className="mt-10 grid items-center gap-8 rounded-[28px] border border-line bg-yellow-tint p-6 sm:p-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-12">
                  <div>
                    <span aria-label="5 out of 5 stars" className="text-lg tracking-[3px] text-star">★★★★★</span>
                    <blockquote className="mt-4 font-serif text-[clamp(28px,3.2vw,44px)] italic leading-[1.15] tracking-[-0.01em] text-ink">
                      {lead.text}
                    </blockquote>
                    <figcaption className="mt-6 text-base">
                      <strong className="font-semibold">{lead.name}</strong>
                      <span className="text-muted"> · {lead.role}</span>
                    </figcaption>
                  </div>
                  <Link
                    href="/larry-n-leonard-adult-animated-comedy-pilot/"
                    className="group block overflow-hidden rounded-[20px] border border-line bg-[#d8d8d8]"
                  >
                    <Image
                      src="/video/larry-n-leonard-poster.webp"
                      alt="Larry N' Leonard pilot, the project behind this review"
                      width={640}
                      height={360}
                      sizes="(min-width: 1024px) 380px, 90vw"
                      className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="flex min-h-11 items-center justify-between bg-paper px-4 py-3 text-sm font-semibold">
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

      {/* 9. FAQ (answers in the DOM) + blog links */}
      <section className="mx-auto max-w-[960px] px-4 py-[72px] [contain-intrinsic-size:auto_1400px] [content-visibility:auto] sm:px-8 lg:py-[120px]">
        <H2 a={copy.faq.h2} b={copy.faq.h2Accent} className="text-center" />
        <div className="mt-10 flex flex-col gap-3">
          {faq.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-line bg-panel px-6 py-5"
            >
              <summary className="flex cursor-pointer list-none justify-between gap-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span
                  aria-hidden
                  className="text-faint transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div
                className="prose-live mt-3.5 text-base leading-relaxed text-muted"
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
                  className="font-medium underline-offset-4 hover:underline"
                >
                  {b.title} →
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={h.blog.all.href}
                className="text-sm text-muted underline underline-offset-4"
              >
                {h.blog.all.label}
              </Link>
            </li>
          </ul>
        </div>
      </section>
      {/* Closing: booking panel */}
      <Wrap id="book">
        <div className="glow-center rounded-[32px] border border-line px-5 py-14 sm:p-16 lg:p-20">
          <h2 className="text-center text-[clamp(38px,4.4vw,64px)] font-semibold tracking-[-0.04em]">
            {copy.book.h2} <Accent>{copy.book.h2Accent}</Accent>
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-center text-[17px] text-muted">
            {copy.book.sub}
          </p>
          <QuotePanel calendly={site.calendly} proof />
        </div>
      </Wrap>

      <StickyCta />
    </>
  );
}
