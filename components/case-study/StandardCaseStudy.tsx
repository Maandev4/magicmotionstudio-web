import Link from "next/link";
import { allWork, everyStandardWork, standardSmSrc, standardSrc, type Work } from "@/lib/work";
import { EstimateButton, EstimateQuiz } from "@/components/EstimateQuiz";
import { quizPricingFor } from "@/lib/service";
import { SlimClosing } from "@/components/portfolio/SlimClosing";
import { StickyCta } from "@/components/StickyCta";
import { WRAP, EYEBROW } from "@/components/service/sections/ui";
import { HeroVideoStage } from "@/components/case-study/HeroVideoStage";
import { Reveal } from "@/components/case-study/Reveal";
import { LightboxGallery, type GalleryItem } from "@/components/case-study/LightboxGallery";
import { HoverWorkCards, type RelatedCardItem } from "@/components/case-study/HoverWorkCards";
import { jsonLd } from "@/lib/schema";
import site from "@/content/site.json";

const SITE = "https://magicmotionstudio.com";
const ORG = { "@id": `${SITE}/#organization` };

/** Structured data for a standard case study: breadcrumbs, the page, the work, and a VideoObject per film that has a real upload date. */
export function standardSchema(w: Work) {
  const s = w.standard!;
  const url = `${SITE}${w.path}`;
  const abs = (p: string) => (p.startsWith("http") ? p : `${SITE}${p}`);
  const videos = s.films
    .filter((f) => f.uploadDate)
    .map((f, i) => ({
      "@type": "VideoObject",
      "@id": `${url}#video-${i + 1}`,
      name: f.title,
      description: w.summary,
      thumbnailUrl: [abs(standardSrc(w, f.poster))],
      uploadDate: f.uploadDate,
      duration: f.durationISO,
      inLanguage: s.quickFacts.language.startsWith("German") ? "de" : "en",
      publisher: ORG,
      ...(f.youtube
        ? { embedUrl: `https://www.youtube.com/embed/${f.youtube}`, contentUrl: `https://www.youtube.com/watch?v=${f.youtube}` }
        : { contentUrl: abs(standardSrc(w, f.file)) }),
    }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Case studies", item: `${SITE}/case-studies/` },
          { "@type": "ListItem", position: 3, name: w.title, item: url },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: w.seo!.title,
        description: w.seo!.description,
        inLanguage: "en-US",
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: ORG,
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: { "@type": "ImageObject", url: abs(w.video.poster) },
        about: { "@id": `${url}#work` },
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: w.title,
        description: w.summary,
        genre: w.tags.join(", "),
        inLanguage: s.quickFacts.language.startsWith("German") ? "de" : "en",
        creator: ORG,
        image: s.gallery.slice(0, 4).map((g) => abs(standardSrc(w, g.file))),
        ...(videos.length ? { video: videos.map((v) => ({ "@id": v["@id"] })) } : {}),
      },
      ...videos,
    ],
  };
}

const H2 = "mt-2 !text-[clamp(30px,3.4vw,46px)] !leading-[1.06] tracking-[-0.035em]";

/** An H2 section in the Bitzer editorial pattern: heading left (sticky on desktop), copy right. */
function Editorial({ id, eyebrow, title, accent, paragraphs, tone, children }: { id: string; eyebrow: string; title: string; accent: string; paragraphs: string[]; tone: "panel" | "white"; children?: React.ReactNode }) {
  if (!paragraphs.length && !children) return null;
  return (
    <section aria-labelledby={id} className={`${tone === "panel" ? "bg-panel" : "bg-white"} border-t border-line py-16 lg:py-24`}>
      <div className={`${WRAP} grid items-start gap-8 lg:grid-cols-12 lg:gap-12`}>
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <Reveal>
            <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>{eyebrow}</p>
            <h2 id={id} className={`${H2} text-ink`}>
              {title} <span className="font-serif font-normal text-pink">{accent}</span>
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          {paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 60}>
              <p className={`${i ? "mt-5" : ""} text-[18px] leading-[1.7] text-ink-2`}>{p}</p>
            </Reveal>
          ))}
          {children}
        </div>
      </div>
    </section>
  );
}

