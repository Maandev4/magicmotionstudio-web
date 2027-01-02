import Link from "next/link";
import type { Doc } from "@/lib/content";
import { allDocs } from "@/lib/content";
import { dedupeClones, deferVideo, localUploads, responsiveLive, stripBlocked, stripH1Marker, uploadEmbeds, ytFacade } from "@/lib/render";
import { allWork, type Work } from "@/lib/work";
import { EstimateButton, EstimateQuiz } from "@/components/EstimateQuiz";
import { QuoteRedirect } from "@/components/service/QuoteRedirect";
import { quizPricingFor } from "@/lib/service";
import { WorkGrid } from "@/components/portfolio/WorkGrid";
import { SlimClosing } from "@/components/portfolio/SlimClosing";
import { ClientLogos } from "@/components/ClientLogos";
import { StickyCta } from "@/components/StickyCta";
import { parseCaseStudySections, type CaseStudySection } from "@/lib/caseStudyHtml";
import { WRAP, EYEBROW, H2_LIVE as H2 } from "@/components/service/sections/ui";
import { HeroVideoStage, WatchFilmButton } from "@/components/case-study/HeroVideoStage";
import { Reveal } from "@/components/case-study/Reveal";
import { ParallaxArt } from "@/components/case-study/ParallaxArt";
import { LightboxGallery, type GalleryItem } from "@/components/case-study/LightboxGallery";
import { HoverWorkCards, type RelatedCardItem } from "@/components/case-study/HoverWorkCards";
import { SeoDeepDive } from "@/components/case-study/SeoDeepDive";
import { BeeBotStory } from "@/components/case-study/BeeBotStory";
import { BitBrawlAnimaticCompare, BitBrawlFighters } from "@/components/case-study/BitBrawlStory";
import { LarryCastExplorer } from "@/components/case-study/LarryStory";
import { BitzerActs, DolanActs, EnterTechActs, HyperActs, WestBayActs } from "@/components/case-study/ProjectActs";
import { CraftGrid, type CraftCard } from "@/components/case-study/CraftGrid";
import site from "@/content/site.json";

const SITE = "https://magicmotionstudio.com";

/**
 * Splits a case study H1 into [lead, accent] so the final word/brand segment renders in signature Pacifico script
 * while keeping the exact text content (squashed) identical to live H1 for SEO parity.
 */
function splitH1Accent(text: string): { lead: string; accent: string; glue: string } {
  const clean = text.replace(/\s+/g, " ").trim();
  const special: Record<string, [string, string, string]> = {
    "Bee-Bot Animation": ["Bee-Bot", "Animation", " "],
    BitBrawl: ["Bit", "Brawl", ""],
    "Bitzer AG": ["Bitzer", "AG", " "],
    DolanChristmas: ["Dolan", "Christmas", ""],
    EnterTech: ["Enter", "Tech", ""],
    "Homes by WestBay": ["Homes by", "WestBay", " "],
    "Larry N Leonard": ["Larry N", "Leonard", " "],
    "Hyper: Episode 2": ["Hyper:", "Episode 2", " "],
  };
  if (special[clean]) {
    const [lead, accent, glue] = special[clean];
    return { lead, accent, glue };
  }
  const parts = clean.split(" ");
  if (parts.length <= 1) return { lead: "", accent: clean, glue: "" };
  const accent = parts.pop()!;
  return { lead: parts.join(" "), accent, glue: " " };
}

function shortDuration(d: string): string | undefined {
  const clock = d.match(/^\d+:\d+/);
  if (clock) return clock[0];
  const mins = d.match(/^\d+\s*(?:min|mins|s|sec)\b/i);
  if (mins) return mins[0];
  const eps = d.match(/^\d+\s+(?:episodes?|sessions?)\b/i);
  if (eps) return eps[0];
  return undefined;
}

/** Identifies long-form WordPress SEO deep-dive sections at the bottom of live case studies. */
function isDeepDiveSection(sec: CaseStudySection, idx: number, total: number): boolean {
  if (sec.kind === "snapshot") return false;
  const h = (sec.h2Text ?? "").trim();
  const eb = (sec.eyebrow ?? "").trim();
  if (/^(Why |How We Produce|How We Create|What (a|Goes)|Magic Motion Studio:|Adult Animated Comedy Is|Need (an? |Educational|a )|Have an |The Animated Explainer Video That|Questions About )/i.test(h)) return true;
  if (/^(Education Market|Production|Studio|Work With Us|FAQ)$/i.test(eb)) return true;
  // Project summary SEO essay (long colon title like "Bee-Bot Animation: A 6-Session...")
  if (idx >= Math.max(2, total - 6) && /:\s+A\s+/i.test(h)) return true;
  return false;
}

const BEEBOT_CRAFT: CraftCard[] = [
  {
    icon: "palette",
    title: "Visual Style",
    body: "Bright, friendly 2D animation designed for early childhood engagement. Warm color palette, expressive character design, and simple clear backgrounds keep young viewers focused and entertained.",
  },
  {
    icon: "book",
    title: "Educational Design",
    body: "Each session introduces one new vocabulary word and one hands-on coding activity. Animation bridges screen-time with physical play, keeping children active and learning simultaneously.",
  },
  {
    icon: "compass",
    title: "Narrative Arc",
    body: "The Treasure Island adventure unfolds across 6 sessions, giving children a connected story to follow. Each episode ends with an open activity that encourages teamwork and creative problem solving.",
  },
];

const BEEBOT_GALLERY: GalleryItem[] = [
  {
    src: "/wp-content/uploads/2026/06/beebot-storyboard-session1.jpg",
    alt: "Bee-Bot Session 1 Storyboard",
    caption: "Session 1 Production Storyboard (SC_001 – SC_007)",
    tag: "Storyboard · Camera & Dialogue Notes",
    w: 1000,
    h: 1378,
  },
  {
    src: "/work-assets/bee-bot/beebot-revision.jpg",
    alt: "Bee-Bot character design, revision",
    caption: "Explorer Hat & Binoculars Character Pass",
    tag: "Character Design",
    w: 1920,
    h: 1080,
    darkBg: true,
  },
  {
    src: "/video/beebot-session1-animation-poster.webp",
    alt: "Bee-Bot final rendered frame from Session 1",
    caption: "Final 2D Colour, Lighting & Props Frame",
    tag: "Final Animation",
    w: 1280,
    h: 720,
  },
];

const BITBRAWL_CRAFT: CraftCard[] = [
  {
    icon: "sparkles",
    title: "Fight Choreography",
    body: "Frame-by-frame action blocking between a female warrior and an alien adversary, engineered so every dodge, axe swing, and impact reads cleanly at full speed.",
  },
  {
    icon: "film",
    title: "First-Person Direction",
    body: "Opens in total darkness with a roaring crowd before pulling back out of the warrior's perspective into a full packed arena.",
  },
  {
    icon: "layers",
    title: "Turnarounds & Arena Art",
    body: "Three complete front, side, and back fighter turnarounds paired with 16 painted arena environments for full visual continuity.",
  },
  {
    icon: "sound",
    title: "Cinematic Sound Design",
    body: "Layered crowd ambience, metallic axe weight, and rhythmic percussive hits carrying a complete story arc inside 30 seconds.",
  },
];

const BITBRAWL_BACKGROUNDS: GalleryItem[] = Array.from({ length: 16 }, (_, i) => {
  const n = i + 1;
  const pad = String(n).padStart(2, "0");
  return {
    src: `/wp-content/uploads/2026/06/bitbrawl-bg-${pad}.jpg`,
    alt: `BitBrawl Background ${n}`,
    caption: `Arena Environment Plate ${pad}`,
    tag: "Background Art",
    w: 1920,
    h: 1080,
  };
});

