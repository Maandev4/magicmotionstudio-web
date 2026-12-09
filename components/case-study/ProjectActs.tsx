import Link from "next/link";
import type { Doc } from "@/lib/content";
import type { Work } from "@/lib/work";
import { extractCards, extractParagraphs, type CaseStudySection } from "@/lib/caseStudyHtml";
import { WRAP, EYEBROW } from "@/components/service/sections/ui";
import { Reveal } from "@/components/case-study/Reveal";
import { ParallaxArt } from "@/components/case-study/ParallaxArt";
import { LightboxGallery, type GalleryItem } from "@/components/case-study/LightboxGallery";
import { CraftGrid, type CraftCard } from "@/components/case-study/CraftGrid";
import { EnterTechStory, type EpisodeItem } from "@/components/case-study/EnterTechStory";
import { SceneStoryboardScrubber, type StoryScene } from "@/components/case-study/SceneStoryboardScrubber";
import { SeoDeepDive } from "@/components/case-study/SeoDeepDive";
import { ClientLogos } from "@/components/ClientLogos";
import { EstimateButton } from "@/components/EstimateQuiz";

type ActProps = {
  work: Work;
  docs: Map<string, Doc>;
  allSections: CaseStudySection[];
  deepDiveSections: CaseStudySection[];
};

const ICON_CYCLE: CraftCard["icon"][] = ["layers", "palette", "film", "sparkles", "book", "compass"];

function findSec(sections: CaseStudySection[], re: RegExp) {
  return sections.find((s) => re.test(s.h2Text ?? ""));
}

