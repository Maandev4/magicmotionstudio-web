import * as cheerio from "cheerio";
import type { Doc } from "@/lib/content";
import { getService } from "@/lib/service";
import { parseHero } from "@/lib/liveSections";
import { liveHtml } from "@/lib/render";
import { portfolioItems, portfolioTags } from "@/lib/portfolio";
import { allWork } from "@/lib/work";
import { LiveHero } from "@/components/service/sections/LiveHero";
import { ProofBand } from "@/components/home/ProofBand";
import { WorkGrid } from "@/components/portfolio/WorkGrid";
import { CaseStudiesShowcase, type CaseStudyCard } from "@/components/portfolio/CaseStudiesShowcase";
import { SlimClosing } from "@/components/portfolio/SlimClosing";
import { StickyCta } from "@/components/StickyCta";
import { EstimateQuiz } from "@/components/EstimateQuiz";
import { quizPricingFor } from "@/lib/service";
import { WRAP, EYEBROW, H2_LIVE as H2 } from "@/components/service/sections/ui";
import type { WallTile } from "@/components/service/WorkWall";

/** Hero wall for the portfolio pages: one still per project, no repeats (anime and business work). */
const WALL: WallTile[] = [
  { name: "BitBrawl", poster: "/video/bitbrawl-final-poster.webp", youtube: "mxRJSxHpsD4" },
  { name: "Anime: neon city chase", poster: "/video/anime-neon-city-poster.webp", loop: "/video/anime-neon-city-preview.mp4" },
  { name: "Larry N' Leonard", poster: "/video/larry-n-leonard-poster.webp", youtube: "tF6wMh8M2Bw" },
  { name: "Enter Tech", poster: "/video/enter-tech-artificial-intelligence-poster.webp", loop: "/video/enter-tech-artificial-intelligence-preview.mp4" },
  { name: "Anime: reaching for the stars", poster: "/video/anime-constellation-poster.webp", loop: "/video/anime-constellation-preview.mp4" },
  { name: "Bitzer AG", poster: "/wall/bitzer-720.webp", youtube: "tHPLhVwOXhg" },
  { name: "Anime: future city", poster: "/video/anime-future-city-poster.webp", loop: "/video/anime-future-city-preview.mp4" },
  { name: "LLC Booster", poster: "/wall/stills/llc-dashboard.webp", full: "/work/llc-booster/llc-booster-saas-launch.mp4" },
  { name: "Bee-Bot", poster: "/wall/stills/beebot-island.webp", youtube: "xNGYuMAsJ7k" },
  { name: "Hyper", poster: "/video/hyper-ep02-poster.webp" },
];

const form = { needs: ["Explainer", "Anime", "2D animation", "Not sure"] };

function Trust() {
  const shared = getService("/explainer-video-production/")!;
  return (
    <div data-block="added">
      <ProofBand compact eyebrow={shared.trust.label} heading={shared.trust.heading} headingAs="p" summary={shared.trust.summary} stats={shared.trust.stats} />
    </div>
  );
}

/** /animation-portfolio/: Living Wall hero, trust band, hover-play filterable grid, slim closing with quote form. */
export function PortfolioPage({ doc }: { doc: Doc }) {
  const s0 = liveHtml(doc.sections[0].html);
  const hero = parseHero(s0);
  const $ = cheerio.load(s0, null, false);
  const eyebrow = hero.eyebrow || $("div").filter((_, d) => $(d).children().length === 0 && !!$(d).text().trim()).first().text().trim();
  const items = portfolioItems();
  return (
    <div className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      <LiveHero h1Html={doc.h1Html} hero={{ ...hero, eyebrow, extraHtml: hero.extraHtml.filter((x) => x.trim() !== eyebrow) }} ok wall={WALL} heroStyle="home" />
      <Trust />
      <section aria-labelledby="work-h" className="stage stage-glow [--gx:80%] [--gy:0%]" data-block="added">
        <div className={`${WRAP} py-20 lg:py-24`}>
          <p className={`${EYEBROW} uppercase tracking-[0.09em] text-[var(--color-lemon)]`}>{items.length} films and clips</p>
          <h2 id="work-h" className={`${H2} mt-2 text-white [&_span]:font-serif [&_span]:!font-normal [&_span]:text-[var(--color-lemon)]`}>
            Every project, <span>in one place.</span>
          </h2>
          <div className="mt-10">
            <WorkGrid items={items} tags={portfolioTags(items)} />
          </div>
        </div>
      </section>
      <div className="border-t border-white/10">
        <SlimClosing heading={<>Let&apos;s make <span>yours.</span></>} needs={form.needs} preselect="Not sure" />
      </div>
      <EstimateQuiz pricing={quizPricingFor("explainer")} />
      <StickyCta href="#book" hideOn={["book"]} quiz />
    </div>
  );
}

