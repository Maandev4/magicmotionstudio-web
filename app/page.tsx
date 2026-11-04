import Image from "next/image";
import Link from "next/link";
import { getHome } from "@/lib/home";
import { toMetadata } from "@/lib/seo";
import site from "@/content/site.json";
import copy from "@/content/copy/home.json";
import { WorkRows, type WorkRow } from "@/components/home/WorkRows";
import { Hero } from "@/components/home/Hero";
import { ProofBand } from "@/components/home/ProofBand";
import { ReelSelector, type ReelService } from "@/components/home/ReelSelector";
import { NoSurprises } from "@/components/home/NoSurprises";
import { MakingOf } from "@/components/home/MakingOf";
import { RevealHeading } from "@/components/RevealHeading";
import { allWork } from "@/lib/work";
import { QuotePanel } from "@/components/QuotePanel";
import { StickyCta } from "@/components/StickyCta";
import { PrimaryCta } from "@/components/Button";
import { stripHeldClaims } from "@/lib/render";

export const dynamic = "force-static";
export function generateMetadata() {
  return toMetadata(getHome().doc);
}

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

export default function Home() {
  const h = getHome();
  // Work rows (owner brief 2026-11-04): commercial first. Stats copied verbatim from each case JSON `results`
  // (verified results or honest deliverables); quotes only where a real, verbatim review exists (otherwise 2 deliverable bullets).
  const W = (slug: string) => allWork().find((w) => w.slug === slug)!;
  const row = (slug: string, x: Pick<WorkRow, "headline" | "story"> & Partial<WorkRow>): WorkRow => {
    const w = W(slug);
    return {
      name: w.client || w.title,
      href: w.path,
      poster: w.video.poster,
      youtube: w.video.youtube || undefined,
      preview: w.video.preview || undefined,
      stats: [],
      quote: w.quote ? { text: w.quote.text, who: w.quote.who } : undefined,
      bullets: (w.facts ?? []).slice(0, 2),
      ...x,
    };
  };
  const workRows: WorkRow[] = [
    row("bitzer-ag", {
      headline: "A character-led explainer, scene by scene.",
      story: "Eight scenes that walk customers from planning to installation, in German.",
      poster: "/video/bitzer-ag-business-poster.webp",
      stats: [{ value: "8", label: "scenes" }, { value: "German", label: "voiceover + subtitles" }],
    }),
    row("enter-tech", {
      logo: { src: "/brand/clients/inco-academy-white.png", w: 232, h: 72 },
      headline: "Seven IT careers, explained.",
      story: "An explainer series for adult learners, one complete IT career per episode.",
      stats: [{ value: "7", label: "episodes" }, { value: "1 career", label: "per episode" }],
    }),
    row("bitbrawl", { name: "BitBrawl", headline: "210K+ views. Two launch videos.", story: "A cinematic 2D fight scene and trailer for a game launch.", poster: "/video/bitbrawl-skyline-poster.webp", stats: [{ value: "210K+", label: "views on X across 2 launch videos" }, { value: "1 min", label: "trailer + 10s and 15s teasers" }] }),
    row("bee-bot", { name: "Bee-Bot", headline: "Coding lessons kids actually watch.", story: "A 6-session series teaching ages 3 to 7 the basics of coding.", stats: [{ value: "6", label: "sessions" }, { value: "Ages 3\u20137", label: "early childhood" }] }),
    row("larry-n-leonard", { name: "Larry N\u2019 Leonard", headline: "A pilot episode, built from a script.", story: "An adult comedy pilot, from the writer\u2019s script to final cut.", stats: [{ value: "1:06", label: "pilot episode" }, { value: "7 + 7", label: "characters \u00b7 backgrounds" }] }),
    row("sweden-rock-festival", { name: "Sweden Rock Festival", headline: "62 seconds of noir action.", story: "A noir action short in a high-contrast graphic style, plus a vertical cut.", stats: [{ value: "1:02", label: "short film" }, { value: "4K", label: "film + vertical cut" }] }),
    row("hyper-episode-2", { name: "Hyper", headline: "A neon city, episode by episode.", story: "Episode 2 of an animated series, from animatic to a finished night city.", stats: [{ value: "1:28", label: "finished episode" }, { value: "23", label: "background paintings" }] }),
    {
      name: "Lobee Learning",
      href: "/animation-portfolio/",
      headline: "A kids\u2019 learning series, episode one.",
      story: "Character designs, scripts and storyboards, then finished episodes for a kids\u2019 education brand.",
      stats: [
        { value: "1:54", label: "episode 1" },
        { value: "10", label: "storyboards" },
      ],
      poster: "/video/lobee-video-01-poster.webp",
      youtube: "NAr6JLkMdpo",
      bullets: ["Space-lab lesson with recurring characters", "Scripts for the first 6 episodes"],
    },
  ];
  // Row order (owner, 2026-11-04): BitBrawl, Larry N' Leonard, Sweden Rock, Hyper, Lobee, Bee-Bot, then the rest.
  const FIRST = ["BitBrawl", "Larry N\u2019 Leonard", "Sweden Rock Festival", "Hyper", "Lobee Learning", "Bee-Bot"];
  const rank = (r: WorkRow) => (FIRST.includes(r.name) ? FIRST.indexOf(r.name) : FIRST.length);
  workRows.sort((x, y) => rank(x) - rank(y));
  // Held claim (owner, 2026-11-02): drop the FAQ paragraph citing "96%" until a source is confirmed.
  const faq = h.faq.items.map((f) => ({ ...f, a: stripHeldClaims(f.a) }));
  return (
    // One yellow on the homepage (owner 2026-11-04): re-point the older gold (#FFC42F) and star colour to lemon
    // for everything rendered by this page (incl. QuotePanel + StickyCta). Other pages keep the token as is.
    <div className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      {/* 1. Hero (opening shot) */}
      <Hero reel={h.work.reel} reelTitle={h.work.reelTitle} />

      {/* 2. Proof Band (stage, rounded top edge over the paper hero) */}
      <ProofBand eyebrow="Trusted by startups, product teams and educators across the US" />

      {/* 3. Work: ink section, pinned heading, 3-column case rows (owner brief 2026-11-04) */}
      <WorkRows
        rows={workRows}
        heading={
          <h2>
            Work that <span className="font-serif text-[#fff259]">did a job.</span>
          </h2>
        }
        footer={
          <>
            <PrimaryCta className="!bg-[#fff259] !text-ink">Get a price in 24h</PrimaryCta>
            <Link href="/animation-portfolio/" className="inline-flex min-h-12 items-center font-[family-name:var(--font-display)] font-bold text-white underline-offset-4 hover:underline">
              See all work <span aria-hidden className="ml-1.5">→</span>
            </Link>
          </>
        }
      />

      {/* Mid-page CTA strip after Work (owner 2026-11-04; the only extra CTA). */}
      <section aria-label="Get a price" className="bg-[var(--color-lemon)] text-ink">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 px-4 py-9 text-center sm:flex-row sm:px-8 sm:text-left lg:py-10">
          <p className="font-[family-name:var(--font-display)] text-[28px] font-black tracking-[-0.025em] lg:text-[36px]">Want a video like these?</p>
          <a
            href="#book"
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-ink px-8 font-[family-name:var(--font-display)] text-[18px] font-bold text-white transition hover:bg-ink-2 sm:w-auto"
          >
            Get a price in 24h <span aria-hidden className="ml-2">→</span>
          </a>
        </div>
      </section>

      {/* 5. Reel Selector + Industries (white, ink text; owner 2026-11-04) */}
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
              <Link href="/explainer-video-pricing/" className="uline inline-flex min-h-11 items-center text-[15px] text-muted hover:text-ink">
                Explainer, 2D and motion prices are published; anime and 3D are quoted per project. See pricing →
              </Link>
            </div>
            <nav aria-label="Industries" className="mt-16 border-t border-line-3 pt-10">
              <p className="text-[clamp(24px,2.6vw,36px)] font-semibold leading-snug tracking-[-0.02em]">
                <span className="mr-3 font-serif font-normal italic text-muted">Built for</span>
                {h.industries.items.map((c, i) => (
                  <span key={c.title}>
                    <Link href={c.href!} className="uline inline-block py-1 hover:text-pink-ink">
                      {c.title}
                    </Link>
                    {i < h.industries.items.length - 1 && <span aria-hidden className="mx-3 text-muted">·</span>}
                  </span>
                ))}
              </p>
            </nav>
          </>
        }
      />

      {/* 6. No surprises (replaces "Why teams pick us"; WhyBento.tsx kept unused for its Animatic→Final comparison) */}
      <NoSurprises
        cta={
          <a
            href="#book"
            className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-[#fff259] px-8 font-[family-name:var(--font-display)] text-[18px] font-bold text-ink transition hover:brightness-95 lg:w-auto"
          >
            Get a price in 24h <span aria-hidden className="ml-2">→</span>
          </a>
        }
      />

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
        cta={<PrimaryCta />}
      />

      {/* 8. Reviews (live reviews, verbatim) */}
      <div className="stage stage-glow stage-in [--gx:15%] [--gy:0%]">
      {/* No content-visibility here: axe/Lighthouse misread the stage background in skipped sections. */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-8 lg:py-20">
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
      <section className="mx-auto max-w-[960px] px-4 py-16 [contain-intrinsic-size:auto_1050px] [content-visibility:auto] sm:px-8 lg:py-20">
        <H2 a={copy.faq.h2} b={copy.faq.h2Accent} className="text-center" />
        {(() => {
          // Top 5 buyer questions visible (cost, timeline, ownership, revisions, getting started); the rest stay in the
          // HTML behind "More questions" (owner 2026-11-04). Answers are the live copy, unchanged.
          const TOP = [1, 3, 5, 8, 9];
          const item = (f: (typeof faq)[number]) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-panel">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 px-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span aria-hidden className="text-faint transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="prose-live px-6 pb-5 text-base leading-relaxed text-muted" dangerouslySetInnerHTML={{ __html: f.a }} />
            </details>
          );
          const top = TOP.map((i) => faq[i]).filter(Boolean);
          const rest = faq.filter((_, i) => !TOP.includes(i));
          return (
            <div className="mt-10 flex flex-col gap-3">
              {top.map(item)}
              {rest.length > 0 && (
                <details className="group/more mt-2">
                  <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 self-start font-[family-name:var(--font-display)] font-bold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                    More questions ({rest.length})
                    <span aria-hidden className="transition group-open/more:rotate-45">+</span>
                  </summary>
                  <div className="mt-3 flex flex-col gap-3">{rest.map(item)}</div>
                </details>
              )}
            </div>
          );
        })()}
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
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 lg:py-16">
          <h2 className="text-center text-[clamp(38px,4.4vw,64px)] font-semibold tracking-[-0.04em]">
            {copy.book.h2} <Accent>{copy.book.h2Accent}</Accent>
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-center text-[17px] text-on-stage-muted">
            {copy.book.sub}
          </p>
          <QuotePanel calendly={site.calendly} proof needs={["Explainer", "Anime", "2D animation", "Not sure"]} submitLabel="Get my price" />
        </div>
      </section>

      <StickyCta />
    </div>
  );
}