function ResultCard({
  work,
  docs,
  eyebrow,
  headline,
  sub,
  ctaLabel,
  dark = false,
}: {
  work: Work;
  docs: Map<string, Doc>;
  eyebrow: string;
  headline: string;
  sub: string;
  ctaLabel: string;
  dark?: boolean;
}) {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className={WRAP}>
        <Reveal>
          <div
            className={`grid items-center gap-10 rounded-[32px] p-8 sm:p-12 lg:grid-cols-12 ${
              dark ? "bg-ink text-white" : "border-2 border-ink bg-white text-ink"
            }`}
          >
            <div className="lg:col-span-8">
              <p
                className={`font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.12em] ${
                  dark ? "text-[var(--color-lemon)]" : "text-pink-ink"
                }`}
              >
                {eyebrow}
              </p>
              <p
                className={`mt-4 font-[family-name:var(--font-display)] text-[clamp(26px,3.2vw,42px)] font-black leading-[1.12] tracking-[-0.03em] ${
                  dark ? "text-white" : "text-ink"
                }`}
              >
                {headline}
              </p>
              <p className={`mt-4 max-w-[58ch] text-[17px] leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>
                {sub}
              </p>
            </div>
            <div
              className={`flex flex-col gap-5 border-t pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 ${
                dark ? "border-white/15" : "border-line"
              }`}
            >
              <div>
                <p
                  className={`font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] ${
                    dark ? "text-white/55" : "text-faint"
                  }`}
                >
                  Credits
                </p>
                <ul className={`mt-2 space-y-1 text-[15px] ${dark ? "text-white/85" : "font-medium text-ink-2"}`}>
                  {work.credits.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p
                  className={`font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] ${
                    dark ? "text-white/55" : "text-faint"
                  }`}
                >
                  Services
                </p>
                <p className={`mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[15px] font-bold ${dark ? "text-white" : "text-ink"}`}>
                  {work.services.map((s) => (
                    <Link
                      key={s}
                      href={s}
                      className={`uline ${dark ? "hover:text-[var(--color-lemon)]" : "hover:text-pink-ink"}`}
                    >
                      {docs.get(s)?.h1.replace(/\s+/g, " ") ?? s}
                    </Link>
                  ))}
                </p>
              </div>
              <div className="pt-1">
                <EstimateButton
                  location="case-study-result"
                  className={`inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 font-[family-name:var(--font-display)] text-[15px] font-bold transition ${
                    dark
                      ? "bg-[var(--color-lemon)] text-ink hover:brightness-95"
                      : "bg-ink text-white hover:bg-ink-2"
                  }`}
                >
                  {ctaLabel}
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
  );
}

/* ============================================================================
   ENTER TECH (/educational-animation-series/)
   ============================================================================ */
const ENTER_TECH_CHARS: GalleryItem[] = Array.from({ length: 10 }, (_, i) => {
  const pad = String(i + 1).padStart(2, "0");
  return {
    src: `/wp-content/uploads/2026/06/enter-tech-educational-animation-character-design-male-${pad}-magic-motion-studio.png`,
    alt: `Enter Tech Educational Animation Character Design Male ${pad}`,
    caption: `Original Character Pose ${pad}`,
    tag: `Character Design · ${pad}`,
  };
});

export function EnterTechActs({ work, docs, allSections, deepDiveSections }: ActProps) {
  const overview = findSec(allSections, /Open Doors Into Tech/i);
  const episodesSec = findSec(allSections, /7 IT Career Paths/i);
  const approachSec = findSec(allSections, /How We Built a 7-Episode/i);

  const overviewParas = overview ? extractParagraphs(overview.bodyHtml) : [];
  const episodeCards = episodesSec ? extractCards(episodesSec.bodyHtml) : [];
  const craftCards: CraftCard[] = (approachSec ? extractCards(approachSec.bodyHtml) : []).map((c, i) => ({
    icon: ICON_CYCLE[i % ICON_CYCLE.length],
    title: c.title,
    body: c.body,
  }));

  const clips = work.clips?.[0]?.items ?? [];
  const matchClip = (title: string) => {
    const t = title.toLowerCase();
    return (
      clips.find((c) => {
        const ct = c.title.toLowerCase();
        if (t.includes("cyber")) return ct.includes("cyber");
        if (t.includes("artificial") || t === "ai") return ct.includes("artificial");
        if (t.includes("game")) return ct.includes("game");
        if (t.includes("ux")) return ct.includes("ux");
        if (t.includes("software")) return ct.includes("software");
        if (t.includes("data")) return ct.includes("data");
        if (t.includes("cod")) return ct.includes("cod");
        return false;
      }) ?? clips[0]
    );
  };

  const episodes: EpisodeItem[] = episodeCards.map((c, i) => {
    const clip = matchClip(c.title);
    return {
      badge: c.badge || `Episode 0${i + 1}`,
      title: c.title,
      body: c.body,
      poster: clip?.poster,
      preview: clip?.preview,
      duration: clip?.duration,
    };
  });

  return (
    <>
      {/* ACT 3: BRIEF & APPROACH + PARALLAX KEY FRAME */}
      <section className="overflow-x-clip border-t border-line bg-panel py-20 lg:py-28">
        <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-12 lg:gap-14`}>
          <div className="lg:col-span-7">
            <Reveal>
              <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Project Overview</p>
              <h2 className="mt-3 !text-[clamp(34px,4.1vw,54px)] !leading-[1.06] tracking-[-0.035em] text-ink">
                A Complete Animated Series Built to{" "}
                <span className="font-serif text-pink">Open Doors Into Tech</span>
              </h2>
            </Reveal>

            <div className="mt-9 grid gap-8 sm:grid-cols-2">
              <Reveal delay={80}>
                <div className="border-t-2 border-ink pt-5">
                  <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                    The Brief
                  </p>
                  <p className="mt-3 text-[17px] leading-[1.65] text-ink-2">{overviewParas[0] ?? work.summary}</p>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <div className="border-t-2 border-ink pt-5">
                  <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                    The Curriculum
                  </p>
                  <p className="mt-3 text-[17px] leading-[1.65] text-ink-2">
                    {overviewParas[1] ?? work.approach}
                  </p>
                </div>
              </Reveal>
            </div>

            {overviewParas[2] && (
              <Reveal delay={200}>
                <p className="mt-6 text-[16px] leading-relaxed text-muted">{overviewParas[2]}</p>
              </Reveal>
            )}

            <Reveal delay={240}>
              <ul className="mt-7 flex flex-wrap gap-2">
                {["Educational Animation Series", "Tech Careers", "7 Episodes", "2D Animation"].map((chip) => (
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

          <div className="lg:col-span-5">
            <ParallaxArt range={20}>
              <div className="overflow-hidden rounded-[28px] border-2 border-ink bg-ink shadow-[0_28px_60px_rgb(13_13_30/0.2)]">
                {/* eslint-disable-next-line @next/next/no-img-element -- exact src/alt preserved for SEO parity */}
                <img
                  src="/wp-content/uploads/2026/06/Screenshot-2026-06-14-at-3.21.37-PM-scaled.png"
                  alt="Enter Tech Educational Animation Series - IT Career Animated Videos by Magic Motion Studio"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <div className="bg-ink px-6 py-4">
                  <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--color-lemon)]">
                    IT Career Education Series · 7 Episodes · INCO Academy
                  </p>
                  <p className="mt-1 text-xs text-white/65">
                    Cybersecurity · AI · Game Design · UX · Software Dev · Data Analytics · Coding
                  </p>
                </div>
              </div>
            </ParallaxArt>
          </div>
        </div>
      </section>

      {/* ACT 4: THE STORY — INTERACTIVE 7-EPISODE CAREER REEL EXPLORER */}
      <section className="stage stage-glow py-20 [--gx:80%] [--gy:10%] lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>The Series</p>
                <h2 className="mt-2 !text-[clamp(36px,4.4vw,58px)] !leading-[1.04] tracking-[-0.035em] text-white">
                  7 IT Career Paths. <span className="font-serif text-[var(--color-lemon)]">7 Animated Episodes.</span>
                </h2>
              </div>
              <p className="max-w-[44ch] text-[18px] leading-relaxed text-on-stage-muted">
                Click any career path below to preview its animated episode clip and syllabus focus.
              </p>
            </div>
          </Reveal>

          <div className="mt-10">
            <EnterTechStory episodes={episodes} />
          </div>
        </div>
      </section>

      {/* ACT 5: BEHIND THE SCENES — 10 ORIGINAL CHARACTER DESIGNS LIGHTBOX */}
      <section className="bg-white py-20 lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Character Design</p>
                <h2 className="mt-2 !text-[clamp(36px,4.4vw,58px)] !leading-[1.04] tracking-[-0.035em] text-ink">
                  Original Character <span className="font-serif text-pink">Designs</span>
                </h2>
              </div>
              <p className="max-w-[44ch] text-[17px] leading-relaxed text-muted">
                A diverse cast of 10 original characters rigged on one shared 2D visual system across all 7 episodes.
              </p>
            </div>
          </Reveal>
          <div className="mt-10">
            <LightboxGallery items={ENTER_TECH_CHARS} featuredFirst={false} initialVisible={6} />
          </div>
        </div>
      </section>

      {/* ACT 6: CRAFT — 4 SERIES PRODUCTION CARDS */}
      <section className="border-t border-line bg-panel py-20 lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Production Approach</p>
            <h2 className="mt-2 !text-[clamp(32px,4vw,52px)] !leading-[1.06] tracking-[-0.035em] text-ink">
              How We Built a 7-Episode Series{" "}
              <span className="font-serif text-pink">From Script to Screen</span>
            </h2>
          </Reveal>
          <div className="mt-10">
            <CraftGrid items={craftCards} />
          </div>
        </div>
      </section>

      {/* ACT 7: RESULT + CLIENT LOGOS */}
      <ResultCard
        work={work}
        docs={docs}
        eyebrow="Global EdTech Impact"
        headline="Seven complete IT career pathways, one unified broadcast-ready series."
        sub="Delivered for INCO Academy's Get Into Tech program to help career changers and underserved learners enter technology with confidence."
        ctaLabel="Price an educational series →"
      />

      {/* ACT 8: IN-DOM SEO DEEP-DIVE ACCORDION */}
      <SeoDeepDive
        eyebrow="Series Pipeline & FAQ"
        title="Full educational series production notes & FAQ"
        intro="Expand any section below for the complete EdTech market context, Toon Boom Harmony workflow, and series FAQ."
        sections={deepDiveSections}
      />
    </>
  );
}