/** /case-studies/: Living Wall hero, trust band, interactive hover-play case study showcase on dark stage, closing. */
export function CaseStudiesIndex({ doc }: { doc: Doc }) {
  const works = allWork();
  const $ = cheerio.load(liveHtml(doc.sections[0].html), null, false);
  const leafs = $("div, p").filter((_, d) => $(d).children().length === 0 && !!$(d).text().trim() && !$(d).closest("a").length);
  const eyebrow = leafs.eq(0).text().trim();
  const lead = leafs.eq(1).text().trim();

  const catOf = (label: string, format?: string) => {
    if (format === "anime" || /anime|action|fight/i.test(label)) return "Anime & Action";
    if (format === "explainer" || format === "motion" || /explainer|motion/i.test(label)) return "Explainers";
    if (/education|kids|school/i.test(label)) return "Education";
    return "2D & Series";
  };

  const liveCards: CaseStudyCard[] = $("a")
    .filter((_, a) => $(a).find("img").length > 0)
    .map((_, a) => {
      const el = $(a);
      const img = el.find("img").first();
      const texts = el.find("div").filter((_, d) => $(d).children().length === 0 && !!$(d).text().trim());
      const href = el.attr("href") ?? "";
      const normPath = href.replace(/^https?:\/\/[^/]+/, "");
      const matched = works.find((w) => w.path === normPath || normPath.includes(w.slug));
      const label = texts.eq(0).text().trim();
      return {
        href,
        src: img.attr("src") ?? "",
        alt: img.attr("alt") ?? "",
        label,
        title: texts.eq(1).text().trim(),
        body: el.find("p").first().text().trim(),
        cta: el.find("span").last().text().trim(),
        preview: matched?.video.preview || undefined,
        category: catOf(label, matched?.format),
      };
    })
    .get();
  // Every published case study is on this index (2026-12-11, internal-linking): work that the live page has no card for
  // is added after the live cards, from its own data. Held or unapproved work never appears (allWork).
  const cards: CaseStudyCard[] = [
    ...liveCards,
    ...works
      .filter((w) => !liveCards.some((c) => c.href.replace(/^https?:\/\/[^/]+/, "") === w.path))
      .map((w) => ({
        href: w.path,
        src: w.video.heroPoster ?? w.video.poster,
        alt: `${w.title}: ${w.summary}`,
        label: w.tags.join(" · "),
        title: w.client || w.title,
        body: w.summary,
        cta: liveCards[0]?.cta || "View case study",
        preview: w.video.preview || undefined,
        category: catOf(w.tags.join(" "), w.format),
      })),
  ];

  const hero = { eyebrow, leadHtml: lead, ctas: [], bullets: [], items: [], links: [], stats: [], extraHtml: [], source: "" } as unknown as ReturnType<typeof parseHero>;
  return (
    <div className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      <LiveHero h1Html={doc.h1Html} hero={hero} ok wall={WALL} heroStyle="home" />
      <Trust />
      <section aria-label="Case studies" className="stage stage-glow [--gx:20%] [--gy:5%]" data-block="live" data-live="cards">
        <div className={`${WRAP} py-20 lg:py-24`}>
          <CaseStudiesShowcase cards={cards} />
        </div>
      </section>
      <div className="border-t border-white/10">
        <SlimClosing heading={<>Start a <span>similar project.</span></>} needs={form.needs} preselect="Not sure" />
      </div>
      <EstimateQuiz pricing={quizPricingFor("explainer")} />
      <StickyCta href="#book" hideOn={["book"]} quiz />
    </div>
  );
}