const LARRY_CRAFT: CraftCard[] = [
  {
    icon: "palette",
    title: "Full Cast Turnarounds",
    body: "Seven original character model sheets with front, side, back views, expressions, and lighting notes locked for series consistency.",
  },
  {
    icon: "layers",
    title: "Size & Proportions Chart",
    body: "Unified character lineup chart ensuring every cast member from Larry and Ms. Gilfy down to Tommy the Hamster scales cleanly shot to shot.",
  },
  {
    icon: "film",
    title: "7 Painted Locations",
    body: "Custom California backgrounds spanning the city dump, junkyard interior, Gavin's Grapes winery, and multi-stage forest fire sequences.",
  },
  {
    icon: "sparkles",
    title: "Network Pitch Package",
    body: "Finished 1:06 broadcast-ready animated pilot paired with a complete series pitch deck built for streaming and investor submissions.",
  },
];

const LARRY_PITCH_DECK: GalleryItem[] = [
  { src: "/wp-content/uploads/2026/05/deck-page-01.jpg", alt: "Pitch Deck Page 1", caption: "Pitch Deck · Cover & Series Concept", tag: "Pitch Deck · 01" },
  { src: "/wp-content/uploads/2026/05/deck-page-03.jpg", alt: "Pitch Deck Page 3", caption: "Pitch Deck · World & Tone", tag: "Pitch Deck · 03" },
  { src: "/wp-content/uploads/2026/05/deck-page-04.jpg", alt: "Pitch Deck Page 4", caption: "Pitch Deck · Lead Character Profiles", tag: "Pitch Deck · 04" },
  { src: "/wp-content/uploads/2026/05/deck-page-05.jpg", alt: "Pitch Deck Page 5", caption: "Pitch Deck · Supporting Cast", tag: "Pitch Deck · 05" },
  { src: "/wp-content/uploads/2026/05/deck-page-06.jpg", alt: "Pitch Deck Page 6", caption: "Pitch Deck · Episode Arcs", tag: "Pitch Deck · 06" },
  { src: "/wp-content/uploads/2026/05/deck-page-07.jpg", alt: "Pitch Deck Page 7", caption: "Pitch Deck · Visual Direction & Series Map", tag: "Pitch Deck · 07" },
];

/**
 * 8-Act Cinematic Case Study Template (DESIGN_SYSTEM.md):
 * 1. Dark Hero (eyebrow -> Pacifico-accent H1 -> subhead -> CTAs -> full-width cinema player)
 * 2. Giant Proof Row (3–4 stats split by 2px ink dividers)
 * 3. The Brief & Our Approach (asymmetric editorial spread + parallax character art)
 * 4. The Story (project-specific visual device: e.g. Bee-Bot 6-session Treasure Island map + beat scrubber)
 * 5. Behind the Scenes (full-bleed production art & storyboard lightbox gallery)
 * 6. Craft (3–4 icon cards with staggered scroll reveals)
 * 7. Result & Trust (pull statement, credits, client logo marquee)
 * 8. In-DOM SEO Deep-Dive Accordion (100% SSR SEO preservation)
 * 9. Final Dark Stage (hover-play related case studies + quote/booking form)
 */