/* ============================================================================
   BITZER AG (/bitzer-ag-animated-explainer-video/)
   ============================================================================ */
export function BitzerActs({ work, docs, allSections, deepDiveSections }: ActProps) {
  const overview = findSec(allSections, /Sells a Dream/i);
  const scenesSec = findSec(allSections, /8 Scenes\./i);
  const approachSec = findSec(allSections, /Leads With Emotion/i);

  const overviewParas = overview ? extractParagraphs(overview.bodyHtml) : [];
  const scenes: StoryScene[] = (scenesSec ? extractCards(scenesSec.bodyHtml) : []).map((c) => ({
    badge: c.badge,
    title: c.title,
    body: c.body,
  }));
  const craftCards: CraftCard[] = (approachSec ? extractCards(approachSec.bodyHtml) : []).map((c, i) => ({
    icon: ICON_CYCLE[i % ICON_CYCLE.length],
    title: c.title,
    body: c.body,
  }));

  return (
    <>
      {/* ACT 3: BRIEF & APPROACH + PARALLAX BRAND SIGN-OFF ART */}
      <section className="overflow-x-clip border-t border-line bg-panel py-20 lg:py-28">
        <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-12 lg:gap-14`}>
          <div className="lg:col-span-7">
            <Reveal>
              <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Project Overview</p>
              <h2 className="mt-3 !text-[clamp(34px,4.1vw,54px)] !leading-[1.06] tracking-[-0.035em] text-ink">
                A German-Language Animated Explainer Video That{" "}
                <span className="font-serif text-pink">Sells a Dream</span>
              </h2>
            </Reveal>

            <div className="mt-9 grid gap-8 sm:grid-cols-2">
              <Reveal delay={80}>
                <div className="border-t-2 border-ink pt-5">
                  <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                    The Brief
                  </p>
                  <p className="mt-3 text-[17px] leading-[1.65] text-ink-2">{overviewParas[0] ?? work.summary}</p>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <div className="border-t-2 border-ink pt-5">
                  <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                    Our Approach
                  </p>
                  <p className="mt-3 text-[17px] leading-[1.65] text-ink-2">{overviewParas[1] ?? work.approach}</p>
                </div>
              </Reveal>
            </div>

            {overviewParas[2] && (
              <Reveal delay={200}>
                <p className="mt-6 text-[16px] leading-relaxed text-muted">{overviewParas[2]}</p>
              </Reveal>
            )}

            <Reveal delay={240}>
              <ul className="mt-7 flex flex-wrap gap-2">
                {["Animated Explainer Video", "Home Services", "German Language", "2D Animation"].map((chip) => (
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

          <div className="lg:col-span-5">
            <ParallaxArt range={20}>
              <div className="overflow-hidden rounded-[28px] border-2 border-ink bg-ink shadow-[0_28px_60px_rgb(13_13_30/0.2)]">
                {/* eslint-disable-next-line @next/next/no-img-element -- exact src/alt preserved for SEO parity */}
                <img
                  src="/wp-content/uploads/2026/06/corporate-explainer-video-2d-animation-magic-motion-studio.jpg"
                  alt="Bitzer AG animated explainer video brand sign-off scene showing company van, house and sanitär heizung logo - Magic Motion Studio"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <div className="bg-ink px-6 py-4">
                  <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--color-lemon)]">
                    Animated Explainer Video · Bathroom Renovation · German Language
                  </p>
                </div>
              </div>
            </ParallaxArt>
          </div>
        </div>
      </section>

      {/* ACT 4: THE STORY — INTERACTIVE 8-SCENE BATHROOM STORY SCRUBBER */}
      <section className="stage stage-glow py-20 [--gx:15%] [--gy:10%] lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>Scene Breakdown</p>
                <h2 className="mt-2 !text-[clamp(36px,4.4vw,58px)] !leading-[1.04] tracking-[-0.035em] text-white">
                  8 Scenes. <span className="font-serif text-[var(--color-lemon)]">One Perfect Bathroom Story.</span>
                </h2>
              </div>
              <p className="max-w-[44ch] text-[18px] leading-relaxed text-on-stage-muted">
                Scrub through all 8 story beats from muted frustration to colorful family renovation.
              </p>
            </div>
          </Reveal>

          <div className="mt-10">
            <SceneStoryboardScrubber scenes={scenes} label="8-Scene Storyboard" accentNote="German VO + Subtitles" />
          </div>
        </div>
      </section>

      {/* ACT 5: CRAFT — EMOTION-FIRST EXPLAINER PIPELINE */}
      <section className="bg-white py-20 lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Production Approach</p>
            <h2 className="mt-2 !text-[clamp(32px,4vw,52px)] !leading-[1.06] tracking-[-0.035em] text-ink">
              How We Built an Explainer That{" "}
              <span className="font-serif text-pink">Leads With Emotion</span>
            </h2>
          </Reveal>
          <div className="mt-10">
            <CraftGrid items={craftCards} />
          </div>
        </div>
      </section>

      {/* ACT 6: RESULT + CLIENT LOGOS */}
      <ResultCard
        work={work}
        docs={docs}
        eyebrow="Conversion Storytelling"
        headline="Leading with family emotion turns a plumbing brief into an unforgettable brand story."
        sub="Scripted, illustrated, and localized in native German for Swiss and German homeowners across web, social, and showroom screens."
        ctaLabel="Price a 2D explainer →"
        dark
      />

      {/* ACT 7: IN-DOM SEO DEEP-DIVE ACCORDION */}
      <SeoDeepDive
        eyebrow="Home Services Explainer Guide"
        title="Full production & localization notes"
        intro="Expand any topic below to read the full conversion strategy, German localization approach, and home-services video production guide."
        sections={deepDiveSections}
      />
    </>
  );
}

/* ============================================================================
   HOMES BY WESTBAY (/homes-by-westbay-real-estate-explainer-video/)
   ============================================================================ */
export function WestBayActs({ work, docs, allSections, deepDiveSections }: ActProps) {
  const overview = findSec(allSections, /Makes Home Buying Make Sense/i);
  const scenesSec = findSec(allSections, /8 Scenes\./i);
  const approachSec = findSec(allSections, /Educates and Converts/i);

  const overviewParas = overview ? extractParagraphs(overview.bodyHtml) : [];
  const scenes: StoryScene[] = (scenesSec ? extractCards(scenesSec.bodyHtml) : []).map((c) => ({
    badge: c.badge,
    title: c.title,
    body: c.body,
  }));
  const craftCards: CraftCard[] = (approachSec ? extractCards(approachSec.bodyHtml) : []).map((c, i) => ({
    icon: ICON_CYCLE[i % ICON_CYCLE.length],
    title: c.title,
    body: c.body,
  }));

  return (
    <>
      {/* ACT 3: BRIEF & APPROACH + PARALLAX MOTION GRAPHICS ART */}
      <section className="overflow-x-clip border-t border-line bg-panel py-20 lg:py-28">
        <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-12 lg:gap-14`}>
          <div className="lg:col-span-7">
            <Reveal>
              <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Project Overview</p>
              <h2 className="mt-3 !text-[clamp(34px,4.1vw,54px)] !leading-[1.06] tracking-[-0.035em] text-ink">
                A Real Estate Explainer Video That{" "}
                <span className="font-serif text-pink">Makes Home Buying Make Sense</span>
              </h2>
            </Reveal>

            <div className="mt-9 grid gap-8 sm:grid-cols-2">
              <Reveal delay={80}>
                <div className="border-t-2 border-ink pt-5">
                  <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                    The Challenge
                  </p>
                  <p className="mt-3 text-[17px] leading-[1.65] text-ink-2">{overviewParas[0] ?? work.summary}</p>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <div className="border-t-2 border-ink pt-5">
                  <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-pink-ink">
                    Agency Partnership
                  </p>
                  <p className="mt-3 text-[17px] leading-[1.65] text-ink-2">{overviewParas[1] ?? work.approach}</p>
                </div>
              </Reveal>
            </div>

            {overviewParas[2] && (
              <Reveal delay={200}>
                <p className="mt-6 text-[16px] leading-relaxed text-muted">{overviewParas[2]}</p>
              </Reveal>
            )}

            <Reveal delay={240}>
              <ul className="mt-7 flex flex-wrap gap-2">
                {["Real Estate Explainer", "Mortgage Tips", "Motion Graphics", "Tampa Bay, FL"].map((chip) => (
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

          <div className="lg:col-span-5">
            <ParallaxArt range={20}>
              <div className="overflow-hidden rounded-[28px] border-2 border-ink bg-ink shadow-[0_28px_60px_rgb(13_13_30/0.2)]">
                {/* eslint-disable-next-line @next/next/no-img-element -- exact src/alt preserved for SEO parity */}
                <img
                  src="/wp-content/uploads/2026/07/HOMES-BY-WESTBAY-EXPLAINER-scaled.png"
                  alt="Homes by WestBay real estate explainer video mortgage tips animation motion graphics - Magic Motion Studio"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <div className="bg-ink px-6 py-4">
                  <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--color-lemon)]">
                    Mortgage Tips Animation · Partnered with Cole Media
                  </p>
                </div>
              </div>
            </ParallaxArt>
          </div>
        </div>
      </section>

      {/* ACT 4: THE STORY — INTERACTIVE 8-STEP MORTGAGE JOURNEY */}
      <section className="stage stage-glow py-20 [--gx:80%] [--gy:10%] lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>Scene Breakdown</p>
                <h2 className="mt-2 !text-[clamp(36px,4.4vw,58px)] !leading-[1.04] tracking-[-0.035em] text-white">
                  8 Scenes. <span className="font-serif text-[var(--color-lemon)]">Every Step of the Home Buying Journey.</span>
                </h2>
              </div>
              <p className="max-w-[44ch] text-[18px] leading-relaxed text-on-stage-muted">
                Step through all 8 motion graphics beats guiding first-time buyers from dream to closing keys.
              </p>
            </div>
          </Reveal>

          <div className="mt-10">
            <SceneStoryboardScrubber scenes={scenes} label="Buyer Journey" accentNote="Motion Graphics" />
          </div>
        </div>
      </section>

      {/* ACT 5: CRAFT */}
      <section className="bg-white py-20 lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Production Approach</p>
            <h2 className="mt-2 !text-[clamp(32px,4vw,52px)] !leading-[1.06] tracking-[-0.035em] text-ink">
              How We Built a Real Estate Explainer That{" "}
              <span className="font-serif text-pink">Educates and Converts</span>
            </h2>
          </Reveal>
          <div className="mt-10">
            <CraftGrid items={craftCards} />
          </div>
        </div>
      </section>

      {/* ACT 6: RESULT + CLIENT LOGOS */}
      <ResultCard
        work={work}
        docs={docs}
        eyebrow="Multi-Channel Rollout"
        headline="Clear mortgage tips built for social media, mobile, and digital sales funnels."
        sub="Produced alongside agency partner Cole Media for Tampa Bay's largest private new home builder."
        ctaLabel="Price a motion graphics video →"
        dark
      />

      {/* ACT 7: IN-DOM FAQ & GUIDE ACCORDION */}
      <SeoDeepDive
        eyebrow="Real Estate Video FAQ"
        title="Questions about real estate explainer videos"
        intro="Expand below for full answers on runtime, distribution, and production timelines for builders and agencies."
        sections={deepDiveSections}
      />
    </>
  );
}