export function StandardCaseStudy({ work: w }: { work: Work }) {
  const s = w.standard!;
  const src = (f: string) => standardSrc(w, f);
  const sm = (f: string) => standardSmSrc(w, f);
  const [hero, ...moreFilms] = s.films;
  const qf = s.quickFacts;
  const facts: [string, string][] = [
    ["Industry", qf.industry],
    ["Audience", qf.audience],
    ["Length", qf.length],
    ["Style", qf.style],
    ["Language", qf.language],
    ["Our role", qf.role],
  ];
  const gallery: GalleryItem[] = s.gallery.map((g) => ({ src: src(g.file), alt: g.alt, caption: g.caption, tag: "Frame from the film", w: g.w, h: g.h }));
  const tracks = (f: (typeof s.films)[number]) => f.captions.map((c) => ({ src: src(c.file), lang: c.lang, label: c.label, default: c.default }));

  // Related: the named related case study first, then other visible work (never the unfeatured legacy ones).
  const pool = allWork().filter((x) => x.path !== w.path && (!x.notFeatured || x.layout === "standard"));
  const ordered = [...pool.filter((x) => x.path === s.links.related.href), ...pool.filter((x) => x.path !== s.links.related.href && x.layout === "standard"), ...pool.filter((x) => x.layout !== "standard")];
  // A related case study is linked only when it exists in this build (approved, or the local preview), never as a 404.
  const linkable = (href: string) => !everyStandardWork().some((x) => x.path === href) || allWork().some((x) => x.path === href);
  const related: RelatedCardItem[] = ordered.slice(0, 3).map((r) => ({ path: r.path, title: r.title, tags: r.tags, summary: r.summary, poster: r.video.heroPoster ?? r.video.poster, preview: r.video.preview || undefined, duration: r.duration }));

  return (
    <article style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(standardSchema(w))} />

      {/* Hero: dark stage, breadcrumb, eyebrow chip, accent H1, two CTAs, film (Bitzer layout). */}
      <section className="stage stage-glow relative isolate -mt-[84px] overflow-hidden pb-16 pt-[124px] text-white [--gx:50%] [--gy:0%] lg:pb-24 lg:pt-[144px]">
        <div className={`${WRAP} flex flex-col items-center text-center`}>
          <nav aria-label="Breadcrumb" className="text-sm text-white/60">
            <Link href="/" className="uline hover:text-white">Home</Link> <span aria-hidden className="mx-1.5 text-white/35">›</span>{" "}
            <Link href="/case-studies/" className="uline hover:text-white">Case studies</Link> <span aria-hidden className="mx-1.5 text-white/35">›</span>{" "}
            <span className="text-white/90">{w.title}</span>
          </nav>
          <p className="mt-6 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-[var(--color-lemon)] sm:text-[13px]">
            <span className="whitespace-nowrap">Case study</span>
            <span aria-hidden className="text-white/35">·</span>
            <span>{s.eyebrow}</span>
          </p>
          <h1 className="mt-5 max-w-[1000px] text-white [text-wrap:balance]" style={{ fontSize: "clamp(40px, 5.6vw, 84px)", lineHeight: 1.06, letterSpacing: "-0.03em" }}>
            {s.h1.lead}{" "}
            <span className="relative inline-block font-serif text-pink" style={{ lineHeight: "inherit" }}>
              {s.h1.accent}
              <svg aria-hidden viewBox="0 0 400 24" preserveAspectRatio="none" className="absolute -bottom-[0.06em] left-[2%] h-[0.18em] w-[96%] overflow-visible text-[#60a5f5]">
                <path d="M3 15 C 60 7, 120 19, 190 12 S 320 6, 397 13" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" pathLength={1} className="draw-on" />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-[62ch] text-[19px] leading-relaxed text-white/80 lg:text-[21px]">{w.summary}</p>
          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 min-[480px]:w-auto min-[480px]:flex-row min-[480px]:gap-4">
            <EstimateButton location="case-study-hero" className="inline-flex min-h-14 w-full items-center justify-center whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-8 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white min-[480px]:w-auto">
              Get a price in 24h
            </EstimateButton>
            <a href={site.calendly} target="_blank" rel="noopener" className="inline-flex min-h-14 w-full items-center justify-center whitespace-nowrap rounded-full border-2 border-white/75 px-8 font-[family-name:var(--font-display)] text-[17px] font-bold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-lemon)] min-[480px]:w-auto">
              Book a call
            </a>
          </div>
          {hero && (
            <div className="mt-10 w-full max-w-[1120px] lg:mt-12">
              <HeroVideoStage title={hero.title} youtube={hero.youtube} film={src(hero.file)} poster={src(hero.poster)} posterSm={sm(hero.poster)} duration={hero.duration} captions={tracks(hero)} />
            </div>
          )}
        </div>
      </section>

      {/* Quick facts: the hairline spec bar with ink dividers. */}
      <section aria-labelledby="quick-facts" className="bg-white text-ink">
        <div className={`${WRAP} py-14 lg:py-16`}>
          <h2 id="quick-facts" className="sr-only">Quick facts</h2>
          <dl className="grid grid-cols-2 gap-y-8 lg:grid-cols-3">
            {facts.map(([k, v], i) => (
              <div key={k} className={`min-w-0 px-4 sm:px-6 lg:px-8 ${i % 2 === 1 ? "border-l-2 border-ink lg:border-l-0" : ""} ${i % 3 !== 0 ? "lg:border-l-2 lg:border-ink" : ""}`}>
                <dt className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-faint">{k}</dt>
                <dd className="mt-1.5 font-[family-name:var(--font-display)] text-[17px] font-bold leading-snug text-ink lg:text-[19px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Editorial id="challenge" eyebrow="The brief" title="The" accent="challenge" paragraphs={s.challenge} tone="panel" />
      <Editorial id="approach" eyebrow="Direction" title="Our" accent="approach" paragraphs={s.approach} tone="white" />
      <Editorial id="script" eyebrow="Pre-production" title="Script and" accent="storyboard" paragraphs={s.script} tone="panel" />

      {/* Design and animation: dark stage with the real frames. */}
      <section aria-labelledby="design" className="stage stage-glow py-20 [--gx:15%] [--gy:10%] lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>Production</p>
            <h2 id="design" className={`${H2} text-white`}>
              Design and <span className="font-serif font-normal text-[var(--color-lemon)]">animation</span>
            </h2>
          </Reveal>
          <div className="mt-6 max-w-[70ch]">
            {s.design.map((p, i) => (
              <p key={i} className={`${i ? "mt-4" : ""} text-[18px] leading-[1.7] text-on-stage-muted`}>{p}</p>
            ))}
          </div>
          {gallery.length > 0 && (
            <div className="mt-10">
              <LightboxGallery items={gallery} featuredFirst={false} />
            </div>
          )}
        </div>
      </section>

      <Editorial id="finished" eyebrow="Delivery" title="The finished" accent="video" paragraphs={s.finished} tone="white">
        {moreFilms.length > 0 && (
          <ul className="mt-8 grid gap-6">
            {moreFilms.map((f, i) => (
              <li key={f.file}>
                <p className="mb-3 font-[family-name:var(--font-display)] text-[16px] font-bold text-ink">
                  {f.title} <span className="font-normal text-muted">· {f.duration}</span>
                </p>
                <HeroVideoStage id={`film-${i + 2}`} listenForPlay={false} lazy title={f.title} youtube={f.youtube} film={src(f.file)} poster={src(f.poster)} posterSm={sm(f.poster)} duration={f.duration} captions={tracks(f)} />
              </li>
            ))}
          </ul>
        )}
      </Editorial>

      {s.results.length > 0 && (
        <Editorial id="results" eyebrow="Outcome" title="The" accent="results" paragraphs={[]} tone="panel">
          <ul className="grid gap-4">
            {s.results.map((r) => (
              <li key={r.text} className="border-t-2 border-ink pt-4 text-[18px] leading-relaxed text-ink-2">
                {r.text} <span className="block pt-1 text-sm text-muted">Source: {r.source}</span>
              </li>
            ))}
          </ul>
        </Editorial>
      )}

      {/* Transcript (or English summary of a German film), collapsed but in the HTML. */}
      <section aria-labelledby="transcript" className="border-t border-line bg-panel py-16 lg:py-20">
        <div className={`${WRAP} max-w-[900px]`}>
          <h2 id="transcript" className={`${H2} text-ink`}>
            {s.transcript.heading.split(" ").slice(0, -1).join(" ")} <span className="font-serif font-normal text-pink">{s.transcript.heading.split(" ").at(-1)}</span>
          </h2>
          {s.transcript.note && <p className="mt-4 text-[16px] leading-relaxed text-muted">{s.transcript.note}</p>}
          <div className="mt-8 grid gap-3">
            {s.transcript.parts.map((part, i) => (
              <details key={i} className="group rounded-[20px] border-2 border-line bg-white p-5 sm:p-6" open={i === 0 && s.transcript.parts.length === 1}>
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-[family-name:var(--font-display)] text-[18px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                  {part.heading ?? (s.transcript.kind === "summary" ? "Read the summary" : "Read the transcript")}
                  <span aria-hidden className="text-[22px] leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="mt-4">
                  {part.paragraphs.map((p, j) => (
                    <p key={j} className={`${j ? "mt-3" : ""} text-[16px] leading-[1.7] text-ink-2`}>{p}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Where to go next: service page, one related case study, pricing. */}
      <section aria-label="Related pages" className="bg-white py-14 lg:py-16">
        <div className={WRAP}>
          <ul className="grid gap-4 md:grid-cols-3">
            {[s.links.service, ...(linkable(s.links.related.href) ? [s.links.related] : []), s.links.pricing].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex h-full min-h-24 flex-col justify-between rounded-[20px] border-2 border-line bg-panel p-6 transition hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                  <span className="font-[family-name:var(--font-display)] text-[19px] font-bold leading-snug text-ink">{l.label}</span>
                  <span aria-hidden className="mt-3 font-[family-name:var(--font-display)] font-bold text-pink-ink transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="stage border-t border-white/10 py-20 lg:py-24">
          <div className={WRAP}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>Next up</p>
                <h2 className="mt-2 !text-[clamp(34px,4vw,54px)] tracking-[-0.035em] text-white">
                  More <span className="font-serif text-[var(--color-lemon)]">work.</span>
                </h2>
              </div>
              <Link href="/animation-portfolio/" className="uline inline-flex min-h-11 items-center gap-2 font-[family-name:var(--font-display)] text-base font-bold text-white hover:text-[var(--color-lemon)]">
                View full portfolio <span aria-hidden>→</span>
              </Link>
            </div>
            <div className="mt-10">
              <HoverWorkCards items={related} />
            </div>
          </div>
        </section>
      )}

      <div className="border-t border-white/10">
        <SlimClosing heading={<>Start a <span>similar project.</span></>} intro="Tell us about your idea. Reply within 1 business day (US hours)." needs={["Explainer", "Anime", "2D animation", "Not sure"]} preselect="Explainer" />
      </div>
      <StickyCta href="#book" quiz />
      <EstimateQuiz pricing={quizPricingFor(w.industry === "saas" ? "saas" : w.industry === "healthcare" ? "regulated" : "explainer")} source={`case-study-${w.slug}`} />
    </article>
  );
}
