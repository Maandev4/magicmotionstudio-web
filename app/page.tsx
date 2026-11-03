import Image from "next/image";
import Link from "next/link";
import { getHome } from "@/lib/home";
import { toMetadata } from "@/lib/seo";
import site from "@/content/site.json";
import copy from "@/content/copy/home.json";
import { PreviewVideo } from "@/components/PreviewVideo";
import { ResultsWindow, type WindowItem } from "@/components/home/ResultsWindow";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { allWork } from "@/lib/work";
import { QuotePanel } from "@/components/QuotePanel";
import { StickyCta } from "@/components/StickyCta";
import { stripHeldClaims } from "@/lib/render";
import { ReviewCard } from "@/components/home/ReviewCard";

export const dynamic = "force-static";
export function generateMetadata() {
  return toMetadata(getHome().doc);
}

const U = "/wp-content/uploads";
type Tile = { kind: "img"; src: string; alt: string } | { kind: "video"; name: string; alt: string } | { kind: "stat"; big: string; label: string; tone: "yellow" | "pink" };

// Calmer hero: three equal columns, all tiles 4:5, two stat tiles total, slow drift.
const cols: Tile[][] = [
  [
    { kind: "img", src: `${U}/2026/05/anime-female-warrior-character-design-animation-magic-motion-studio.jpg`, alt: "Anime female warrior character design by Magic Motion Studio" },
    { kind: "video", name: "bitzer-ag-animated-explainer-video-final-magic-motion-studio", alt: "Bitzer AG 2D explainer video preview" },
    { kind: "stat", big: "$2,500", label: "starting price", tone: "yellow" },
  ],
  [
    { kind: "video", name: "larry-n-leonard", alt: "Larry N' Leonard adult animated pilot preview" },
    { kind: "img", src: `${U}/2026/05/anime-style-character-animation-driving-scene-magic-motion-studio.jpg`, alt: "Anime-style driving scene animation" },
    { kind: "video", name: "Japanese-Style-Animation_2", alt: "Japanese-style anime animation preview" },
  ],
  [
    { kind: "video", name: "Video-05_Software-Development_V3", alt: "Enter Tech software development explainer preview" },
    { kind: "stat", big: "3–4 wks", label: "brief to final cut", tone: "pink" },
    { kind: "img", src: `${U}/2026/05/anime-action-fight-scene-character-animation-magic-motion-studio.jpg`, alt: "BitBrawl anime action fight scene" },
  ],
];
const speeds = ["90s", "110s", "100s"];

function TileView({ t, eager }: { t: Tile; eager: boolean }) {
  const box = "relative aspect-[4/5] overflow-hidden rounded-[20px] border border-line";
  if (t.kind === "stat")
    return (
      <div className={`${box} flex flex-col justify-end p-4 sm:p-5 ${t.tone === "yellow" ? "bg-yellow text-ink" : "bg-pink-ink text-paper"}`}>
        <span className="text-[24px] font-semibold leading-none tracking-[-0.03em] sm:text-[40px]">{t.big}</span>
        <span className="mt-2 text-xs sm:text-sm">{t.label}</span>
      </div>
    );
  if (t.kind === "video")
    return (
      <div className={box}>
        <PreviewVideo src={`/video/${t.name}-preview.mp4`} poster={`/video/${t.name}-poster-sm.webp`} label={t.alt} className="absolute inset-0 size-full object-cover" />
      </div>
    );
  return (
    <div className={box}>
      <Image src={t.src} alt={t.alt} fill priority={eager} sizes="(min-width: 1024px) 15vw, 30vw" className="object-cover" />
    </div>
  );
}