/* ============================================================================
   DOLAN CHRISTMAS ANIMATION (/dolan-christmas-animation/)
   ============================================================================ */
const DOLAN_SCENES_ART: { src: string; alt: string }[] = [
  { src: "/wp-content/uploads/2026/06/dolan-christmas-animation-home-interior-scene-magic-motion-studio.jpg", alt: "Dolan Christmas Animation Home Interior Scene" },
  { src: "/wp-content/uploads/2026/06/dolan-christmas-animation-gift-arrives-scene-magic-motion-studio.jpg", alt: "Dolan Christmas Animation Gift Arrives Scene" },
  { src: "/wp-content/uploads/2026/06/dolan-christmas-animation-dolan-approaches-gift-magic-motion-studio.jpg", alt: "Dolan Christmas Animation Dolan Approaches Gift" },
  { src: "/wp-content/uploads/2026/06/dolan-christmas-animation-unwrapping-gift-scene-magic-motion-studio.jpg", alt: "Dolan Christmas Animation Unwrapping Gift Scene" },
  { src: "/wp-content/uploads/2026/06/dolan-christmas-animation-green-crypto-candle-reveal-magic-motion-studio.jpg", alt: "Dolan Christmas Animation Green Crypto Candle Reveal" },
  { src: "/wp-content/uploads/2026/06/dolan-christmas-animation-candle-surge-upward-magic-motion-studio.jpg", alt: "Dolan Christmas Animation Candle Surge Upward" },
  { src: "/wp-content/uploads/2026/06/dolan-christmas-animation-candle-through-roof-magic-motion-studio.jpg", alt: "Dolan Christmas Animation Candle Through Roof" },
  { src: "/wp-content/uploads/2026/06/dolan-christmas-animation-to-the-moon-magic-motion-studio.jpg", alt: "Dolan Christmas Animation To The Moon" },
];

