import * as cheerio from "cheerio";
import type { Doc } from "@/lib/content";
import { getService } from "@/lib/service";
import { parseHero } from "@/lib/liveSections";
import { liveHtml } from "@/lib/render";
import { portfolioItems, portfolioTags } from "@/lib/portfolio";
import { LiveHero } from "@/components/service/sections/LiveHero";
import { ProofBand } from "@/components/home/ProofBand";
import { WorkGrid } from "@/components/portfolio/WorkGrid";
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

/** /animation-portfolio/: clean hero (live copy), trust band, every video in one filterable grid, slim closing with the form. */
export function PortfolioPage({ doc }: { doc: Doc }) {
  const s0 = liveHtml(doc.sections[0].html);
  const hero = parseHero(s0);
  // The live eyebrow sits in a div ("Our Work"); the live link "Our Case Studies →" is the hero's text link.
  const $ = cheerio.load(s0, null, false);
  const eyebrow = hero.eyebrow || $("div").filter((_, d) => $(d).children().length === 0 && !!$(d).text().trim()).first().text().trim();
  const items = portfolioItems();
  return (
    <div className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      <LiveHero h1Html={doc.h1Html} hero={{ ...hero, eyebrow, extraHtml: hero.extraHtml.filter((x) => x.trim() !== eyebrow) }} ok wall={WALL} heroStyle="home" />
      <Trust />
      <section aria-labelledby="work-h" className="stage" data-block="added">
        <div className={`${WRAP} py-16 lg:py-20`}>
          <p className={`${EYEBROW} text-[var(--color-lemon)]`}>{items.length} films and clips</p>
          <h2 id="work-h" className={`${H2} mt-2 text-white [&_span]:font-serif [&_span]:!font-normal [&_span]:text-[var(--color-lemon)]`}>
            Every project, <span>in one place.</span>
          </h2>
          <div className="mt-10">
            <WorkGrid items={items} tags={portfolioTags(items)} />
          </div>
        </div>
      </section>
      <SlimClosing heading={<>Let&apos;s make <span>yours.</span></>} needs={form.needs} preselect="Not sure" />
      <EstimateQuiz pricing={quizPricingFor("explainer")} />
      <StickyCta href="#book" hideOn={["book"]} quiz />
    </div>
  );
}

/** /case-studies/: clean hero, trust band, the live case-study cards (same words, links and images) on the ink stage, closing. */
export function CaseStudiesIndex({ doc }: { doc: Doc }) {
  const $ = cheerio.load(liveHtml(doc.sections[0].html), null, false);
  const leafs = $("div, p").filter((_, d) => $(d).children().length === 0 && !!$(d).text().trim() && !$(d).closest("a").length);
  const eyebrow = leafs.eq(0).text().trim();
  const lead = leafs.eq(1).text().trim();
  const cards = $("a")
    .filter((_, a) => $(a).find("img").length > 0)
    .map((_, a) => {
      const el = $(a);
      const img = el.find("img").first();
      const texts = el.find("div").filter((_, d) => $(d).children().length === 0 && !!$(d).text().trim());
      return {
        href: el.attr("href") ?? "",
        src: img.attr("src") ?? "",
        alt: img.attr("alt") ?? "",
        label: texts.eq(0).text().trim(),
        title: texts.eq(1).text().trim(),
        body: el.find("p").first().text().trim(),
        cta: el.find("span").last().text().trim(),
      };
    })
    .get();
  const hero = { eyebrow, leadHtml: lead, ctas: [], bullets: [], items: [], links: [], stats: [], extraHtml: [], source: "" } as unknown as ReturnType<typeof parseHero>;
  return (
    <div className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      <LiveHero h1Html={doc.h1Html} hero={hero} ok wall={WALL} heroStyle="home" />
      <Trust />
      <section aria-label="Case studies" className="stage" data-block="live" data-live="cards">
        <div className={`${WRAP} py-16 lg:py-20`}>
          <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => (
              <li key={c.href}>
                <a href={c.href} className="group block rounded-[18px] focus-visible:outline-offset-4">
                  <span className="relative block aspect-video overflow-hidden rounded-[18px] bg-stage-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.src} alt={c.alt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </span>
                  <span className={`${EYEBROW} mt-5 block text-[var(--color-lemon)]`}>{c.label}</span>
                  <span className="mt-1 block font-[family-name:var(--font-display)] text-[24px] font-black leading-tight text-white">{c.title}</span>
                  <span className="mt-2 block text-[16px] leading-relaxed text-white/75">{c.body}</span>
                  <span className="mt-4 inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold text-white underline underline-offset-4 group-hover:text-[var(--color-lemon)]">
                    {c.cta} <span aria-hidden>→</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <SlimClosing heading={<>Start a <span>similar project.</span></>} needs={form.needs} preselect="Not sure" />
      <EstimateQuiz pricing={quizPricingFor("explainer")} />
      <StickyCta href="#book" hideOn={["book"]} quiz />
    </div>
  );
}