const Accent = ({ children }: { children: React.ReactNode }) => <span className="font-serif font-normal italic text-pink">{children}</span>;
const H2 = ({ a, b, className = "" }: { a: string; b?: string; className?: string }) => (
  <h2 className={`text-[clamp(34px,3.8vw,56px)] font-semibold leading-[1.04] tracking-[-0.035em] ${className}`}>
    {a} {b && <Accent>{b}</Accent>}
  </h2>
);
const Sub = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <p className={`mt-4 max-w-[56ch] text-lg leading-relaxed text-muted ${className}`}>{children}</p>;
const Wrap = ({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) => (
  <section id={id} className={`mx-auto max-w-[1360px] px-4 pt-24 sm:px-8 lg:pt-32 ${className}`}>
    {children}
  </section>
);

export default function Home() {
  const h = getHome();
  // Stack order (owner): BitBrawl, Larry, Bitzer, Bee-Bot, then the rest. 3D reel goes in the strip.
  // Homepage results (owner order). Facts from the case-study data and project files.
  const W = (slug: string) => allWork().find((w) => w.slug === slug)!;
  const card = (slug: string, x: Omit<WindowItem, "path" | "title" | "poster" | "preview" | "youtube" | "quote" | "facts" | "linkLabel" | "story">) => {
    const w = W(slug);
    return { path: w.path, title: w.title, poster: w.video.poster, preview: w.video.preview || undefined, youtube: w.video.youtube, quote: w.quote, facts: w.facts, linkLabel: "Read case study", story: w.summary, ...x };
  };
  const windowItems: WindowItem[] = [
    card("sweden-rock-festival", { chips: "2D · Music festival", headline: "62 seconds of noir action.", result: { value: "1:02", label: "short film" }, second: { value: "4K", label: "film + vertical cut" }, need: "2D animation", cta: "Want a festival promo like this? Get a price →", tint: "200 40 40" }),
    card("bitbrawl", { chips: "Anime · Game launch", headline: "210K+ views. Two launch videos.", result: { value: "210K+", label: "views on X" }, second: { value: "2", label: "launch videos" }, need: "Anime", cta: "Want an anime trailer like this? Get a price →", tint: "120 60 200" }),
    card("bee-bot", { chips: "2D · Kids education", headline: "Coding lessons kids actually watch.", result: { value: "6", label: "sessions" }, second: { value: "Ages 3–7", label: "early childhood" }, need: "2D animation", cta: "Want an educational series like this? Get a price →", tint: "60 160 230" }),
    card("larry-n-leonard", { chips: "2D · Adult comedy pilot", headline: "A pilot episode, built from a script.", result: { value: "1:06", label: "pilot episode" }, second: { value: "7 + 7", label: "characters · backgrounds" }, need: "2D animation", cta: "Want a pilot like this? Get a price →", tint: "220 170 80" }),
    card("hyper-episode-2", { chips: "2D · Animated series", headline: "A neon city, episode by episode.", result: { value: "23", label: "background paintings" }, second: { value: "1:28", label: "episode" }, need: "2D animation", cta: "Want an animated series like this? Get a price →", tint: "40 120 220" }),
    {
      path: "/animation-portfolio/",
      linkLabel: "View in portfolio",
      title: "Lobee Learning",
      chips: "2D · Kids education series",
      headline: "A kids' learning series, episode one.",
      story: "A 2D educational kids series: character designs, scripts and storyboards, then finished episodes.",
      result: { value: "1:54", label: "episode 1" },
      second: { value: "10", label: "storyboards" },
      poster: "/video/lobee-video-01-poster.webp",
      preview: "/video/lobee-video-01-preview.mp4",
      youtube: "NAr6JLkMdpo",
      facts: ["Space-lab lesson with recurring characters", "Scripts for the first 6 episodes"],
      need: "2D animation",
      cta: "Want a kids' series like this? Get a price →",
      tint: "70 90 200",
    },
  ];
  // Held claim (owner, 2026-11-02): drop the FAQ paragraph citing "96%" until a source is confirmed.
  const faq = h.faq.items.map((f) => ({ ...f, a: stripHeldClaims(f.a) }));
  return (
    <>
      {/* 1. Hero */}
      <section className="mx-auto grid max-w-[1360px] gap-6 px-4 pt-4 sm:px-8 lg:grid-cols-2 lg:gap-8">
        <div className="glow flex flex-col justify-center gap-7 rounded-[28px] border border-line px-6 py-12 sm:px-12 sm:py-14 lg:min-h-[640px]">
          <span className="self-start rounded-full border border-line-2 bg-paper px-3.5 py-1.5 text-[13px] font-medium text-ink-2">{copy.hero.badge}</span>
          <h1 className="text-[clamp(44px,5.2vw,80px)] font-semibold leading-[0.98] tracking-[-0.04em]">
            {copy.hero.h1} <Accent>{copy.hero.h1Accent}</Accent>
          </h1>
          <p className="max-w-[44ch] text-lg leading-relaxed text-muted">{copy.hero.sub}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#book" className="inline-flex min-h-12 items-center rounded-full bg-yellow px-6 font-semibold text-ink hover:brightness-95">
              {copy.hero.primary}
            </a>
            <a href="#reel" className="inline-flex min-h-12 items-center rounded-full border border-line-3 bg-paper px-6 font-medium hover:border-ink">
              ▶ {copy.hero.secondary}
            </a>
          </div>
          <ul className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-sm text-muted">
            <li>
              <span aria-hidden className="mr-1.5 tracking-[2px] text-star">★★★★★</span>
              <strong className="text-ink">5.0</strong> on Google
            </li>
            <li aria-hidden className="text-line-3">|</li>
            <li>
              <strong className="text-ink">1,000+</strong> videos delivered
            </li>
            <li aria-hidden className="text-line-3">|</li>
            <li>
              From <strong className="text-ink">$2,500</strong>
            </li>
          </ul>
        </div>
        <div aria-label="Recent work" role="region" className="grid h-[460px] grid-cols-3 gap-3 overflow-hidden rounded-[28px] sm:h-[640px] sm:gap-4">
          {cols.map((col, i) => (
            <div key={i} className="overflow-hidden">
              <div className={`flex flex-col gap-3 sm:gap-4 ${i === 1 ? "col-down" : "col-up"}`} style={{ animationDuration: speeds[i] }}>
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

      {/* 2. Logo strip */}
      <section className="mx-auto max-w-[1360px] px-4 pt-16 text-center sm:px-8 lg:pt-20">
        <p className="text-[clamp(20px,2vw,26px)] tracking-[-0.02em] text-ink-2">{copy.logos.headline}</p>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {copy.logos.pills.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-2 bg-paper px-5 text-sm hover:border-ink">
                <span className="font-semibold">{p.name}</span>
                <span className="text-faint">{p.format}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Results: pinned 3-row window (6 projects); then the studio reel block. */}
      <ResultsWindow
        items={windowItems}
        heading={
          <>
            <H2 a={copy.results.h2} b={copy.results.h2Accent} />
            <Sub>{copy.results.sub}</Sub>
          </>
        }
      />
      <Wrap>
        <p className="text-center">
          <Link href="/animation-portfolio/" className="inline-flex min-h-14 items-center rounded-full bg-ink px-8 text-lg font-semibold text-paper hover:bg-ink-2">
            See all work →
          </Link>
        </p>
        <div id="reel" className="mt-24 grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <H2 a="The studio" b="reel." />
            <Sub>Two minutes of explainers, anime and 2D from the Magic Motion Studio team.</Sub>
            <a href="#book" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-yellow px-6 font-semibold text-ink hover:brightness-95">
              Get a price in 24h
            </a>
          </div>
          <YouTubeFacade embed={h.work.reel} title={h.work.reelTitle} />
        </div>
      </Wrap>

      {/* 5. Why us */}
      <Wrap>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <H2 a={copy.why.h2} b={copy.why.h2Accent} />
            <Sub>One studio for script, art, voice, animation and sound. Fixed price, fixed timeline.</Sub>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {copy.why.stats.map((s) => (
                <div key={s.value} className="rounded-2xl border border-line-2 bg-panel p-4">
                  <dt className="text-xl font-semibold sm:text-2xl">{s.value}</dt>
                  <dd className="mt-1 text-[13px] text-faint">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {copy.why.points.map((p) => (
              <li key={p.title} className="rounded-[20px] border border-line p-6">
                <h3 className="text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Wrap>

      {/* 6. Comparison */}
      <Wrap>
        <h2 className="text-center text-[clamp(34px,3.8vw,56px)] font-semibold leading-[1.04] tracking-[-0.035em]">
          {copy.compare.h2}
          <br />
          <Accent>{copy.compare.h2Accent}</Accent>
        </h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3.5 rounded-[20px] border-2 border-ink p-7" style={{ background: "radial-gradient(120% 70% at 50% 120%, rgb(255 197 49 / .55), rgb(255 61 139 / .15) 45%, rgb(255 255 255 / 0) 75%), #fff" }}>
            <Image src="/brand/logo-ink.png" alt="Magic Motion Studio" width={120} height={30} className="h-[30px] w-auto self-start" />
            {["Script, art, voice, animation, sound in house", "Fixed, published pricing", "3–4 week delivery", "Anime + explainer specialists", "You own every file"].map((p) => (
              <p key={p} className="flex gap-2.5 text-[15px]">
                <span aria-hidden className="font-bold text-pink-ink">✓</span>
                {p}
              </p>
            ))}
          </div>
          {[
            { name: "In-house team", sum: "Deep product knowledge, slow to scale.", items: [["+", "Knows your product"], ["−", "Hiring takes months"], ["−", "Salaries + software"], ["−", "One or two styles"]] },
            { name: "Freelancers", sum: "Affordable, but inconsistent.", items: [["+", "Lower cost"], ["−", "Quality varies"], ["−", "You manage everything"], ["−", "Availability risk"]] },
            { name: "Large agencies", sum: "Great work, big retainers.", items: [["+", "High creative bar"], ["−", "Long timelines"], ["−", "Quote walls"], ["−", "Premium pricing"]] },
          ].map((a) => (
            <div key={a.name} className="flex flex-col gap-3.5 rounded-[20px] border border-line-2 bg-panel p-7">
              <h3 className="text-lg font-semibold">{a.name}</h3>
              <p className="text-sm text-faint">{a.sum}</p>
              {a.items.map(([m, x]) => (
                <p key={x} className="flex gap-2.5 text-[15px] text-muted">
                  <span aria-hidden className={`font-bold ${m === "+" ? "text-[#1e8a57]" : "text-[#c62f2f]"}`}>{m}</span>
                  <span>
                    <span className="sr-only">{m === "+" ? "Pro: " : "Con: "}</span>
                    {x}
                  </span>
                </p>
              ))}
            </div>
          ))}
        </div>
      </Wrap>

      {/* 7. Process */}
      <Wrap>
        <H2 a={copy.process.h2} b={copy.process.h2Accent} />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.process.steps.map((s, i) => (
            <li key={s.n} className={`rounded-[20px] border border-line p-6 ${i % 2 ? "bg-pink-tint" : "bg-yellow-tint"}`}>
              <div className="flex justify-between text-[13px] text-muted">
                <span>{s.n}</span>
                <span>{s.time}</span>
              </div>
              <h3 className="mt-10 text-[22px] font-semibold">{s.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </Wrap>

      {/* 8. Testimonials (live reviews, verbatim) */}
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <H2 a={copy.reviews.h2} b={copy.reviews.h2Accent} />
          <p className="text-sm text-muted">
            <span aria-hidden className="mr-1.5 tracking-[2px] text-star">★★★★★</span>
              <strong className="text-ink">5.0</strong> Google reviews
          </p>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {h.reviews.items.map((r) => (
            <li key={r.name} className="flex">
              <ReviewCard {...r} />
            </li>
          ))}
        </ul>
      </Wrap>

      {/* 9. Booking panel */}
      <Wrap id="book">
        <div className="glow-center rounded-[32px] border border-line px-5 py-14 sm:p-16 lg:p-20">
          <h2 className="text-center text-[clamp(38px,4.4vw,64px)] font-semibold tracking-[-0.04em]">
            {copy.book.h2} <Accent>{copy.book.h2Accent}</Accent>
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-center text-[17px] text-muted">{copy.book.sub}</p>
          <QuotePanel calendly={site.calendly} />
        </div>
      </Wrap>

      {/* 10. What we do (condensed SEO + industry links) */}
      <Wrap>
        <H2 a={copy.whatWeDo.h2} />
        <ul className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
          {copy.whatWeDo.items.map((i) => (
            <li key={i.href} className="border-t border-line pt-5">
              <Link href={i.href} className="group">
                <h3 className="text-lg font-semibold group-hover:text-pink-ink">{i.title} →</h3>
              </Link>
              <p className="mt-1.5 text-[15px] text-muted">{i.body}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-12 text-sm font-semibold uppercase tracking-[0.08em] text-faint">Industries</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {h.industries.items.map((c) => (
            <li key={c.title}>
              <Link href={c.href!} className="flex h-full items-start gap-3 rounded-2xl border border-line p-4 hover:border-ink">
                <span aria-hidden className="text-xl">{c.icon}</span>
                <span>
                  <span className="block font-semibold">{c.title}</span>
                  <span className="block text-sm text-muted">{c.cta}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Wrap>

      {/* 11. FAQ (answers in the DOM) + blog links */}
      <section className="mx-auto max-w-[960px] px-4 pt-24 sm:px-8 lg:pt-32">
        <H2 a={copy.faq.h2} b={copy.faq.h2Accent} className="text-center" />
        <div className="mt-10 flex flex-col gap-3">
          {faq.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-panel px-6 py-5">
              <summary className="flex cursor-pointer list-none justify-between gap-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span aria-hidden className="text-faint transition group-open:rotate-45">+</span>
              </summary>
              <div className="prose-live mt-3.5 text-base leading-relaxed text-muted" dangerouslySetInnerHTML={{ __html: f.a }} />
            </details>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-line p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-faint">Learn before you buy</p>
          <ul className="mt-3 flex flex-col gap-2">
            {h.blog.items.map((b) => (
              <li key={b.href}>
                <Link href={b.href} className="font-medium underline-offset-4 hover:underline">
                  {b.title} →
                </Link>
              </li>
            ))}
            <li>
              <Link href={h.blog.all.href} className="text-sm text-muted underline underline-offset-4">
                {h.blog.all.label}
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <StickyCta />
    </>
  );
}