export function DolanActs({ work, docs, allSections, deepDiveSections }: ActProps) {
  const synopsis = findSec(allSections, /No roof left/i);
  const scenesSec = findSec(allSections, /The Gift, The Candle/i);
  const styleSec = findSec(allSections, /Style and Direction/i);

  const synopsisParas = synopsis ? extractParagraphs(synopsis.bodyHtml) : [];
  const rawScenes = scenesSec ? extractCards(scenesSec.bodyHtml) : [];
  const scenes: StoryScene[] = rawScenes.map((c, idx) => ({
    badge: c.badge || `0${idx + 1}`,
    title: c.title,
    body: c.body,
    img: DOLAN_SCENES_ART[idx]?.src,
    alt: DOLAN_SCENES_ART[idx]?.alt,
  }));

  const craftCards: CraftCard[] = (styleSec ? extractCards(styleSec.bodyHtml) : []).map((c, i) => ({
    icon: ICON_CYCLE[i % ICON_CYCLE.length],
    title: c.title,
    body: c.body,
  }));

  const galleryItems: GalleryItem[] = DOLAN_SCENES_ART.map((a, idx) => ({
    src: a.src,
    alt: a.alt,
    caption: rawScenes[idx]?.title ? `Scene 0${idx + 1} · ${rawScenes[idx].title}` : `Scene 0${idx + 1}`,
    tag: `Scene 0${idx + 1}`,
    w: 1920,
    h: 1080,
  }));

  return (
    <>
      {/* ACT 3: SYNOPSIS + PARALLAX SCENE 01 ART */}
      <section className="overflow-x-clip border-t border-line bg-panel py-20 lg:py-28">
        <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-12 lg:gap-14`}>
          <div className="lg:col-span-6">
            <Reveal>
              <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Synopsis</p>
              <h2 className="mt-3 !text-[clamp(36px,4.4vw,58px)] !leading-[1.04] tracking-[-0.035em] text-ink">
                A gift. A green candle. <span className="font-serif text-pink">No roof left.</span>
              </h2>
            </Reveal>

            <div className="mt-8 border-t-2 border-ink pt-5">
              <p className="text-[18px] leading-[1.68] text-ink-2">{synopsisParas[0] ?? work.summary}</p>
            </div>

            <Reveal delay={160}>
              <ul className="mt-8 flex flex-wrap gap-2">
                {["Meme Coin Animation", "Solana", "Christmas", "2D Animation"].map((chip) => (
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

          <div className="lg:col-span-6">
            <ParallaxArt range={20}>
              <div className="overflow-hidden rounded-[28px] border-2 border-ink bg-ink shadow-[0_28px_60px_rgb(13_13_30/0.2)]">
                {/* eslint-disable-next-line @next/next/no-img-element -- exact src/alt preserved for SEO parity */}
                <img
                  src="/wp-content/uploads/2026/06/dolan-christmas-animation-home-interior-scene-magic-motion-studio.jpg"
                  alt="Dolan Christmas Animation - Meme Coin Animated Short"
                  width={1920}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <div className="bg-ink px-6 py-4">
                  <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--color-lemon)]">
                    Dolan Duck Meme Coin · Christmas Animated Short · Solana
                  </p>
                </div>
              </div>
            </ParallaxArt>
          </div>
        </div>
      </section>

      {/* ACT 4: THE STORY — INTERACTIVE 8-SCENE VISUAL STORYBOARD WITH ART PER BEAT */}
      <section className="stage stage-glow py-20 [--gx:20%] [--gy:10%] lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>Scene Breakdown</p>
                <h2 className="mt-2 !text-[clamp(36px,4.4vw,58px)] !leading-[1.04] tracking-[-0.035em] text-white">
                  The Gift, The Candle, <span className="font-serif text-[var(--color-lemon)]">The Moon</span>
                </h2>
              </div>
              <p className="max-w-[44ch] text-[18px] leading-relaxed text-on-stage-muted">
                Scrub through all 8 illustrated story beats from calm Christmas interior to sky-high green candle.
              </p>
            </div>
          </Reveal>

          <div className="mt-10">
            <SceneStoryboardScrubber scenes={scenes} label="8-Scene Storyboard" accentNote="Animatic → Final 2D" />
          </div>

          {/* Animatic callout bar */}
          <div className="mt-16 rounded-[24px] border border-white/15 bg-stage-2 p-7 sm:p-9">
            <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-lemon)]">
              Behind the Scenes
            </p>
            <h2 className="mt-2 !text-[clamp(26px,3vw,38px)] text-white">
              The <span className="font-serif text-[var(--color-lemon)]">Animatic</span>
            </h2>
            <p className="mt-3 max-w-[68ch] text-[17px] leading-relaxed text-on-stage-muted">
              Before a single frame was animated, every scene was timed, blocked, and story-approved through the
              animatic. The gift, the candle, the roof, the sky — all locked in here first.
            </p>
          </div>
        </div>
      </section>

      {/* ACT 5: BEHIND THE SCENES — 8 SCENE BACKGROUNDS LIGHTBOX GALLERY */}
      <section className="bg-white py-20 lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Background Art</p>
                <h2 className="mt-2 !text-[clamp(36px,4.4vw,58px)] !leading-[1.04] tracking-[-0.035em] text-ink">
                  Scene <span className="font-serif text-pink">Backgrounds</span>
                </h2>
              </div>
              <p className="max-w-[44ch] text-[17px] leading-relaxed text-muted">
                All 8 custom painted scene environments built for crisp readability across X, Telegram, and Discord
                feeds.
              </p>
            </div>
          </Reveal>
          <div className="mt-10">
            <LightboxGallery items={galleryItems} featuredFirst={false} initialVisible={6} />
          </div>
        </div>
      </section>

      {/* ACT 6: CRAFT — STYLE AND DIRECTION */}
      <section className="border-t border-line bg-panel py-20 lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Production Notes</p>
            <h2 className="mt-2 !text-[clamp(36px,4.4vw,58px)] !leading-[1.04] tracking-[-0.035em] text-ink">
              Style and <span className="font-serif text-pink">Direction</span>
            </h2>
          </Reveal>
          <div className="mt-10">
            <CraftGrid items={craftCards} />
          </div>
        </div>
      </section>

      {/* ACT 7: RESULT + CLIENT LOGOS */}
      <ResultCard
        work={work}
        docs={docs}
        eyebrow="Social-Native Delivery"
        headline="Built for community culture, engineered for instant mobile sharing."
        sub="Delivered from animatic to final 2D animation with sound design ready for X, Telegram, and Discord."
        ctaLabel="Price a 2D animated short →"
        dark
      />

      {/* ACT 8: IN-DOM SEO DEEP-DIVE ACCORDION */}
      <SeoDeepDive
        eyebrow="Community Animation Guide"
        title="Full production & crypto animation notes"
        intro="Expand any section below for the complete meme-coin animation workflow and studio production guide."
        sections={deepDiveSections}
      />
    </>
  );
}


/* ============================================================================
   HYPER: EPISODE 2 (/work/hyper-episode-2/)
   ============================================================================ */
const HYPER_SCENES: StoryScene[] = [
  {
    badge: "Shot 01",
    title: "Neon City Street",
    body: "Atmospheric night-city establishing shot lit with layered rain reflections, signage glow, and deep indigo shadows.",
    img: "/work-assets/hyper-episode-2/still-1.jpg",
    alt: "Neon city street at night",
  },
  {
    badge: "Shot 02",
    title: "Hypertalks Interface",
    body: "Close-up screen storytelling grounding the episode's narrative beats in crisp graphic typography and dark ambient lighting.",
    img: "/work-assets/hyper-episode-2/still-2.jpg",
    alt: "\"hypertalks\" article on a laptop screen",
  },
  {
    badge: "Shot 03",
    title: "Apartment Solitude",
    body: "High-contrast interior framing using cool desk bounce light to anchor character mood before the scene escalates.",
    img: "/work-assets/hyper-episode-2/still-3.jpg",
    alt: "Lone figure at a desk in a dark apartment",
  },
  {
    badge: "Shot 04",
    title: "Blue Glass Tower",
    body: "Architectural silhouette bathed in electric blue night light, extending the 23-background visual world across Episode 2.",
    img: "/work-assets/hyper-episode-2/still-4.jpg",
    alt: "Glass tower lit in blue",
  },
];

const HYPER_CRAFT: CraftCard[] = [
  {
    icon: "film",
    title: "Animatic First",
    body: "Every camera move, cut, and timing beat across the 88-second episode was locked in the animatic before final ink and paint.",
  },
  {
    icon: "palette",
    title: "23 Painted Backgrounds",
    body: "Hand-painted moody neon environments built for atmospheric parallax, rain lighting, and consistent series art direction.",
  },
  {
    icon: "layers",
    title: "Episode-by-Episode Pipeline",
    body: "Reusable lighting keys, character model sheets, and compositing presets engineered for multi-episode animated series scale.",
  },
];

export function HyperActs({ work, docs }: Pick<ActProps, "work" | "docs">) {
  const frames: GalleryItem[] = (work.frames?.Frames ?? []).map((f, idx) => ({
    src: f.src,
    alt: f.alt,
    caption: f.alt,
    tag: `Key Frame · 0${idx + 1}`,
    w: f.w,
    h: f.h,
    darkBg: true,
  }));

  return (
    <>
      {/* ACT 3: BRIEF & APPROACH + PARALLAX NEON KEY ART */}
      <section className="overflow-x-clip border-t border-line bg-panel py-20 lg:py-28">
        <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-12 lg:gap-14`}>
          <div className="lg:col-span-6">
            <Reveal>
              <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Series Episode</p>
              <h2 className="mt-3 !text-[clamp(36px,4.4vw,58px)] !leading-[1.04] tracking-[-0.035em] text-ink">
                A neon city, <span className="font-serif text-pink">episode by episode.</span>
              </h2>
            </Reveal>
            <div className="mt-8 border-t-2 border-ink pt-5">
              <p className="text-[18px] leading-[1.68] text-ink-2">{work.approach}</p>
            </div>
            <Reveal delay={160}>
              <ul className="mt-8 flex flex-wrap gap-2">
                {["2D Series", "Animatic to Final", "23 Painted Backgrounds", "Neon Art Direction"].map((chip) => (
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

          <div className="lg:col-span-6">
            <ParallaxArt range={20}>
              <div className="overflow-hidden rounded-[28px] border-2 border-ink bg-ink shadow-[0_28px_60px_rgb(13_13_30/0.2)]">
                {/* eslint-disable-next-line @next/next/no-img-element -- neon city still */}
                <img
                  src="/work-assets/hyper-episode-2/still-1.jpg"
                  alt="Neon city street at night"
                  width={1920}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <div className="bg-ink px-6 py-4">
                  <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--color-lemon)]">
                    Hyper: Episode 2 · 88 Seconds · 23 Painted Backgrounds
                  </p>
                </div>
              </div>
            </ParallaxArt>
          </div>
        </div>
      </section>

      {/* ACT 4: INTERACTIVE NEON NIGHT-CITY FRAME EXPLORER */}
      <section className="stage stage-glow py-20 [--gx:80%] [--gy:10%] lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>Art Direction</p>
                <h2 className="mt-2 !text-[clamp(36px,4.4vw,58px)] !leading-[1.04] tracking-[-0.035em] text-white">
                  Mood &amp; lighting <span className="font-serif text-[var(--color-lemon)]">key frames.</span>
                </h2>
              </div>
              <p className="max-w-[44ch] text-[18px] leading-relaxed text-on-stage-muted">
                Step through four painted lighting studies anchoring Episode 2&apos;s night-city atmosphere.
              </p>
            </div>
          </Reveal>
          <div className="mt-10">
            <SceneStoryboardScrubber scenes={HYPER_SCENES} label="Lighting Studies" accentNote="Neon Night City" />
          </div>
        </div>
      </section>

      {/* ACT 5: LIGHTBOX GALLERY */}
      <section className="bg-white py-20 lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Behind the Scenes</p>
            <h2 className="mt-2 !text-[clamp(36px,4.4vw,58px)] !leading-[1.04] tracking-[-0.035em] text-ink">
              Production <span className="font-serif text-pink">frames.</span>
            </h2>
          </Reveal>
          <div className="mt-10">
            <LightboxGallery items={frames} featuredFirst={false} />
          </div>
        </div>
      </section>

      {/* ACT 6: CRAFT */}
      <section className="border-t border-line bg-panel py-20 lg:py-28">
        <div className={WRAP}>
          <Reveal>
            <p className={`${EYEBROW} uppercase tracking-[0.09em] text-pink-ink`}>Series Pipeline</p>
            <h2 className="mt-2 !text-[clamp(36px,4.4vw,58px)] !leading-[1.04] tracking-[-0.035em] text-ink">
              Built for <span className="font-serif text-pink">series scale.</span>
            </h2>
          </Reveal>
          <div className="mt-10">
            <CraftGrid items={HYPER_CRAFT} />
          </div>
        </div>
      </section>

      {/* ACT 7: RESULT + CLIENT LOGOS */}
      <ResultCard
        work={work}
        docs={docs}
        eyebrow="Finished Episode"
        headline="88 seconds of moody 2D series animation across 23 custom backgrounds."
        sub="Delivered from animatic to final composite on a repeatable episode-by-episode production pipeline."
        ctaLabel="Price an animated series →"
        dark
      />
    </>
  );
}