export function CaseStudy({ work, doc }: { work: Work; doc?: Doc }) {
  const docs = allDocs();
  const works = allWork();
  const yt = work.video.youtube;
  const sameVideo = yt ? new RegExp(`<iframe[^>]*${yt}[^>]*>\\s*</iframe>`, "g") : null;

  // Live copy below the fold: lazy loading hints only; strip duplicate hero video embed.
  const lazy = (h: string) =>
    deferVideo(
      ytFacade(
        uploadEmbeds(
          localUploads(
            responsiveLive(
              h
                .replace(/loading="eager"/g, 'loading="lazy"')
                .replace(/<iframe(?![^>]*\bloading=)/g, '<iframe loading="lazy"')
                .replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async"'),
              "(min-width: 1140px) 1100px, calc(100vw - 32px)",
            ),
          ),
        ),
      ),
    );
  const liveRaw = doc
    ? doc.sections
        .map((s) => lazy(dedupeClones(stripBlocked(stripH1Marker(s.html))).html.replace(sameVideo ?? /$^/, "")))
        .join("")
    : "";
  const liveSections: CaseStudySection[] = liveRaw ? parseCaseStudySections(liveRaw) : [];

  const isBeeBot = work.slug === "bee-bot";
  const isBitBrawl = work.slug === "bitbrawl";
  const isLarry = work.slug === "larry-n-leonard";
  const isEnterTech = work.slug === "enter-tech";
  const isBitzer = work.slug === "bitzer-ag";
  const isWestBay = work.slug === "homes-by-westbay";
  const isDolan = work.slug === "dolan-christmas-animation";
  const isHyper = work.slug === "hyper-episode-2";
  const isCustomTemplate = isBeeBot || isBitBrawl || isLarry || isEnterTech || isBitzer || isWestBay || isDolan || isHyper;
  const watchH2 = (isEnterTech || isBitzer || isWestBay) ? liveSections.find((s) => /^Watch the /i.test(s.h2Text ?? ""))?.h2Text : undefined;

  // Build 3 published hover-play related case studies (exclude current & notFeatured like Dolan).
  const publishedPool = works.filter((w) => w.path !== work.path && !w.notFeatured);
  const relatedWorks: Work[] = [];
  for (const p of work.related) {
    const found = publishedPool.find((w) => w.path === p);
    if (found && !relatedWorks.some((x) => x.path === found.path)) relatedWorks.push(found);
  }
  for (const fallback of publishedPool) {
    if (relatedWorks.length >= 3) break;
    if (!relatedWorks.some((x) => x.path === fallback.path)) relatedWorks.push(fallback);
  }
  const relatedCards: RelatedCardItem[] = relatedWorks.slice(0, 3).map((r) => ({
    path: r.path,
    title: r.title,
    tags: r.tags,
    summary: r.summary,
    poster: r.video.heroPoster ?? r.video.poster,
    preview: r.video.preview || undefined,
    duration: r.duration,
  }));

  // Giant proof stats (3–4 items matching ProofBand rhythm).
  const proofStats: { value: string; label: string }[] = isBitBrawl
    ? [
        ...work.metrics,
        { value: "16", label: "painted arena backgrounds" },
        { value: `${site.rating.value} ★`, label: site.rating.label },
      ]
    : isLarry
      ? [
          { value: "1:06", label: "finished pilot episode" },
          { value: "7", label: "original cast turnarounds" },
          { value: "7", label: "California backgrounds" },
          { value: `${site.rating.value} ★`, label: site.rating.label },
        ]
      : isEnterTech
        ? [
            { value: "7", label: "IT career episodes" },
            { value: "10", label: "original characters" },
            { value: "INCO", label: "global edtech partner" },
            { value: `${site.rating.value} ★`, label: site.rating.label },
          ]
        : isBitzer
          ? [
              { value: "8", label: "story scenes" },
              { value: "1:06", label: "German VO + subtitles" },
              { value: "2D", label: "character animation" },
              { value: `${site.rating.value} ★`, label: site.rating.label },
            ]
          : isWestBay
            ? [
                { value: "8", label: "buyer journey scenes" },
                { value: "Motion", label: "graphics explainer" },
                { value: "Cole Media", label: "agency partner" },
                { value: `${site.rating.value} ★`, label: site.rating.label },
              ]
            : isDolan
              ? [
                  { value: "8", label: "painted scenes" },
                  { value: "0:19", label: "social-native short" },
                  { value: "2D", label: "animatic to final" },
                  { value: `${site.rating.value} ★`, label: site.rating.label },
                ]
              : [
                  ...work.metrics,
                  ...(work.metrics.length < 3 && !work.metrics.some((m) => m.value.includes(":"))
                    ? [
                        {
                          value: work.duration.split(" ")[0],
                          label: work.duration.includes("(")
                            ? work.duration.replace(/^[^\s]+\s*/, "").replace(/[()]/g, "")
                            : "runtime",
                        },
                      ]
                    : []),
                  { value: `${site.rating.value} ★`, label: site.rating.label },
                ].slice(0, 4);

  const meta: [string, string][] = isBeeBot
    ? [
        ["Project Type", "Educational Animation"],
        ["Audience", "Early Childhood"],
        ["Episodes", "6 Sessions"],
        ["Studio", "Magic Motion Studio"],
      ]
    : isBitBrawl
      ? [
          ["Project Type", "Animated Short"],
          ["Genre", "Action Animation"],
          ["Duration", "20 to 30 Seconds"],
          ["Studio", "Magic Motion Studio"],
        ]
      : isLarry
        ? [
            ["Written By", "Michael Lovasco"],
            ["Project Type", "Animated Pilot"],
            ["Genre", "Adult Animated Comedy"],
            ["Studio", "Magic Motion Studio"],
          ]
        : isEnterTech
          ? [
              ["Client", "INCO Academy"],
              ["Project Type", "Animation Series"],
              ["Episodes", "7 Episodes"],
              ["Studio", "Magic Motion Studio"],
            ]
          : isBitzer
            ? [
                ["Client", "Bitzer AG"],
                ["Project Type", "Animated Explainer Video"],
                ["Language", "German"],
                ["Studio", "Magic Motion Studio"],
              ]
            : isWestBay
              ? [
                  ["Client", "Homes by WestBay"],
                  ["Agency Partner", "Cole Media"],
                  ["Project Type", "Motion Graphics Animation"],
                  ["Studio", "Magic Motion Studio"],
                ]
              : isDolan
                ? [
                    ["Project Type", "Meme Coin Animation"],
                    ["Token", "DOLAN / Solana"],
                    ["Theme", "Christmas 2024"],
                    ["Studio", "Magic Motion Studio"],
                  ]
                : [
                    ...(work.client ? ([["Client", work.client]] as [string, string][]) : []),
                    ["Format", work.tags.join(" · ")],
                    ["Length", work.duration],
                    ["Year", String(work.year)],
                    ...(work.location ? ([["Location", work.location]] as [string, string][]) : []),
                  ];

  const frames = Object.values(work.frames ?? {}).flat();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      ...(yt
        ? [
            {
              "@type": "VideoObject",
              "@id": `${SITE}${work.path}#video`,
              name: `${work.title}: ${work.tags.join(" ")} by Magic Motion Studio`,
              description: work.summary,
              thumbnailUrl: [`${SITE}${work.video.poster}`],
              uploadDate: work.video.uploadDate,
              duration: work.video.durationISO,
              embedUrl: `https://www.youtube.com/embed/${yt}`,
              contentUrl: `https://www.youtube.com/watch?v=${yt}`,
            },
          ]
        : []),
      {
        "@type": "CreativeWork",
        "@id": `${SITE}${work.path}#work`,
        name: work.title,
        description: work.summary,
        genre: work.tags.join(", "),
        dateCreated: String(work.year),
        creator: { "@id": `${SITE}/#organization` },
        ...(yt ? { video: { "@id": `${SITE}${work.path}#video` } } : {}),
        image: [work.video.poster, ...frames.slice(0, 3).map((f) => f.src)].map((s) => `${SITE}${s}`),
      },
    ],
  };

  const vertical = work.video.aspect === "9/16";
  const heroPoster = work.video.heroPoster ?? work.video.poster;
  const heroPosterSm = heroPoster.endsWith(".webp") ? heroPoster.replace(/\.webp$/, "-sm.webp") : undefined;
  const h1Raw = doc?.h1 ?? work.title;
  const { lead: h1Lead, accent: h1Accent, glue: h1Glue } = splitH1Accent(h1Raw);

  // Separate story/visual sections from long-form SEO deep-dive essays.
  const deepDiveSections = liveSections.filter((s, i) => isDeepDiveSection(s, i, liveSections.length));
  const genericVisibleSections = isCustomTemplate ? [] : liveSections.filter((s, i) => !isDeepDiveSection(s, i, liveSections.length));

  const frameGalleryItems: GalleryItem[] = frames.map((f) => ({
    src: f.src,
    alt: f.alt,
    caption: f.alt,
    tag: "Production Art",
    w: f.w,
    h: f.h,
  }));

  return (
    <article
      style={
        {
          "--color-yellow": "var(--color-lemon)",
          "--color-star": "var(--color-lemon)",
        } as React.CSSProperties
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* =====================================================================
          ACT 1: DARK CINEMATIC HERO
         ===================================================================== */}
      <section
        data-block="added"
        className="stage stage-glow relative isolate -mt-[84px] overflow-hidden pb-16 pt-[124px] text-white [--gx:50%] [--gy:0%] lg:pb-24 lg:pt-[144px]"
      >
        <div className={`${WRAP} flex flex-col items-center text-center`}>
          <nav aria-label="Breadcrumb" className="text-sm text-white/60">
            <Link href="/" className="uline hover:text-white">
              Home
            </Link>{" "}
            <span aria-hidden className="mx-1.5 text-white/35">
              ›
            </span>
            <Link href="/case-studies/" className="uline hover:text-white">
              Case studies
            </Link>{" "}
            <span aria-hidden className="mx-1.5 text-white/35">
              ›
            </span>
            <span className="text-white/90">{work.title}</span>
          </nav>

          <p className="mt-6 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-[var(--color-lemon)] sm:text-[13px]">
            <span className="whitespace-nowrap">Case study</span>
            <span aria-hidden className="text-white/35">
              ·
            </span>
            <span className="whitespace-nowrap">{work.tags.join(" · ")}</span>
            {isBeeBot && (
              <>
                <span aria-hidden className="hidden text-white/35 sm:inline">
                  ·
                </span>
                <span className="hidden whitespace-nowrap sm:inline">Session 1 of 6</span>
              </>
            )}
          </p>

          <h1
            className="mt-5 max-w-[1000px] text-white [text-wrap:balance]"
            style={{
              fontSize: "clamp(48px, 6.8vw, 102px)",
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            {h1Lead}
            {h1Glue}
            <span className="relative inline-block whitespace-nowrap font-serif text-pink" style={{ lineHeight: "inherit" }}>
              {h1Accent}
              <svg
                aria-hidden
                viewBox="0 0 400 24"
                preserveAspectRatio="none"
                className="absolute -bottom-[0.06em] left-[2%] h-[0.18em] w-[96%] overflow-visible text-[#60a5f5]"
              >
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

          <p className="mt-6 max-w-[60ch] text-[19px] leading-relaxed text-white/80 lg:text-[22px]">{work.summary}</p>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 min-[480px]:w-auto min-[480px]:flex-row min-[480px]:gap-4">
            <EstimateButton
              location="case-study-hero"
              className="inline-flex min-h-14 w-full items-center justify-center whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-8 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white min-[480px]:w-auto"
            >
              Get a price in 24h
            </EstimateButton>
            <WatchFilmButton label="Watch the film" duration={shortDuration(work.duration)} />
          </div>

          <p className="mt-4 text-sm text-white/65">
            {work.format === "anime" || work.format === "3d" ? (
              <a href="#book" className="uline inline-flex min-h-11 items-center gap-1.5 font-semibold text-white/85 hover:text-[var(--color-lemon)]">
                Custom quote in 24h <span aria-hidden>→</span>
              </a>
            ) : (
              <Link href="/explainer-video-pricing/" className="uline inline-flex min-h-11 items-center gap-1.5 font-semibold text-white/85 hover:text-[var(--color-lemon)]">
                Transparent pricing published online <span aria-hidden>→</span>
              </Link>
            )}
          </p>

          {/* Full-width cinema showcase */}
          <div className="mt-10 w-full max-w-[1120px] lg:mt-12">
            {watchH2 && <h2 className="sr-only">{watchH2}</h2>}
            <HeroVideoStage
              title={work.title}
              youtube={yt}
              preview={work.video.preview || undefined}
              poster={heroPoster}
              posterSm={heroPosterSm}
              duration={shortDuration(work.duration) ?? work.duration}
              vertical={vertical}
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 2: GIANT PROOF ROW (WHITE, 2px INK DIVIDERS MATCHING HOMEPAGE)
         ===================================================================== */}
      <section aria-label="Project metrics" className="bg-white text-ink">
        <div className={`${WRAP} py-14 lg:py-20`}>
          <dl
            className={`grid grid-cols-2 ${
              proofStats.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
            }`}
          >
            {proofStats.map((s, i) => (
              <div
                key={s.label}
                className={`flex min-w-0 flex-col-reverse px-4 py-5 sm:px-6 lg:px-8 lg:py-2 ${
                  i % 2 === 1 ? "border-l-2 border-ink" : ""
                } ${i >= 2 ? "border-t-2 border-ink lg:border-t-0" : ""} ${
                  i >= 2 ? "lg:border-l-2" : ""
                }`}
              >
                <dt className="mt-2 text-[15px] text-muted lg:text-[17px]">{s.label}</dt>
                <dd
                  className={`font-[family-name:var(--font-display)] font-black tracking-[-0.04em] text-ink tabular-nums ${
                    s.value.length > 10
                      ? "text-[clamp(20px,2.2vw,34px)] leading-[1.1]"
                      : "whitespace-nowrap text-[clamp(26px,3.2vw,46px)] leading-none"
                  }`}
                >
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Refined hairline project spec bar */}
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-line pt-8 sm:grid-cols-4">
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-faint">
                  {k}
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-display)] text-[16px] font-bold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* =====================================================================
          BEE-BOT FLAGSHIP ACTS 3–7
         ===================================================================== */}
      {isBeeBot ? (
        <>
          {/* ACT 3: THE BRIEF & OUR APPROACH + PARALLAX CHARACTER ART */}
          <section className="overflow-x-clip border-t border-line bg-panel py-20 lg:py-28">
            <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-12 lg:gap-14`}>
              <div className="lg:col-span-7">
                <Reveal>
                  <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>About the Project</p>
                  <h2 className="mt-3 !text-[clamp(36px,4.4vw,60px)] !leading-[1.04] tracking-[-0.035em] text-ink">
                    Learning to code{" "}
                    <span className="font-serif text-pink">through adventure.</span>
                  </h2>
                </Reveal>

                <div className="mt-9 grid gap-8 sm:grid-cols-2">
                  <Reveal delay={80}>
                    <div className="border-t-2 border-ink pt-5">
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                        The Brief
                      </p>
                      <p className="mt-3 text-[17px] leading-[1.65] text-ink-2">
                        Bee-Bot Animation is a 6-session educational animation series produced by Magic Motion Studio for
                        early childhood learners. Each episode follows Bee-Bot, a friendly yellow explorer robot, on a
                        Treasure Island adventure that teaches children the fundamentals of coding, sequencing, and
                        programming through hands-on activities guided by the animation.
                      </p>
                    </div>
                  </Reveal>

                  <Reveal delay={160}>
                    <div className="border-t-2 border-ink pt-5">
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                        Our Approach
                      </p>
                      <p className="mt-3 text-[17px] leading-[1.65] text-ink-2">
                        In Session 1, Bee-Bot introduces young learners to the concept of a vessel and sets the scene
                        for the adventure ahead. Children are invited to transform their own Bee-Bot into a vessel and
                        set sail to Treasure Island, learning through play, movement, and imaginative storytelling.
                      </p>
                    </div>
                  </Reveal>
                </div>

                {/* Metadata chips from live page */}
                <Reveal delay={220}>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {["Session 1", "Children's Animation", "Educational", "Coding for Kids"].map((chip) => (
                      <li
                        key={chip}
                        className="rounded-full border border-line-2 bg-white px-4 py-1.5 font-[family-name:var(--font-display)] text-[13px] font-bold text-ink"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>

              {/* Right: Subtle parallax Bee-Bot explorer character stage */}
              <div className="lg:col-span-5">
                <ParallaxArt range={22}>
                  <div className="relative overflow-hidden rounded-[32px] border border-line-2 bg-[radial-gradient(circle_at_50%_45%,#dff3ff_0%,#b7e3ff_62%,#8fd1fc_100%)] p-8 sm:p-10">
                    {/* Decorative subtle compass rings */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full border border-white/50"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -bottom-16 -left-16 size-56 rounded-full border border-white/40"
                    />
                    <p className="relative z-10 inline-flex items-center gap-2 rounded-full bg-ink/85 px-3.5 py-1.5 font-[family-name:var(--font-display)] text-xs font-bold text-[var(--color-lemon)]">
                      Session 1 of 6 · Treasure Island Adventure
                    </p>
                    <div className="relative z-10 flex items-center justify-center overflow-hidden py-4">
                      {/* eslint-disable-next-line @next/next/no-img-element -- exact src/alt preserved for SEO parity, lazy for fast LCP */}
                      <img
                        src="/wp-content/uploads/2026/06/beebot-character.png"
                        alt="Bee-Bot Explorer Character"
                        width={800}
                        height={900}
                        loading="lazy"
                        decoding="async"
                        className="h-auto max-h-[320px] w-auto scale-[1.38] object-contain drop-shadow-[0_24px_32px_rgb(13_13_30/0.22)] sm:scale-[1.45]"
                      />
                    </div>
                    <p className="relative z-10 mt-4 text-center font-[family-name:var(--font-display)] text-sm font-bold text-ink/80">
                      Original explorer character rig · Ages 3–7
                    </p>
                  </div>
                </ParallaxArt>
              </div>
            </div>
          </section>

          {/* ACT 4: THE STORY — INTERACTIVE TREASURE ISLAND MAP & BEAT SCRUBBER */}
          <section className="stage stage-glow py-20 [--gx:15%] [--gy:10%] lg:py-28">
            <div className={WRAP}>
              <Reveal>
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                  <div>
                    <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>Session 1</p>
                    <h2 className="mt-2 !text-[clamp(36px,4.4vw,60px)] !leading-[1.04] tracking-[-0.035em] text-white">
                      Set Sail to <span className="font-serif text-[var(--color-lemon)]">Treasure Island</span>
                    </h2>
                  </div>
                  <p className="max-w-[44ch] text-[18px] leading-relaxed text-on-stage-muted">
                    Explore the 6-session learning voyage and scrub through every narrative beat of Session 1.
                  </p>
                </div>
              </Reveal>

              <div className="mt-12">
                <BeeBotStory />
              </div>
            </div>
          </section>

          {/* ACT 5: BEHIND THE SCENES — PRODUCTION ART LIGHTBOX GALLERY */}
          <section className="bg-white py-20 lg:py-28">
            <div className={WRAP}>
              <Reveal>
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                  <div>
                    <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Production Art</p>
                    <h2 className="mt-2 !text-[clamp(36px,4.4vw,60px)] !leading-[1.04] tracking-[-0.035em] text-ink">
                      Session 1 <span className="font-serif text-pink">Storyboard</span>
                    </h2>
                  </div>
                  <p className="max-w-[44ch] text-[17px] leading-relaxed text-muted">
                    Hand-drawn shot boards with camera moves, character revisions, and final rendered frames. Click any
                    sheet to inspect full resolution.
                  </p>
                </div>
              </Reveal>

              <div className="mt-10">
                <LightboxGallery items={BEEBOT_GALLERY} featuredFirst />
              </div>
            </div>
          </section>

          {/* ACT 6: CRAFT — 3 STUDIO PILLARS WITH ICONS & STAGGERED REVEAL */}
          <section className="border-t border-line bg-panel py-20 lg:py-28">
            <div className={WRAP}>
              <Reveal>
                <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Production Notes</p>
                <h2 className="mt-2 !text-[clamp(36px,4.4vw,60px)] !leading-[1.04] tracking-[-0.035em] text-ink">
                  Style and <span className="font-serif text-pink">Approach</span>
                </h2>
              </Reveal>

              <div className="mt-10">
                <CraftGrid items={BEEBOT_CRAFT} />
              </div>
            </div>
          </section>

          {/* ACT 7: RESULT & STUDIO PROOF */}
          <section className="bg-white py-20 lg:py-24">
            <div className={WRAP}>
              <Reveal>
                <div className="grid items-center gap-10 rounded-[32px] border-2 border-ink bg-white p-8 sm:p-12 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.12em] text-pink-ink">
                      Pedagogical Payoff
                    </p>
                    <p className="mt-4 font-[family-name:var(--font-display)] text-[clamp(26px,3.2vw,42px)] font-black leading-[1.12] tracking-[-0.03em] text-ink">
                      Every episode pauses at peak engagement and hands the learning to the child.
                    </p>
                    <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-muted">
                      Built for EYFS, KS1 Computing, and CSTA K–2 classrooms to turn screen-time straight into hands-on
                      floor robot programming.
                    </p>
                  </div>
                  <div className="flex flex-col gap-5 border-t border-line pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-faint">
                        Credits
                      </p>
                      <ul className="mt-2 space-y-1 text-[15px] font-medium text-ink-2">
                        {work.credits.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-faint">
                        Services
                      </p>
                      <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[15px] font-bold text-ink">
                        {work.services.map((s) => (
                          <Link key={s} href={s} className="uline hover:text-pink-ink">
                            {docs.get(s)?.h1.replace(/\s+/g, " ") ?? s}
                          </Link>
                        ))}
                      </p>
                    </div>
                    <div className="pt-1">
                      <EstimateButton
                        location="case-study-result"
                        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-6 font-[family-name:var(--font-display)] text-[15px] font-bold text-white transition hover:bg-ink-2"
                      >
                        Price an educational series →
                      </EstimateButton>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="mt-16">
              <ClientLogos />
            </div>
          </section>

          {/* ACT 8: IN-DOM SEO DEEP-DIVE ACCORDION (100% SSR HTML PRESERVED) */}
          <SeoDeepDive
            eyebrow="Curriculum & Studio Guide"
            title="Full production notes for schools & edtech teams"
            intro="Expand any topic below to read the complete EYFS/KS1 curriculum alignment, research citations, and studio pipeline notes."
            sections={deepDiveSections}
          />
        </>
      ) : isBitBrawl ? (
        /* =====================================================================
           BITBRAWL FLAGSHIP ACTS 3–8
           ===================================================================== */
        <>
          {/* ACT 3: SYNOPSIS & APPROACH + PARALLAX WARRIOR KEY ART */}
          <section className="overflow-x-clip border-t border-line bg-panel py-20 lg:py-28">
            <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-12 lg:gap-14`}>
              <div className="lg:col-span-6">
                <Reveal>
                  <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Synopsis</p>
                  <h2 className="mt-3 !text-[clamp(36px,4.4vw,60px)] !leading-[1.04] tracking-[-0.035em] text-ink">
                    Enter the arena.{" "}
                    <span className="font-serif text-pink">Only one walks out.</span>
                  </h2>
                </Reveal>

                <div className="mt-9 grid gap-8 sm:grid-cols-2">
                  <Reveal delay={80}>
                    <div className="border-t-2 border-ink pt-5">
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                        The Brief
                      </p>
                      <p className="mt-3 text-[17px] leading-[1.65] text-ink-2">
                        BitBrawl is a 20 to 30 second adult animated action short produced by Magic Motion Studio. The
                        sequence drops the viewer directly into a packed fight arena, first-person, disoriented, with
                        nothing but the roar of the crowd.
                      </p>
                    </div>
                  </Reveal>

                  <Reveal delay={160}>
                    <div className="border-t-2 border-ink pt-5">
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                        Our Approach
                      </p>
                      <p className="mt-3 text-[17px] leading-[1.65] text-ink-2">
                        Then the camera pulls back and reveals you are the warrior. The alien opponent raises his axe.
                        You dodge. The fight begins. Fast, fluid, and cinematic from the first frame to the last.
                      </p>
                    </div>
                  </Reveal>
                </div>

                <Reveal delay={220}>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {["Animated Short", "Action", "Fight Scene", "2D Animation"].map((chip) => (
                      <li
                        key={chip}
                        className="rounded-full border border-line-2 bg-white px-4 py-1.5 font-[family-name:var(--font-display)] text-[13px] font-bold text-ink"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>

              {/* Right: Parallax Key Art */}
              <div className="lg:col-span-6">
                <ParallaxArt range={20}>
                  <div className="relative overflow-hidden rounded-[28px] border-2 border-ink bg-ink shadow-[0_28px_60px_rgb(13_13_30/0.2)]">
                    {/* eslint-disable-next-line @next/next/no-img-element -- exact src/alt preserved for SEO parity */}
                    <img
                      src="/wp-content/uploads/2026/05/anime-female-warrior-character-design-animation-magic-motion-studio.jpg"
                      alt="BitBrawl Adult Animated Fight Scene"
                      width={1280}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="flex items-center justify-between gap-4 bg-ink px-6 py-4 text-white">
                      <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--color-lemon)]">
                        Adult Animated Action Short · 20 to 30 Seconds
                      </p>
                      <span className="font-mono text-xs text-white/60">2D Frame-by-Frame</span>
                    </div>
                  </div>
                </ParallaxArt>
              </div>
            </div>
          </section>

          {/* ACT 4: THE STORY — INTERACTIVE ANIMATIC TO FINAL SCRUBBER + FIGHTER ROSTER */}
          <section className="stage stage-glow py-20 [--gx:85%] [--gy:10%] lg:py-28">
            <div className={`${WRAP} space-y-20`}>
              {/* 4A: Interactive Animatic -> Final Compare Scrubber */}
              <div>
                <Reveal>
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                    <div>
                      <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>
                        Behind the Scenes
                      </p>
                      <h2 className="mt-2 !text-[clamp(36px,4.4vw,60px)] !leading-[1.04] tracking-[-0.035em] text-white">
                        The <span className="font-serif text-[var(--color-lemon)]">Animatic</span>
                      </h2>
                    </div>
                    <p className="max-w-[46ch] text-[18px] leading-relaxed text-on-stage-muted">
                      Before a single frame was animated, every scene was timed, blocked, and story-driven through the
                      animatic. The blueprint of the fight.
                    </p>
                  </div>
                </Reveal>
                <div className="mt-10">
                  <BitBrawlAnimaticCompare />
                </div>
              </div>

              {/* 4B: Interactive Fighter Turnaround Selector */}
              <div className="border-t border-white/10 pt-20">
                <Reveal>
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                    <div>
                      <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>Characters</p>
                      <h2 className="mt-2 !text-[clamp(36px,4.4vw,60px)] !leading-[1.04] tracking-[-0.035em] text-white">
                        The <span className="font-serif text-[var(--color-lemon)]">Fighters</span>
                      </h2>
                    </div>
                    <p className="max-w-[46ch] text-[18px] leading-relaxed text-on-stage-muted">
                      Three full front, side, and back model sheets locking silhouette, weight, and action readability.
                    </p>
                  </div>
                </Reveal>
                <div className="mt-10">
                  <BitBrawlFighters />
                </div>
              </div>
            </div>
          </section>

          {/* ACT 5: BEHIND THE SCENES — 16 PAINTED ARENA BACKGROUNDS LIGHTBOX */}
          <section className="bg-white py-20 lg:py-28">
            <div className={WRAP}>
              <Reveal>
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                  <div>
                    <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Production Art</p>
                    <h2 className="mt-2 !text-[clamp(36px,4.4vw,60px)] !leading-[1.04] tracking-[-0.035em] text-ink">
                      Background <span className="font-serif text-pink">Art</span>
                    </h2>
                  </div>
                  <p className="max-w-[46ch] text-[17px] leading-relaxed text-muted">
                    16 painted arena environments built for dramatic depth, camera pans, and dynamic impact lighting.
                    Click any plate to inspect in full screen.
                  </p>
                </div>
              </Reveal>

              <div className="mt-10">
                <LightboxGallery items={BITBRAWL_BACKGROUNDS} featuredFirst={false} initialVisible={6} />
              </div>
            </div>
          </section>

          {/* ACT 6: CRAFT — 4 ACTION PIPELINE CARDS */}
          <section className="border-t border-line bg-panel py-20 lg:py-28">
            <div className={WRAP}>
              <Reveal>
                <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Action Craft</p>
                <h2 className="mt-2 !text-[clamp(36px,4.4vw,60px)] !leading-[1.04] tracking-[-0.035em] text-ink">
                  Built for <span className="font-serif text-pink">impact.</span>
                </h2>
              </Reveal>
              <div className="mt-10">
                <CraftGrid items={BITBRAWL_CRAFT} />
              </div>
            </div>
          </section>

          {/* ACT 7: RESULT & STUDIO PROOF */}
          <section className="bg-white py-20 lg:py-24">
            <div className={WRAP}>
              <Reveal>
                <div className="grid items-center gap-10 rounded-[32px] border-2 border-ink bg-white p-8 sm:p-12 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.12em] text-pink-ink">
                      Launch Result
                    </p>
                    <p className="mt-4 font-[family-name:var(--font-display)] text-[clamp(28px,3.6vw,46px)] font-black leading-[1.1] tracking-[-0.03em] text-ink">
                      210K+ organic views on X across 2 launch videos.
                    </p>
                    <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-muted">
                      Delivered as a 1-minute game trailer plus cut-down 10s and 15s social teasers built to stop the
                      scroll.
                    </p>
                  </div>
                  <div className="flex flex-col gap-5 border-t border-line pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-faint">
                        Credits
                      </p>
                      <ul className="mt-2 space-y-1 text-[15px] font-medium text-ink-2">
                        {work.credits.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-faint">
                        Services
                      </p>
                      <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[15px] font-bold text-ink">
                        {work.services.map((s) => (
                          <Link key={s} href={s} className="uline hover:text-pink-ink">
                            {docs.get(s)?.h1.replace(/\s+/g, " ") ?? s}
                          </Link>
                        ))}
                      </p>
                    </div>
                    <div className="pt-1">
                      <a
                        href="#book"
                        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-6 font-[family-name:var(--font-display)] text-[15px] font-bold text-white transition hover:bg-ink-2"
                      >
                        Request a custom quote →
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="mt-16">
              <ClientLogos />
            </div>
          </section>

          {/* ACT 8: IN-DOM SEO DEEP-DIVE ACCORDION */}
          <SeoDeepDive
            eyebrow="Action Pipeline & Production Guide"
            title="Full fight-scene production notes"
            intro="Expand any topic below for the full choreography, direction, and action animation pipeline breakdown."
            sections={deepDiveSections}
          />
        </>
      ) : isLarry ? (
        /* =====================================================================
           LARRY N' LEONARD FLAGSHIP ACTS 3–8
           ===================================================================== */
        <>
          {/* ACT 3: SYNOPSIS & CHALLENGE + PARALLAX SHOW POSTER */}
          <section className="overflow-x-clip border-t border-line bg-panel py-20 lg:py-28">
            <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-12 lg:gap-14`}>
              <div className="lg:col-span-7">
                <Reveal>
                  <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Synopsis</p>
                  <h2 className="mt-3 !text-[clamp(36px,4.4vw,60px)] !leading-[1.04] tracking-[-0.035em] text-ink">
                    Two best friends.{" "}
                    <span className="font-serif text-pink">One chaotic California.</span>
                  </h2>
                </Reveal>

                <div className="mt-9 grid gap-8 sm:grid-cols-2">
                  <Reveal delay={80}>
                    <div className="border-t-2 border-ink pt-5">
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                        The Concept
                      </p>
                      <p className="mt-3 text-[17px] leading-[1.65] text-ink-2">
                        Larry &amp; Leonard is an irreverent adult animated comedy set in modern California, following
                        two best friends, Larry, a down-on-his-luck working man, and Leonard, a laid-back southern
                        charmer, through low-rent life, absurd characters, and misadventures. Think nachos, bus stops,
                        and chaos.
                      </p>
                    </div>
                  </Reveal>

                  <Reveal delay={160}>
                    <div className="border-t-2 border-ink pt-5">
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                        Our Approach
                      </p>
                      {work.approachHtml ? (
                        <p className="mt-3 text-[17px] leading-[1.65] text-ink-2 [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4" dangerouslySetInnerHTML={{ __html: work.approachHtml }} />
                      ) : (
                        <p className="mt-3 text-[17px] leading-[1.65] text-ink-2">
                          {work.approach}
                        </p>
                      )}
                    </div>
                  </Reveal>
                </div>

                <Reveal delay={220}>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {["Animated Pilot", "Adult Comedy", "Sitcom", "Episode 1"].map((chip) => (
                      <li
                        key={chip}
                        className="rounded-full border border-line-2 bg-white px-4 py-1.5 font-[family-name:var(--font-display)] text-[13px] font-bold text-ink"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>

              {/* Right: Parallax Key Poster */}
              <div className="lg:col-span-5">
                <ParallaxArt range={20}>
                  <div className="overflow-hidden rounded-[28px] border-2 border-ink bg-ink shadow-[0_28px_60px_rgb(13_13_30/0.2)]">
                    {/* eslint-disable-next-line @next/next/no-img-element -- exact src/alt preserved for SEO parity */}
                    <img
                      src="/wp-content/uploads/2026/05/larry-n-leonard-poster-1-scaled.png"
                      alt="Larry N Leonard Animated Comedy Series"
                      width={1200}
                      height={1500}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full object-cover"
                    />
                    <div className="bg-ink px-6 py-4 text-center">
                      <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--color-lemon)]">
                        Episode 1 Pilot · Adult Animated Comedy Series
                      </p>
                    </div>
                  </div>
                </ParallaxArt>
              </div>
            </div>
          </section>

          {/* ACT 4: THE STORY — INTERACTIVE 7-CHARACTER CAST EXPLORER + SIZE LINEUP */}
          <section className="stage stage-glow py-20 [--gx:20%] [--gy:10%] lg:py-28">
            <div className={`${WRAP} space-y-20`}>
              <div>
                <Reveal>
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                    <div>
                      <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>Characters</p>
                      <h2 className="mt-2 !text-[clamp(36px,4.4vw,60px)] !leading-[1.04] tracking-[-0.035em] text-white">
                        Meet the <span className="font-serif text-[var(--color-lemon)]">Cast</span>
                      </h2>
                    </div>
                    <p className="max-w-[46ch] text-[18px] leading-relaxed text-on-stage-muted">
                      Explore all 7 original character turnarounds crafted from the writer&apos;s script for full
                      episode production.
                    </p>
                  </div>
                </Reveal>
                <div className="mt-10">
                  <LarryCastExplorer />
                </div>
              </div>

              {/* Character Size Lineup wide showcase */}
              <div className="border-t border-white/10 pt-20">
                <Reveal>
                  <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>Production Art</p>
                  <h2 className="mt-2 !text-[clamp(32px,4vw,52px)] !leading-[1.05] tracking-[-0.035em] text-white">
                    Character Size <span className="font-serif text-[var(--color-lemon)]">Lineup</span>
                  </h2>
                </Reveal>
                <div className="mt-8 overflow-hidden rounded-[24px] border border-white/15 bg-white p-4 sm:p-6">
                  {/* eslint-disable-next-line @next/next/no-img-element -- exact src/alt preserved for SEO parity */}
                  <img
                    src="/wp-content/uploads/2026/05/size-lineup-chart.jpg"
                    alt="Character Size Lineup Chart"
                    width={1600}
                    height={553}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full rounded-xl object-contain"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ACT 5: BEHIND THE SCENES — THE PITCH DECK & BACKGROUNDS LIGHTBOX */}
          <section className="bg-white py-20 lg:py-28">
            <div className={WRAP}>
              <Reveal>
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                  <div>
                    <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Production Deck</p>
                    <h2 className="mt-2 !text-[clamp(36px,4.4vw,60px)] !leading-[1.04] tracking-[-0.035em] text-ink">
                      The Pitch <span className="font-serif text-pink">Deck</span>
                    </h2>
                  </div>
                  <p className="max-w-[46ch] text-[17px] leading-relaxed text-muted">
                    Network-ready pitch deck pages and California environment paintings built to sell the series. Click
                    any slide to inspect full screen.
                  </p>
                </div>
              </Reveal>

              <div className="mt-10">
                <LightboxGallery
                  items={[
                    ...LARRY_PITCH_DECK,
                    ...(work.frames?.Backgrounds ?? []).map((f, idx) => ({
                      src: f.src,
                      alt: f.alt,
                      caption: f.alt,
                      tag: `Location Background · 0${idx + 1}`,
                      w: f.w,
                      h: f.h,
                    })),
                  ]}
                  featuredFirst={false}
                  initialVisible={6}
                />
              </div>
            </div>
          </section>

          {/* ACT 6: CRAFT — 4 PILOT PRODUCTION CARDS */}
          <section className="border-t border-line bg-panel py-20 lg:py-28">
            <div className={WRAP}>
              <Reveal>
                <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Pilot Craft</p>
                <h2 className="mt-2 !text-[clamp(36px,4.4vw,60px)] !leading-[1.04] tracking-[-0.035em] text-ink">
                  Built for <span className="font-serif text-pink">broadcast.</span>
                </h2>
              </Reveal>
              <div className="mt-10">
                <CraftGrid items={LARRY_CRAFT} />
              </div>
            </div>
          </section>

          {/* ACT 7: RESULT — REAL 5-STAR CREATOR TESTIMONIAL + CLIENT LOGOS */}
          <section className="bg-white py-20 lg:py-24">
            <div className={WRAP}>
              <Reveal>
                <div className="grid items-center gap-10 rounded-[32px] bg-ink p-8 text-white sm:p-12 lg:grid-cols-12">
                  <figure className="lg:col-span-8">
                    <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-lemon)]">
                      Creator Review · ★★★★★ Google
                    </p>
                    <blockquote className="mt-4 font-[family-name:var(--font-display)] text-[clamp(24px,3.1vw,40px)] font-black leading-[1.15] tracking-[-0.025em] text-white">
                      {work.quote?.text}
                    </blockquote>
                    <figcaption className="mt-5 text-[16px] font-semibold text-[var(--color-lemon)]">
                      {work.quote?.who}
                    </figcaption>
                  </figure>
                  <div className="flex flex-col gap-5 border-t border-white/15 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-white/55">
                        Credits
                      </p>
                      <ul className="mt-2 space-y-1 text-[15px] text-white/85">
                        {work.credits.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-white/55">
                        Services
                      </p>
                      <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[15px] font-bold text-white">
                        {work.services.map((s) => (
                          <Link key={s} href={s} className="uline hover:text-[var(--color-lemon)]">
                            {docs.get(s)?.h1.replace(/\s+/g, " ") ?? s}
                          </Link>
                        ))}
                      </p>
                    </div>
                    <div className="pt-1">
                      <a
                        href="#book"
                        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--color-lemon)] px-6 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink transition hover:brightness-95"
                      >
                        Pitch your animated pilot →
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="mt-16">
              <ClientLogos />
            </div>
          </section>

          {/* ACT 8: IN-DOM SEO DEEP-DIVE ACCORDION */}
          <SeoDeepDive
            eyebrow="Adult Animation & Pilot Guide"
            title="Full pilot production & streaming notes"
            intro="Expand any section below to read the complete concept-to-pilot pipeline, turnaround process, and streaming context."
            sections={deepDiveSections}
          />
        </>
      ) : isEnterTech ? (
        <EnterTechActs work={work} docs={docs} allSections={liveSections} deepDiveSections={deepDiveSections} />
      ) : isBitzer ? (
        <BitzerActs work={work} docs={docs} allSections={liveSections} deepDiveSections={deepDiveSections} />
      ) : isWestBay ? (
        <WestBayActs work={work} docs={docs} allSections={liveSections} deepDiveSections={deepDiveSections} />
      ) : isDolan ? (
        <DolanActs work={work} docs={docs} allSections={liveSections} deepDiveSections={deepDiveSections} />
      ) : isHyper ? (
        <HyperActs work={work} docs={docs} />
      ) : (
        /* =====================================================================
           DEFAULT CASE STUDY ACTS (FOR OTHER PROJECTS UNTIL INDIVIDUALLY CRAFTED)
           ===================================================================== */
        <>
          {(work.challenge || work.approach || work.result || work.quote || (work.facts?.length ?? 0) > 0) && (
            <section className="border-t border-line bg-panel py-16 lg:py-24">
              <div className={`${WRAP} grid items-start gap-8 lg:grid-cols-12`}>
                <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                  {work.challenge && (
                    <div className="border-t-2 border-ink pt-5">
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                        Challenge
                      </p>
                      <p className="mt-3 text-[18px] leading-relaxed text-ink-2">{work.challenge}</p>
                    </div>
                  )}
                  {work.approach && (
                    <div className="border-t-2 border-ink pt-5">
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                        Approach
                      </p>
                      {work.approachHtml ? (
                        <p className="mt-3 text-[18px] leading-relaxed text-ink-2 [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4" dangerouslySetInnerHTML={{ __html: work.approachHtml }} />
                      ) : (
                        <p className="mt-3 text-[18px] leading-relaxed text-ink-2">{work.approach}</p>
                      )}
                    </div>
                  )}
                  {work.result && (
                    <div className="border-t-2 border-ink pt-5 sm:col-span-2">
                      <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                        Result
                      </p>
                      <p className="mt-3 text-[18px] leading-relaxed text-ink-2">{work.result}</p>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-5">
                  {work.quote ? (
                    <figure className="rounded-[28px] bg-ink p-8 text-white">
                      <blockquote className="font-[family-name:var(--font-display)] text-[22px] font-bold leading-snug text-white">
                        {work.quote.text}
                      </blockquote>
                      <figcaption className="mt-5 text-sm font-semibold text-[var(--color-lemon)]">
                        {work.quote.who} · {work.quote.source}
                      </figcaption>
                    </figure>
                  ) : (
                    work.facts &&
                    work.facts.length > 0 && (
                      <div className="rounded-[28px] bg-ink p-8 text-white">
                        <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-lemon)]">
                          Production Highlights
                        </p>
                        <ul className="mt-4 space-y-3 text-[16px] text-white/85">
                          {work.facts.map((f) => (
                            <li key={f} className="flex items-start gap-3">
                              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--color-lemon)]" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  )}
                </div>
              </div>
            </section>
          )}

          {(work.clips ?? []).map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="stage" data-block="added">
              <div className={`${WRAP} py-16 lg:py-24`}>
                <h2 id={`${g.id}-h`} className={`${H2} text-white [&_span]:font-serif [&_span]:!font-normal [&_span]:text-[var(--color-lemon)]`}>
                  {g.title} <span>{g.accent}</span>
                </h2>
                <div className="mt-10">
                  <WorkGrid
                    filter={false}
                    label={g.title}
                    items={g.items.map((c) => ({
                      title: c.title,
                      sub: `${work.title} · ${c.duration}`,
                      tags: [],
                      poster: c.poster,
                      posterSm: c.posterSm,
                      preview: c.preview,
                      youtube: c.youtube || undefined,
                      alt: `${work.title}: ${c.title}`,
                      duration: c.duration,
                    }))}
                  />
                </div>
              </div>
            </section>
          ))}

          {frameGalleryItems.length > 0 && (
            <section className="bg-white py-16 lg:py-24">
              <div className={WRAP}>
                <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Behind the Scenes</p>
                <h2 className="mt-2 !text-[clamp(32px,3.8vw,52px)] tracking-[-0.03em] text-ink">
                  Production <span className="font-serif text-pink">art &amp; frames</span>
                </h2>
                <div className="mt-10">
                  <LightboxGallery items={frameGalleryItems} featuredFirst={frameGalleryItems.length <= 4} />
                </div>
              </div>
            </section>
          )}

          {genericVisibleSections.map((sec, idx) => {
            if (sec.kind === "snapshot") {
              return (
                <section key={idx} className="border-t border-line bg-panel py-12 lg:py-16">
                  <div className={`${WRAP} cs-snapshot`} dangerouslySetInnerHTML={{ __html: sec.bodyHtml }} />
                </section>
              );
            }
            if (sec.kind === "showcase") {
              const prevWasShowcase = idx > 0 && genericVisibleSections[idx - 1].kind === "showcase";
              const dark = !prevWasShowcase;
              return (
                <section key={idx} className={`${dark ? "stage" : "border-t border-line bg-white"} py-16 lg:py-24`}>
                  <div className={WRAP}>
                    {sec.eyebrow && <p className={`${EYEBROW} ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{sec.eyebrow}</p>}
                    {sec.h2Html && (
                      <h2
                        className={`${H2} mt-2 max-w-[24ch] ${dark ? "text-white [&_span]:text-[var(--color-lemon)]" : "text-ink [&_span]:text-pink"}`}
                        dangerouslySetInnerHTML={{ __html: sec.h2Html }}
                      />
                    )}
                    <div className={`${dark ? "cs-showcase" : "cs-showcase-light"} mt-8`} dangerouslySetInnerHTML={{ __html: sec.bodyHtml }} />
                  </div>
                </section>
              );
            }
            if (sec.kind === "cards") {
              const panelTone = idx % 2 === 1;
              return (
                <section key={idx} className={`${panelTone ? "bg-panel" : "bg-white"} border-t border-line py-16 lg:py-24`}>
                  <div className={WRAP}>
                    {sec.eyebrow && <p className={`${EYEBROW} text-pink-ink`}>{sec.eyebrow}</p>}
                    {sec.h2Html && (
                      <h2
                        className={`${H2} mt-2 max-w-[24ch] text-ink [&_span]:text-pink`}
                        dangerouslySetInnerHTML={{ __html: sec.h2Html }}
                      />
                    )}
                    <div className={`cs-editorial mt-8 ${panelTone ? "cs-on-panel" : "cs-on-white"}`} dangerouslySetInnerHTML={{ __html: sec.bodyHtml }} />
                  </div>
                </section>
              );
            }
            const panelTone = idx % 2 === 1;
            return (
              <section key={idx} className={`${panelTone ? "bg-panel" : "bg-white"} border-t border-line py-16 lg:py-24`}>
                <div className={`${WRAP} grid items-start gap-8 lg:grid-cols-12 lg:gap-12`}>
                  <div className="lg:sticky lg:top-28 lg:col-span-5">
                    {sec.eyebrow && <p className={`${EYEBROW} text-pink-ink`}>{sec.eyebrow}</p>}
                    {sec.h2Html && (
                      <h2
                        className="mt-2 !text-[clamp(26px,2.8vw,38px)] !leading-[1.1] tracking-[-0.03em] text-ink [&_span]:font-serif [&_span]:font-normal [&_span]:text-pink"
                        dangerouslySetInnerHTML={{ __html: sec.h2Html }}
                      />
                    )}
                  </div>
                  <div className="cs-editorial lg:col-span-7" dangerouslySetInnerHTML={{ __html: sec.bodyHtml }} />
                </div>
              </section>
            );
          })}

          <section className="bg-white py-14 lg:py-16">
            <div className={WRAP}>
              <div className="rounded-[24px] border border-line bg-panel p-6 sm:p-8">
                <p className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.08em] text-pink-ink">
                  Credits &amp; Services
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-muted">
                  {work.credits.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-ink-2">
                  Services:{" "}
                  {work.services.map((s, i) => (
                    <span key={s}>
                      {i > 0 && " · "}
                      <Link href={s} className="font-semibold underline underline-offset-4 hover:text-pink-ink">
                        {docs.get(s)?.h1.replace(/\s+/g, " ") ?? s}
                      </Link>
                    </span>
                  ))}
                </p>
              </div>
            </div>
            <div className="mt-14">
              <ClientLogos />
            </div>
          </section>

          <SeoDeepDive sections={deepDiveSections} />
        </>
      )}

      {/* =====================================================================
          ACT 9: DARK STAGE — RELATED HOVER-PLAY CASE STUDIES + CLOSING QUOTE
         ===================================================================== */}
      <section className="stage border-t border-white/10 py-20 lg:py-24">
        <div className={WRAP}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>Next up</p>
              <h2 className="mt-2 !text-[clamp(34px,4vw,54px)] tracking-[-0.035em] text-white">
                More <span className="font-serif text-[var(--color-lemon)]">work.</span>
              </h2>
            </div>
            <Link
              href="/animation-portfolio/"
              className="uline inline-flex min-h-11 items-center gap-2 font-[family-name:var(--font-display)] text-base font-bold text-white hover:text-[var(--color-lemon)]"
            >
              View full portfolio <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="mt-10">
            <HoverWorkCards items={relatedCards} />
          </div>
        </div>
      </section>

      <div className="border-t border-white/10">
        <SlimClosing
          heading={
            <>
              Start a <span>similar project.</span>
            </>
          }
          intro="Tell us about your idea. Reply within 1 business day (US hours)."
          needs={["Explainer", "Anime", "2D animation", "Not sure"]}
          preselect={work.format === "anime" ? "Anime" : work.format === "explainer" ? "Explainer" : "Not sure"}
        />
      </div>

      <StickyCta href="#book" quiz={work.format !== "anime" && work.format !== "3d"} />
      {work.format === "anime" || work.format === "3d" ? (
        <QuoteRedirect />
      ) : (
        <EstimateQuiz
          pricing={quizPricingFor(work.format === "2d" ? "2d" : work.format === "motion" ? "motion" : "explainer")}
          source={`case-study-${work.slug}`}
        />
      )}
    </article>
  );
}
