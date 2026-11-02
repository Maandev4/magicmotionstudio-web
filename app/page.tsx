import Image from "next/image";
import Link from "next/link";
import { getHome } from "@/lib/home";
import { toMetadata } from "@/lib/seo";
import site from "@/content/site.json";
import { PreviewVideo } from "@/components/PreviewVideo";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { WorkFilter, type WorkItem } from "@/components/home/WorkFilter";
import { QuotePanel } from "@/components/QuotePanel";
import { StickyCta } from "@/components/StickyCta";

export const dynamic = "force-static";
export function generateMetadata() {
  return toMetadata(getHome().doc);
}

const U = "/wp-content/uploads";
type Tile = { kind: "img"; src: string; alt: string; ratio: string } | { kind: "video"; name: string; alt: string; ratio: string } | { kind: "stat"; big: string; label: string; tone: "yellow" | "pink" | "panel" | "cream"; ratio: string };

// Hero work tiles: real frames + preview loops + live stats (no invented numbers).
const cols: Tile[][] = [
  [
    { kind: "img", src: `${U}/2026/05/anime-female-warrior-character-design-animation-magic-motion-studio.jpg`, alt: "Anime female warrior character design by Magic Motion Studio", ratio: "4/5" },
    { kind: "stat", big: "1,000+", label: "videos delivered", tone: "yellow", ratio: "1/1" },
    { kind: "video", name: "bitzer-ag-animated-explainer-video-final-magic-motion-studio", alt: "Bitzer AG 2D explainer video preview", ratio: "4/5" },
    { kind: "img", src: `${U}/2026/05/educational-explainer-video-animation-magic-motion-studio.jpg`, alt: "Educational explainer video animation frame", ratio: "1/1" },
  ],
  [
    { kind: "img", src: `${U}/2026/05/anime-style-character-animation-driving-scene-magic-motion-studio.jpg`, alt: "Anime-style driving scene animation", ratio: "3/4" },
    { kind: "stat", big: "3-4wk", label: "average delivery", tone: "panel", ratio: "1/1" },
    { kind: "video", name: "Japan-Style-Anime", alt: "Japanese-style anime animation preview", ratio: "4/5" },
    { kind: "stat", big: "5.0 ★", label: "Google rating", tone: "pink", ratio: "1/1" },
  ],
  [
    { kind: "video", name: "Video-05_Software-Development_V3", alt: "Software development explainer animation preview", ratio: "4/5" },
    { kind: "img", src: `${U}/2026/05/anime-action-fight-scene-character-animation-magic-motion-studio.jpg`, alt: "Anime action fight scene animation", ratio: "1/1" },
    { kind: "stat", big: "$2,500", label: "starting price", tone: "cream", ratio: "1/1" },
    { kind: "video", name: "beebot-session1-animation", alt: "Bee Bot educational animation preview", ratio: "3/4" },
  ],
];
const tone = { yellow: "bg-yellow text-ink", pink: "bg-pink text-paper", panel: "bg-panel-2 text-ink", cream: "bg-yellow-tint text-ink" } as const;

function TileView({ t, eager }: { t: Tile; eager: boolean }) {
  const box = "relative overflow-hidden rounded-[18px] border border-line";
  if (t.kind === "stat")
    return (
      <div className={`${box} flex flex-col justify-end p-3 sm:p-[18px] ${tone[t.tone]}`} style={{ aspectRatio: t.ratio }}>
        <span className="text-[22px] font-semibold leading-none tracking-[-0.03em] sm:text-[40px]">{t.big}</span>
        <span className="mt-1.5 text-[11px] leading-tight opacity-80 sm:text-[13px]">{t.label}</span>
      </div>
    );
  if (t.kind === "video")
    return (
      <div className={box} style={{ aspectRatio: t.ratio }}>
        <PreviewVideo src={`/video/${t.name}-preview.mp4`} poster={`/video/${t.name}-poster.jpg`} label={t.alt} className="absolute inset-0 size-full object-cover" />
      </div>
    );
  return (
    <div className={box} style={{ aspectRatio: t.ratio }}>
      <Image src={t.src} alt={t.alt} fill priority={eager} sizes="(min-width: 1024px) 15vw, 30vw" className="object-cover" />
    </div>
  );
}

const Eyebrow = ({ children }: { children: React.ReactNode }) => <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-faint">{children}</p>;
const H2 = ({ html, className = "" }: { html: string; className?: string }) => (
  <h2 className={`h-live text-[clamp(34px,3.6vw,54px)] font-semibold leading-[1.05] tracking-[-0.035em] ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
);

export default function Home() {
  const h = getHome();
  const work: WorkItem[] = [
    ...h.work.items.map((w) => ({ ...w, tag: /anime|bitbrawl/i.test(w.title) ? "Anime" : /bee-?bot/i.test(w.title) ? "2D" : /educational|explainer|corporate/i.test(w.title) ? "Explainer" : "2D" })),
    { title: "BitBrawl: game trailer", tag: "Anime", href: "/bitbrawl/", img: `${U}/2026/05/anime-action-fight-scene-character-animation-magic-motion-studio.jpg`, alt: "BitBrawl anime fight scene" },
    { title: "Larry N' Leonard: adult pilot", tag: "2D", href: "/larry-n-leonard-adult-animated-comedy-pilot/", img: `${U}/2026/05/adult-animated-series-sitcom-character-animation-magic-motion-studio.jpg`, alt: "Adult animated sitcom characters" },
  ];
  return (
    <>
      {/* 1. Split hero */}
      <section className="mx-auto flex max-w-[1400px] flex-col gap-8 px-4 pt-6 sm:px-8 lg:min-h-[760px] lg:flex-row">
        <div className="glow relative flex flex-col justify-center gap-7 rounded-[28px] border border-line px-6 py-12 sm:px-14 sm:py-16 lg:flex-[1_1_520px]">
          <span className="self-start rounded-full border border-line-2 bg-paper px-3.5 py-1.5 text-[13px] font-medium text-[#4a4850]">Explainer &amp; anime studio · serving US brands</span>
          <h1 className="text-[clamp(44px,5vw,76px)] font-semibold leading-none tracking-[-0.04em] [&_.acc-pink]:text-pink [&_.row1]:block [&_.row2]:block [&_.row3]:block [&_.row3]:font-serif [&_.row3]:font-normal [&_.row3]:italic">
            <span dangerouslySetInnerHTML={{ __html: h.hero.h1Html }} />
          </h1>
          <p className="max-w-[46ch] text-lg leading-relaxed text-muted">{h.hero.sub}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#book" className="inline-flex min-h-12 items-center rounded-full bg-yellow px-6 font-semibold text-ink hover:brightness-95">
              Get a price in 24h
            </a>
            <Link href={h.hero.ctas[0]?.href ?? "/animation-portfolio/"} className="inline-flex min-h-12 items-center rounded-full border border-line-3 bg-paper px-6 font-medium hover:border-ink">
              ▶ {h.hero.ctas[0]?.label.replace(/\s*→$/, "") ?? "See Our Work"}
            </Link>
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
        <div aria-label="Recent work" role="region" className="grid h-[520px] grid-cols-3 gap-3 overflow-hidden rounded-[28px] sm:h-[760px] sm:gap-3.5 lg:flex-[1_1_560px]">
          {cols.map((col, i) => (
            <div key={i} className="overflow-hidden">
              <div className={`flex flex-col gap-3 sm:gap-3.5 ${i === 1 ? "col-down" : "col-up"}`} style={i === 2 ? { animationDuration: "52s" } : undefined}>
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

      {/* 2. Work we're proud of: reel + live intro */}
      <section id="work" className="mx-auto max-w-[1400px] px-4 pt-28 sm:px-8 lg:pt-36">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <H2 html={h.work.h2Html} />
            <div className="prose-live mt-6 text-[17px] leading-relaxed text-muted [&_span]:text-star" dangerouslySetInnerHTML={{ __html: h.work.intro }} />
          </div>
          <YouTubeFacade embed={h.work.reel} title={h.work.reelTitle} />
        </div>
      </section>

      {/* 3. Pick a style */}
      <section className="mx-auto max-w-[1400px] px-4 pt-28 sm:px-8 lg:pt-36">
        <div className="mb-2 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(34px,3.6vw,54px)] font-semibold tracking-[-0.035em]">
            Pick a style. <span className="accent text-pink">See it moving.</span>
          </h2>
        </div>
        <WorkFilter items={work} tags={["Explainer", "Anime", "2D"]} />
      </section>

      {/* 4. Why us + comparison */}
      <section className="mx-auto max-w-[1400px] px-4 pt-28 sm:px-8 lg:pt-36">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>{h.why.eyebrow}</Eyebrow>
            <H2 html={h.why.h2Html} className="mt-3" />
            <div className="prose-live mt-6 text-[17px] leading-relaxed text-muted" dangerouslySetInnerHTML={{ __html: h.why.intro }} />
            <dl className="mt-8 grid gap-3 sm:grid-cols-3">
              {h.why.stats.map((s) => (
                <div key={s.value} className="rounded-2xl border border-line-2 bg-panel p-4">
                  <dt className="text-2xl font-semibold">{s.value}</dt>
                  <dd className="mt-1 text-[13px] leading-snug text-faint">{s.label}</dd>
                </div>
              ))}
            </dl>
            <Link href={h.why.cta.href} className="mt-8 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-semibold text-paper hover:bg-ink-2">
              {h.why.cta.label}
            </Link>
          </div>
          <ul className="flex flex-col divide-y divide-line">
            {h.why.points.map((p, i) => (
              <li key={p.title} className="flex gap-5 py-5 first:pt-0">
                <span className="mt-1 text-[13px] font-medium text-faint">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <h2 className="mt-28 text-center text-[clamp(30px,3vw,46px)] font-semibold leading-[1.05] tracking-[-0.035em]">
          Need animation?
          <br />
          <span className="accent text-pink">Don&apos;t build a team.</span>
        </h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3.5 rounded-[20px] border-2 border-ink p-7" style={{ background: "radial-gradient(120% 70% at 50% 120%, rgb(255 197 49 / .55), rgb(255 61 139 / .15) 45%, rgb(255 255 255 / 0) 75%), #fff" }}>
            <Image src="/brand/logo-ink.png" alt="Magic Motion Studio" width={120} height={30} className="h-[30px] w-auto self-start" />
            {["Script, art, voice, animation, sound in house", "Fixed, published pricing", "3-4 week delivery", "Anime + explainer specialists", "You own every file"].map((p) => (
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
      </section>

      {/* 5. Process */}
      <section className="mx-auto max-w-[1400px] px-4 pt-28 sm:px-8 lg:pt-36">
        <Eyebrow>{h.process.eyebrow}</Eyebrow>
        <H2 html={h.process.h2Html} className="mt-3" />
        <p className="mt-4 max-w-[60ch] text-[17px] text-muted">{h.process.intro}</p>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {h.process.steps.map((s, i) => (
            <li key={s.n} className={`rounded-[20px] border border-line p-6 ${i % 2 ? "bg-pink-tint" : "bg-yellow-tint"}`}>
              <span className="text-[13px] text-muted">{s.n}</span>
              <h3 className="mt-10 text-[22px] font-semibold">{s.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 6. Reviews */}
      <section className="mx-auto max-w-[1400px] px-4 pt-28 sm:px-8 lg:pt-36">
        <Eyebrow>{h.reviews.eyebrow}</Eyebrow>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <H2 html={h.reviews.h2Html} />
          <p className="text-sm text-muted">
            <span aria-hidden className="mr-1.5 tracking-[2px] text-star">★★★★★</span>
            <strong className="text-ink">5.0</strong> Google reviews
          </p>
        </div>
        <ul className="mt-10 gap-4 md:columns-2 lg:columns-3">
          {h.reviews.items.map((r) => (
            <li key={r.name} className="mb-4 flex break-inside-avoid flex-col gap-4 rounded-[20px] border border-line bg-panel p-6">
              <span aria-label="5 out of 5 stars" className="tracking-[2px] text-star">★★★★★</span>
              <p className="text-[15px] leading-relaxed">{r.text}</p>
              <p className="mt-auto text-sm">
                <strong className="font-semibold">{r.name}</strong>
                <span className="block text-faint">{r.role}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* 7. Industries */}
      <section className="mx-auto max-w-[1400px] px-4 pt-28 sm:px-8 lg:pt-36">
        <Eyebrow>{h.industries.eyebrow}</Eyebrow>
        <H2 html={h.industries.h2Html} className="mt-3" />
        <div className="prose-live mt-5 max-w-[70ch] text-[17px] leading-relaxed text-muted" dangerouslySetInnerHTML={{ __html: h.industries.intro }} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {h.industries.items.map((c) => (
            <li key={c.title}>
              <Link href={c.href!} className="group flex h-full flex-col gap-3 rounded-[20px] border border-line p-6 transition hover:border-ink">
                <span aria-hidden className="text-2xl">{c.icon}</span>
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{c.body}</p>
                <span className="mt-auto text-sm font-semibold text-pink-ink">{c.cta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 8. Conversion panel */}
      <section id="book" className="mx-auto max-w-[1400px] px-4 pt-28 sm:px-8 lg:pt-36">
        <div className="glow-center rounded-[28px] border border-line px-5 py-12 sm:p-16">
          <H2 html={h.closing.h2Html} className="text-center" />
          <p className="prose-live mx-auto mt-4 max-w-[60ch] text-center text-[17px] text-muted" dangerouslySetInnerHTML={{ __html: h.closing.body }} />
          <QuotePanel calendly={site.calendly} />
          <p className="mt-6 text-center">
            <Link href={h.closing.cta.href} className="text-sm font-semibold underline underline-offset-4">
              {h.closing.cta.label}: full quote form
            </Link>
          </p>
        </div>
      </section>

      {/* 9. FAQ (all answers in the DOM) */}
      <section className="mx-auto max-w-[1000px] px-4 pt-28 sm:px-8 lg:pt-36">
        <Eyebrow>{h.faq.eyebrow}</Eyebrow>
        <H2 html={h.faq.h2Html} className="mt-3" />
        <div className="mt-10 flex flex-col gap-3">
          {h.faq.items.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-panel px-6 py-5">
              <summary className="flex cursor-pointer list-none justify-between gap-5 text-[19px] font-medium [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span aria-hidden className="text-faint transition group-open:rotate-45">+</span>
              </summary>
              <div className="prose-live mt-3.5 text-base leading-relaxed text-muted" dangerouslySetInnerHTML={{ __html: f.a }} />
            </details>
          ))}
        </div>
      </section>

      {/* 10. Blog */}
      <section className="mx-auto max-w-[1400px] px-4 pt-28 sm:px-8 lg:pt-36">
        <Eyebrow>{h.blog.eyebrow}</Eyebrow>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <H2 html={h.blog.h2Html} />
          <Link href={h.blog.all.href} className="font-semibold underline underline-offset-4">
            {h.blog.all.label}
          </Link>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {h.blog.items.map((b) => (
            <li key={b.href}>
              <Link href={b.href} className="flex h-full flex-col gap-3 rounded-[20px] border border-line p-6 transition hover:border-ink">
                <span className="self-start rounded-full bg-yellow-tint px-3 py-1 text-xs font-semibold">{b.tag}</span>
                <h3 className="text-lg font-semibold leading-snug">{b.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{b.body}</p>
                <span className="mt-auto text-sm font-semibold text-pink-ink">{b.cta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <StickyCta />
    </>
  );
}
