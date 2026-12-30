import { aiMonthly, aiPricing, aiTiers, pricing, revisionsLine, usd as usdPrice } from "@/lib/pricing";
import { aiLaunch } from "@/lib/aiLaunch";
import Link from "next/link";
import * as cheerio from "cheerio";
import type { Doc } from "@/lib/content";
import { getDoc } from "@/lib/content";
import { allWork, filmOf } from "@/lib/work";
import { jsonLd, pageSchema } from "@/lib/schema";
import { quizPricingFor, servicePricing, type ServiceData } from "@/lib/service";
import site from "@/content/site.json";
import { RevealHeading } from "@/components/RevealHeading";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { QuotePanel } from "@/components/QuotePanel";
import { QuoteRedirect } from "@/components/service/QuoteRedirect";
import { StickyCta } from "@/components/StickyCta";
import { EstimateButton, EstimateQuiz } from "@/components/EstimateQuiz";
import { VideoLightboxButton } from "@/components/service/VideoLightboxButton";
import { Scroller } from "@/components/service/Scroller";
import { LivingWall, type WallTile as LivingTile } from "@/components/home/LivingWall";
import { ProcessSteps } from "@/components/service/ProcessSteps";
import { HomeReviews } from "@/components/reviews/HomeReviews";
import { ProofBand } from "@/components/home/ProofBand";
import { type WorkRow } from "@/components/home/WorkRows";
import { PortfolioSection } from "@/components/service/sections/PortfolioSection";
import { PricingSection } from "@/components/service/sections/PricingSection";
import { AiPricingSection } from "@/components/service/sections/AiPricingSection";
import { AiConcernsSection, AiJumpBar, AiOwnerBand, AiVsTwoDSection, universalAiFaqs } from "@/components/service/sections/AiConversionBlocks";
import { FaqSection } from "@/components/service/sections/FaqSection";
import { CompareChanges } from "@/components/service/sections/CompareChanges";
import { RelatedArticles } from "@/components/service/sections/RelatedArticles";

const WRAP = "mx-auto max-w-[1200px] px-4 sm:px-8";
const SECTION = `${WRAP} py-14 lg:py-16`;
const EYEBROW = "font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink";
const CHIP = ["bg-[var(--color-lemon)]", "bg-pink", "bg-[#78d8d8]"];
const plain = (html: string) => cheerio.load(html, null, false).root().text().replace(/\s+/g, " ").trim();

// File stems under public/wall/; LivingWall adds the folder (keeps "/wall/<name>" paths out of the RSC payload).
const tile = (img: string, shape: LivingTile["shape"], tone: string): LivingTile => ({ img, shape, tone });
const HOME_TILES: LivingTile[] = [
  tile("bitzer", "wide", "#cfe3ee"),
  tile("bitbrawl", "portrait", "#c87850"),
  tile("entertech", "wide", "#182848"),
  tile("hyper", "portrait", "#0e2a33"),
  tile("larry", "wide", "#d8d8d8"),
  tile("entertech-basics", "portrait", "#2a1e5a"),
  tile("beebot", "wide", "#58b8e8"),
  tile("bitzer-tablet", "portrait", "#5aa8a0"),
  tile("noir", "wide", "#2a0a0a"),
  tile("hyper-alley", "portrait", "#14141c"),
  tile("bitbrawl-island", "wide", "#c8805a"),
  tile("bitbrawl-city", "portrait", "#3a2a5a"),
  tile("noir-sunset", "wide", "#3a0e0e"),
];
const HOME_COLUMNS = Array.from({ length: 5 }, (_, c) => Array.from({ length: 6 }, (_, k) => HOME_TILES[(c * 6 + k) % HOME_TILES.length]));

function H2({ h, className = "" }: { h: { before: string; accent: string }; className?: string }) {
  return <RevealHeading a={h.before} b={h.accent} className={className} />;
}

/** Service + Offer + FAQPage + BreadcrumbList from the facts shown on the page; other live nodes kept. */
function schema(doc: Doc, d: ServiceData) {
  const isAi = d.pricingCategory === "ai";
  const { plans } = isAi ? { plans: [] } : servicePricing(d.pricingCategory);
  const url = doc.seo.canonical;
  const live = (pageSchema(doc, ["FAQPage", "Question", "Answer", "BreadcrumbList", "ListItem"])?.["@graph"] ?? []) as Record<string, unknown>[];
  const kept = live.filter((n) => ![n["@type"]].flat().includes("Service"));
  const offers = isAi
    ? [
        ...aiTiers.map((t) => ({
          "@type": "Offer",
          name: t.name,
          description: `${t.length}, ${t.turnaround}. ${t.included}.`,
          price: t.price,
          priceCurrency: "USD",
          url: `${url}#pricing`,
        })),
        {
          "@type": "Offer",
          name: aiMonthly.name,
          description: `${aiMonthly.headline} ${aiMonthly.minimum}. ${aiMonthly.billingNote}`,
          price: aiMonthly.price,
          priceCurrency: "USD",
          url: `${url}#ai-plan-monthly`,
        },
      ]
    : plans.map((p) => ({ "@type": "Offer", name: `${p.name} plan`, description: `${p.headline}. ${p.who}`, price: p.price, priceCurrency: "USD", url }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...kept,
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: d.labels?.schemaName ?? "Animated Explainer Video Production",
        serviceType: d.labels?.serviceType ?? "Explainer video production",
        url,
        description: d.inShort,
        provider: { "@id": "https://magicmotionstudio.com/#organization" },
        areaServed: [
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "Australia" },
        ],
        offers,
      },
      ...(d.hero.video
        ? [
            {
              "@type": "VideoObject",
              "@id": `${url}#hero-video`,
              name: d.hero.video.name,
              description: d.hero.video.description,
              thumbnailUrl: [`https://magicmotionstudio.com${d.hero.video.base}-poster.jpg`, `https://magicmotionstudio.com${d.hero.video.base}-poster.webp`],
              uploadDate: d.hero.video.uploadDate,
              duration: d.hero.video.duration,
              contentUrl: `https://magicmotionstudio.com${d.hero.video.base}.mp4`,
              publisher: { "@id": "https://magicmotionstudio.com/#organization" },
            },
          ]
        : []),
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: (isAi ? [...d.faq.items, ...universalAiFaqs()] : d.faq.items).map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://magicmotionstudio.com/" },
          { "@type": "ListItem", position: 2, name: d.breadcrumb, item: url },
        ],
      },
    ],
  };
}

export function ServiceTemplate({ doc, data: d }: { doc: Doc; data: ServiceData }) {
  if (d.pricingCategory === "ai") return <AiServiceBody doc={doc} data={d} />;
  const { plans } = servicePricing(d.pricingCategory);
  const workFilters = d.work.filters;
  const quizPricing = quizPricingFor(d.pricingCategory);
  const works = allWork();
  const work = (slug: string) => works.find((w) => w.slug === slug);
  const workRows: WorkRow[] = d.work.items.flatMap((it) => {
    const w = it.local ? null : work(it.work);
    if (!it.local && !w) return [];
    return [
      {
        name: it.local ? it.local.title : w!.client || w!.title,
        href: w ? w.path : d.work.more.href,
        cta: w ? undefined : "See more explainers →",
        headline: it.row.headline,
        story: it.row.story,
        stats: it.row.stats ?? w?.metrics ?? [],
        bullets: it.row.bullets ?? (w?.facts ?? []).slice(0, 2),
        poster: it.local ? `${it.local.video.base}-poster.jpg` : w!.video.poster,
        youtube: w?.video.youtube || undefined,
        preview: it.local ? `${it.local.video.base}.mp4` : w?.video.preview || filmOf(w),
        quote: w?.quote ? { text: w.quote.text, who: w.quote.who } : undefined,
        tag: it.industry ?? w?.industry,
      },
    ];
  });
  const articles = d.articles.flatMap((p) => getDoc(p) ?? []);
  const rest = d.faq.items.filter((_, i) => !d.faq.top.includes(i));
  const faqCard = (cls: string) => (
    <div className={`rounded-[20px] bg-ink p-7 text-white ${cls}`}>
      <p className="font-[family-name:var(--font-display)] text-[20px] font-bold">Talk it through</p>
      <a href={`mailto:${site.email}`} className="mt-2 block w-fit text-[17px] text-white/85 underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)]">{site.email}</a>
      <EstimateButton location="service-faq" className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--color-lemon)] px-6 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)] sm:w-auto">
        Get a price in 24h
      </EstimateButton>
    </div>
  );

  const ON_INK_H2 = "[&_h2]:text-white [&_.text-pink]:!text-[var(--color-lemon)]";
  const INK_EYEBROW = "font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]";
  const visible = d.why.visible ?? [];

  return (
    <div className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema(doc, d))} />

      {/* 1. Hero: Living Wall homepage style (owner-approved 2026-12-09). LCP is the H1 text; wall images load after window load. */}
      <section className={`relative isolate -mt-[84px] flex ${d.hero.grow ? "min-h-[max(100svh,820px)]" : "h-[100svh] min-h-[820px]"} items-center justify-center overflow-hidden bg-black pb-12 pt-[124px] text-white`}>
        <LivingWall columns={HOME_COLUMNS} />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgb(0_0_0/0.73)_0%,rgb(10_10_12/0.69)_50%,rgb(0_0_0/0.71)_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_46%_at_50%_52%,rgb(0_0_0/0.64)_0%,rgb(0_0_0/0.56)_45%,rgb(0_0_0/0.3)_72%,rgb(0_0_0/0)_100%)] lg:bg-[radial-gradient(ellipse_50%_56%_at_50%_47%,rgb(0_0_0/0.77)_0%,rgb(0_0_0/0.7)_48%,rgb(0_0_0/0.38)_74%,rgb(0_0_0/0)_100%)]"
        />
        <div className="relative z-10 mx-auto flex max-w-[1180px] flex-col items-center px-4 text-center sm:px-8">
          <p className="mb-5 font-[family-name:var(--font-display)] text-[17px] font-bold leading-snug text-white/85 [text-shadow:0_1px_12px_rgb(13_13_30/0.5)] lg:text-[18px]">
            {d.labels?.eyebrow ?? "Explainer Video Production Studio"}
          </p>
          <h1
            className="max-w-[1060px] text-white [text-wrap:balance] lg:[text-shadow:0_2px_22px_rgb(13_13_30/0.45)]"
            style={{
              // Fixed lines: shrink on narrow phones just enough that each set line fits (owner 2026-12-22, explainer page).
              fontSize: d.hero.h1.lines
                ? "clamp(34px, calc((100vw - 32px) * 0.112), clamp(46px, min(calc(26px + 5.8vw), calc(14.5vh - 32px)), 96px))"
                : "clamp(46px, min(calc(26px + 5.8vw), calc(14.5vh - 32px)), 96px)",
              lineHeight: 1.08,
              WebkitTextStroke: "1px rgb(13 13 30 / 0.55)",
              paintOrder: "stroke fill",
            }}
          >
            {d.hero.h1.lines ? (
              // Owner 2026-12-22: the same fixed lines at every width, one display:block span each; the accent gets its own
              // line. Each span ends in a space so the H1 text reads as one plain sentence.
              (() => {
                const words = d.hero.h1.before.split(" ");
                let at = 0;
                return d.hero.h1.lines.map((n, li) => {
                  const line = words.slice(at, at + n);
                  const first = at === 0;
                  at += n;
                  return (
                    <span key={li} className="block">
                      {first ? (
                        <>
                          <span className="font-serif text-pink" style={{ lineHeight: "inherit" }}>{line[0]}</span> {line.slice(1).join(" ")}{" "}
                        </>
                      ) : (
                        <>{line.join(" ")} </>
                      )}
                    </span>
                  );
                });
              })()
            ) : (
              <>
                <span className="font-serif text-pink" style={{ lineHeight: "inherit" }}>
                  {d.hero.h1.before.split(" ")[0]}
                </span>{" "}
                {d.hero.h1.before.split(" ").slice(1).join(" ")}{" "}
              </>
            )}
            <span className="relative inline-block whitespace-nowrap font-serif text-[#60a5f5]" style={{ lineHeight: "inherit" }}>
              {d.hero.h1.accent}
              <svg
                aria-hidden
                viewBox="0 0 400 24"
                preserveAspectRatio="none"
                className="absolute -bottom-[0.06em] left-[2%] h-[0.2em] w-[94%] overflow-visible"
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
          <p className="mt-6 max-w-[760px] text-[20px] leading-relaxed text-white [text-shadow:0_1px_14px_rgb(13_13_30/0.55)] lg:text-[24px]">
            {d.hero.sub.replace("3–4 weeks", "3\u20134\u00A0weeks")}
          </p>
          <div id="hero-ctas" className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-5">
            <EstimateButton location="service-hero" className="inline-flex min-h-[52px] w-full items-center justify-center whitespace-nowrap rounded-full bg-[#fff259] px-9 font-[family-name:var(--font-display)] text-[18px] font-bold text-ink transition hover:brightness-95 sm:w-auto lg:min-h-16 lg:text-[19px]">
              Get a price in 24h
            </EstimateButton>
            <VideoLightboxButton src={d.featured.video.base + ".mp4"} title={d.featured.video.name} className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 whitespace-nowrap rounded-full border-2 border-white bg-transparent pl-2.5 pr-8 text-[18px] font-semibold text-white transition hover:bg-white/10 sm:w-auto lg:min-h-16 lg:pl-3 lg:text-[19px]">
              <span aria-hidden className="flex size-9 items-center justify-center rounded-full bg-white text-ink lg:size-11">
                <svg viewBox="0 0 24 24" className="ml-0.5 size-3.5" fill="currentColor">
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                </svg>
              </span>
              Watch the reel
            </VideoLightboxButton>
          </div>
          <p className="mt-4 font-[family-name:var(--font-display)] text-[17px] font-bold text-white [text-shadow:0_1px_12px_rgb(13_13_30/0.55)] lg:text-[18px]">
            {d.labels?.priceLine ?? "Explainers"} from {usdPrice(plans[0]?.price ?? pricing.categories.find((c) => c.id === "explainer")!.starter)}
          </p>
          <p className="mt-2 flex flex-col items-center text-[17px] text-white/85 [text-shadow:0_1px_12px_rgb(13_13_30/0.55)] sm:block lg:text-[18px]">
            <span className="whitespace-nowrap">
              <span aria-hidden className="text-[#fff259]">★</span> <strong className="text-white">{site.rating.value}</strong> {site.rating.label}
            </span>
            <span aria-hidden className="hidden sm:inline"> · </span>
            <span className="whitespace-nowrap">
              Delivered in <strong className="text-white">3–4 weeks</strong>
            </span>
          </p>
        </div>
      </section>

      {/* 2. Trust band (homepage component, page-specific label + summary) */}
      <ProofBand compact eyebrow={d.trust.label} heading={d.trust.pageHeading ?? d.trust.heading} headingAs="h2" summary={d.trust.pageSummary ?? d.trust.summary} summaryLink={d.trust.pageSummaryLink} stats={d.trust.stats} />

      {/* Typical studio vs Magic Motion Studio */}
      <CompareChanges c={d.compareTable ? { ...d.compare, table: true } : d.compare} />

      {/* 4. Work: portfolio rows (library), industry tabs + "Explainers for:" line */}
      <PortfolioSection
        rows={workRows}
        filters={workFilters}
        industryLinks={d.work.industryLinks}
        currentPath={doc.path}
        heading={
          <>
            <p className={INK_EYEBROW}>{d.work.eyebrow}</p>
            <div className={ON_INK_H2}>
              <H2 h={d.work.h2} className="mt-2" />
            </div>
            <p className="mx-auto mt-4 max-w-[60ch] text-lg text-white/70">{d.work.intro}</p>
          </>
        }
      />

      {/* 5. Pricing (library): short copy + link cards left, switchable plan card right */}
      <PricingSection
        labelledBy="pricing"
        eyebrow={d.pricing.eyebrow}
        heading={
          <div id="pricing" className="[&_.text-pink]:!text-pink-ink">
            <H2 h={d.pricing.h2} className="mt-5" />
          </div>
        }
        short={d.pricing.short}
        shortLink={d.pricing.shortLink}
        moreHref={d.pricing.more.href}
        textClass="text-muted"
        cards={{ category: d.pricingCategory, srSuffix: "production plan" }}
      />

      {/* 8. Process (homepage component, white) */}
      <ProcessSteps
        steps={d.process.steps}
        heading={
          <>
            <H2 h={d.process.h2} />
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted">{d.process.sub}</p>
          </>
        }
        cta={<EstimateButton location="service-process" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-lemon)] px-7 font-semibold text-ink">Get my estimate <span aria-hidden className="ml-1.5">→</span></EstimateButton>}
      />

      {/* 9. Reviews: the locked testimonial design (components/reviews/ReviewsSection), same reviews and order as the homepage */}
      <HomeReviews
        heading={
          <>
            {d.reviews.h2.before} <span className="font-serif text-[var(--color-lemon)]">{d.reviews.h2.accent}</span>
          </>
        }
        after={
          d.reviews.videos.length > 0 && (
            <ul aria-label="Video testimonials" className="mt-10 grid gap-6 md:grid-cols-2">
              {d.reviews.videos.map((v) => (
                <li key={v.youtube}>
                  <YouTubeFacade embed={`https://www.youtube.com/embed/${v.youtube}`} title={v.title} />
                </li>
              ))}
            </ul>
          )
        }
      />

      {/* Lemon CTA band (as on the homepage) */}
      <section aria-label="Get a price" className="bg-[var(--color-lemon)] text-ink">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 px-4 py-9 text-center sm:flex-row sm:px-8 sm:text-left lg:py-10">
          <p className="font-[family-name:var(--font-display)] text-[28px] font-black tracking-[-0.025em] lg:text-[36px]">{d.band.text}</p>
          <EstimateButton location="service-band" className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-ink px-8 font-[family-name:var(--font-display)] text-[18px] font-bold text-white transition hover:bg-ink-2 sm:w-auto">
            {d.band.cta} <span aria-hidden className="ml-2">→</span>
          </EstimateButton>
        </div>
      </section>

      {/* 6. Styles (light grey); 2-line teasers, full text behind "Read more" */}
      <section aria-labelledby="types" className="bg-panel">
        <div className={SECTION}>
          <p className={EYEBROW}>{d.types.eyebrow}</p>
          <div id="types" className="[&_.text-pink]:!text-pink-ink">
            <H2 h={d.types.h2} className="mt-2" />
          </div>
          <p className="mt-4 max-w-[64ch] text-lg text-muted">{d.types.intro}</p>
          <Scroller label={d.labels?.styles ?? "Explainer video styles"}>
            {d.types.items.map((t, i) => (
              <li key={t.title} className="flex w-[78vw] max-w-[320px] shrink-0 snap-start flex-col rounded-[20px] border-2 border-line bg-white p-5 sm:w-[300px]">
                <span className={`self-start rounded-full px-3 py-1 font-[family-name:var(--font-display)] text-[13px] font-bold text-ink ${CHIP[i % 3]}`}>{t.tag}</span>
                <h3 className="mt-3 !text-[22px] !font-bold !leading-snug">{t.title}</h3>
                <details className="group/rm mt-2 text-[15px] leading-relaxed text-muted">
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="line-clamp-2 group-open/rm:line-clamp-none">{t.body}</span>
                    <span className="mt-1 inline-flex min-h-11 items-center text-[14px] font-semibold text-ink underline underline-offset-4 group-open/rm:hidden">Read more</span>
                  </summary>
                </details>
                <Link href={t.href!} className="mt-auto inline-flex min-h-11 items-center pt-3 font-[family-name:var(--font-display)] font-bold underline-offset-4 hover:underline">
                  {t.cta} <span aria-hidden className="ml-1">→</span>
                </Link>
              </li>
            ))}
          </Scroller>
        </div>
      </section>

      {/* 7. Why it works + stats (ink); 4 bullets visible, the rest behind "Read more" */}
      <section aria-labelledby="why" className="bg-ink text-white">
        <div className={SECTION}>
          <p className={INK_EYEBROW}>{d.why.eyebrow}</p>
          <div id="why" className={ON_INK_H2}>
            <H2 h={d.why.h2} className="mt-2" />
          </div>
          {d.why.numbers.stats.length > 0 && <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {d.why.numbers.stats.map((s) => (
              <div key={s.value} className="flex flex-col rounded-[20px] bg-white/5 p-5 lg:p-6">
                <dd className="font-[family-name:var(--font-display)] text-[clamp(40px,4.4vw,60px)] font-black leading-none tracking-[-0.03em] text-[var(--color-lemon)]">{s.value}</dd>
                <dt className="mt-3 flex flex-1 flex-col text-[15px] leading-snug text-white/80">
                  {s.label}
                  <span className="mt-auto block pt-3 text-[13px] text-white/60">{s.source}</span>
                </dt>
              </div>
            ))}
          </dl>}
          <details className="group/why mt-6">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-[family-name:var(--font-display)] font-bold text-[var(--color-lemon)] underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
              <span className="group-open/why:hidden">Read more</span>
              <span className="hidden group-open/why:inline">Show less</span>
            </summary>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {visible.map((i) => d.why.numbers.does.items[i]).filter(Boolean).map((x) => (
              <li key={x.title} className="flex gap-3">
                <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-[var(--color-lemon)]" />
                <span>
                  <span className="block text-[17px] font-semibold text-white">{x.title}</span>
                  <span className="mt-1 block text-[15px] leading-snug text-white/70">{x.body.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? x.body}</span>
                </span>
              </li>
            ))}
          </ul>
            <div className="mt-5 grid gap-4 text-lg leading-relaxed text-white/80 lg:grid-cols-2 lg:gap-10">
              {d.why.paragraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {d.why.benefits.map((b) => (
                <li key={b.title} className="rounded-[20px] bg-white/5 p-6">
                  <h3 className="!text-[20px] !font-bold !leading-snug text-white">{b.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/75">{b.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid gap-12 lg:grid-cols-2">
              <div>
                <h3 className="!text-[24px] !font-bold text-white">{d.why.numbers.outperforms.h3}</h3>
                {d.why.numbers.outperforms.paragraphs.map((p) => (
                  <p key={p.slice(0, 20)} className="mt-3 text-[16px] leading-relaxed text-white/80">{p}</p>
                ))}
              </div>
              <div>
                <h3 className="!text-[24px] !font-bold text-white">{d.why.numbers.does.h3}</h3>
                <ul className="mt-3 flex flex-col gap-3">
                  {d.why.numbers.does.items.map((x) => (
                    <li key={x.title} className="flex gap-3 text-[16px] leading-relaxed text-white/80">
                      <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-[var(--color-lemon)]" />
                      <span>
                        <strong className="text-white">{x.title}</strong> {x.body}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          <p className={`mt-10 ${INK_EYEBROW}`}>{d.why.numbers.eyebrow}</p>
          <div className={ON_INK_H2}>
            <H2 h={d.why.numbers.h2} className="mt-2" />
          </div>
          <p className="mt-4 max-w-[64ch] text-lg text-white/80">{d.why.numbers.intro}</p>
          </details>
        </div>
      </section>

      {/* 11. FAQ (library): sticky intro left, question rows right (xl+); single column below */}
      <FaqSection
        eyebrow={d.faq.eyebrow}
        heading={
          <div id="faq">
            <H2 h={d.faq.h2} className="mt-3 !text-[40px] xl:!text-[56px]" />
          </div>
        }
        introHtml={[d.faq.introHtml]}
        top={d.faq.top.map((i) => d.faq.items[i]).filter(Boolean)}
        rest={rest}
        card={faqCard}
      />

      {/* 12. Related articles (light grey), shared locked block */}
      <RelatedArticles docs={articles} />

      {/* 13. Form (ink) */}
      <section id="book" className="stage stage-glow stage-in [--gx:50%] [--gy:100%]">
        <span id="contact" className="sr-only" />
        <div className={`${WRAP} py-14 lg:py-16`}>
          <p className="text-center font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]">{d.book.eyebrow}</p>
          <h2 className="mt-2 text-center text-[clamp(38px,4.4vw,64px)] tracking-[-0.04em]">
            {d.book.h2.before} <span className="font-serif font-normal text-[var(--color-lemon)]">{d.book.h2.accent}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-center text-[17px] text-on-stage-muted">{d.book.sub}</p>
          <ul aria-label="At a glance" className="mx-auto mt-8 grid max-w-[880px] grid-cols-2 gap-px overflow-hidden rounded-[18px] bg-white/10 text-center sm:grid-cols-4">
            {d.book.stats.map((x) => (
              <li key={x} className="bg-stage px-3 py-4 font-[family-name:var(--font-display)] text-[16px] font-bold text-white">
                {/Google/.test(x) && <span aria-hidden className="mr-1 text-[var(--color-lemon)]">★</span>}
                {x}
              </li>
            ))}
          </ul>
          <QuotePanel
            calendly={site.calendly}
            proof
            preselect={d.preselect}
            needs={["Explainer", "Anime", "2D animation", "Not sure"]}
            submitLabel="Get my price"
            title="Get my estimate"
            heard={false}
            marks="ink"
            guarantees={["Full rights to your video", revisionsLine, "3–4 weeks, brief to final", "One team, no handoffs"]}
          />
        </div>
      </section>
      <StickyCta href="#book" hideOn={["hero-ctas", "book"]} quiz />
      <EstimateQuiz pricing={quizPricing} />
    </div>
  );
}

/**
 * AI video service template branch (separate from 2D so existing ServiceTemplate pages have zero byte diff).
 * Renders: Hero -> Direct Answer Block -> AI Pricing (cards + full table) -> Samples ("Samples coming soon")
 * -> Compare -> Process -> Reviews -> FAQ (matching FAQPage schema word for word) -> Quote Form.
 * Zero 2D plan names, zero 2D prices, zero EstimateQuiz leakage.
 */
function AiServiceBody({ doc, data: d }: { doc: Doc; data: ServiceData }) {
  const allFaqs = [...d.faq.items, ...universalAiFaqs()];
  const topFaqs = d.faq.top.map((i) => allFaqs[i]).filter(Boolean);
  const rest = allFaqs.filter((_, i) => !d.faq.top.includes(i));
  const faqCard = (cls: string) => (
    <div className={`rounded-[20px] bg-ink p-7 text-white ${cls}`}>
      <p className="font-[family-name:var(--font-display)] text-[20px] font-bold">Talk it through</p>
      <a href={`mailto:${site.email}`} className="mt-2 block w-fit text-[17px] text-white/85 underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)]">{site.email}</a>
      <EstimateButton location="ai-service-faq" className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--color-lemon)] px-6 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)] sm:w-auto">
        Get a price in 24h
      </EstimateButton>
    </div>
  );
  const ON_INK_H2 = "[&_h2]:text-white [&_.text-pink]:!text-[var(--color-lemon)]";
  const INK_EYEBROW = "font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]";
  const priceFirst = doc.path === "/ai-video-cost/";

  const samplesSection = d.aiSamples ? (
    <section id="samples" aria-labelledby="ai-samples-h" className="bg-ink text-white">
      <div className={priceFirst ? SECTION : `${WRAP} pb-14 pt-8 lg:pb-16 lg:pt-10`}>
        {!priceFirst && <AiJumpBar tone="dark" />}
        <p className={INK_EYEBROW}>{d.aiSamples.eyebrow}</p>
        <div id="ai-samples-h" className={ON_INK_H2}>
          <H2 h={d.aiSamples.h2} className="mt-2" />
        </div>
        <p className="mt-4 max-w-[66ch] text-lg leading-relaxed text-white/75">{d.aiSamples.intro}</p>

        {d.aiSamples.video ? (
          <div className="mt-8 overflow-hidden rounded-[24px] border border-white/15 bg-black/50 shadow-[0_24px_70px_rgb(0_0_0/0.45)]">
            <div className="relative aspect-video w-full bg-black">
              <video
                controls
                playsInline
                preload="none"
                poster={d.aiSamples.video.poster}
                aria-label={d.aiSamples.video.title}
                className="size-full object-cover"
              >
                <source src={d.aiSamples.video.src} type="video/mp4" />
              </video>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.04] px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[var(--color-lemon)] px-3 py-1 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.06em] text-ink">
                  {d.aiSamples.video.badge}
                </span>
                <span className="text-[14.5px] font-medium text-white/85">{d.aiSamples.video.caption}</span>
              </div>
              <span className="font-mono text-[13px] text-white/65">{d.aiSamples.video.duration}</span>
            </div>
          </div>
        ) : (
          <div className="mt-8 rounded-[24px] border-2 border-dashed border-white/25 bg-white/5 p-8 text-center sm:p-12">
            <span className="inline-block rounded-full bg-[var(--color-lemon)] px-4 py-1.5 font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.08em] text-ink">
              {d.aiSamples.emptyTitle}
            </span>
            <p className="mx-auto mt-4 max-w-[54ch] text-[17px] leading-relaxed text-white/80">
              {d.aiSamples.emptyBody}
            </p>
            <a
              href="#book"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 font-[family-name:var(--font-display)] text-[16px] font-bold text-ink transition hover:bg-[var(--color-lemon)]"
            >
              Request a test frame or scope <span aria-hidden className="ml-1.5">→</span>
            </a>
          </div>
        )}

        {d.aiSamples.services && d.aiSamples.services.length > 0 && (
          <div className="mt-10">
            <h3 className="font-[family-name:var(--font-display)] !text-[24px] !font-bold text-white">
              Services shown in this AI showcase
            </h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {d.aiSamples.services.map((svc, idx) => (
                <li
                  key={svc.title}
                  className="flex flex-col rounded-[20px] border border-white/12 bg-white/[0.05] p-6"
                >
                  <span className={`self-start rounded-full px-3 py-1 font-[family-name:var(--font-display)] text-[12px] font-bold text-ink ${CHIP[idx % 3]}`}>
                    {svc.tag}
                  </span>
                  <h4 className="mt-3.5 font-[family-name:var(--font-display)] !text-[19px] !font-bold leading-snug text-white">
                    {svc.title}
                  </h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/75">{svc.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <EstimateButton
                location="ai-samples-cta"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-lemon)] px-7 font-[family-name:var(--font-display)] text-[16px] font-bold text-ink transition hover:brightness-95"
              >
                Get a fixed quote in 24h <span aria-hidden className="ml-1.5">→</span>
              </EstimateButton>
              <a
                href="#pricing"
                className="inline-flex min-h-12 items-center font-[family-name:var(--font-display)] text-[15.5px] font-bold text-white/85 underline underline-offset-4 hover:text-[var(--color-lemon)]"
              >
                See fixed AI packages <span aria-hidden className="ml-1">↓</span>
              </a>
            </div>
          </div>
        )}

        {d.aiSamples.note && (
          <p className="mt-6 text-[14.5px] leading-relaxed text-white/65">{d.aiSamples.note}</p>
        )}
      </div>
    </section>
  ) : null;

  const answerSection = d.aiAnswer ? (
    <section id={d.aiAnswer.id} aria-labelledby={`${d.aiAnswer.id}-h`} className="border-b border-line bg-panel">
      <div className={priceFirst ? `${WRAP} pb-10 pt-8 lg:pb-14 lg:pt-10` : `${WRAP} py-10 lg:py-14`}>
        {priceFirst && <AiJumpBar tone="light" />}
        <div className="grid gap-8 rounded-[28px] border-2 border-line bg-white p-6 shadow-[0_14px_44px_rgb(13_13_30/0.05)] sm:p-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)] lg:items-center lg:gap-10 lg:p-10">
          <div>
            {d.aiAnswer.eyebrow && (
              <p className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-1 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-[var(--color-lemon)]">
                <span aria-hidden className="size-1.5 rounded-full bg-[var(--color-lemon)]" />
                {d.aiAnswer.eyebrow}
              </p>
            )}
            <h2
              id={`${d.aiAnswer.id}-h`}
              className={`max-w-[26ch] !text-[clamp(26px,2.7vw,38px)] !leading-[1.12] tracking-[-0.03em] text-ink ${d.aiAnswer.eyebrow ? "mt-4" : ""}`}
            >
              {d.aiAnswer.h2}
            </h2>
            <p className="mt-4 max-w-[64ch] border-l-4 border-[var(--color-lemon)] pl-4 text-[17.5px] leading-[1.7] text-ink-2 sm:pl-5">
              {d.aiAnswer.text}
            </p>
            {aiLaunch && d.aiAnswer.links && d.aiAnswer.links.length > 0 && (
              <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15.5px] text-ink-2">
                {d.aiAnswer.links.map((l) => (
                  <span key={l.href}>
                    {l.prefix ? `${l.prefix} ` : ""}
                    <Link href={l.href} className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4 hover:text-pink-ink">
                      {l.label}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </div>

          <div className="rounded-[22px] bg-ink p-6 text-white sm:p-7">
            <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--color-lemon)]">
              At a glance
            </p>
            <ul className="mt-4 flex flex-col gap-3 text-[15px] leading-snug text-white/90">
              {d.hero.proof.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden
                    className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] text-[12px] font-bold text-ink"
                  >
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="#pricing"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-5 font-[family-name:var(--font-display)] text-[15px] font-bold text-white transition hover:border-[var(--color-lemon)] hover:bg-[var(--color-lemon)] hover:text-ink"
            >
              See AI price table <span aria-hidden className="ml-1.5">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  ) : null;

  const pricingSection = (
    <AiPricingSection
      eyebrow={d.pricing.eyebrow}
      heading={<H2 h={d.pricing.h2} />}
      intro={d.pricing.intro}
    />
  );

  return (
    <div className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema(doc, d))} />

      {/* 1. Hero: Living Wall style */}
      <section className="relative isolate -mt-[84px] flex min-h-[max(92svh,760px)] items-center justify-center overflow-hidden bg-black pb-12 pt-[124px] text-white">
        <LivingWall columns={HOME_COLUMNS} />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgb(0_0_0/0.76)_0%,rgb(10_10_12/0.72)_50%,rgb(0_0_0/0.74)_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_46%_at_50%_52%,rgb(0_0_0/0.68)_0%,rgb(0_0_0/0.58)_45%,rgb(0_0_0/0.3)_72%,rgb(0_0_0/0)_100%)]"
        />
        <div className="relative z-10 mx-auto flex max-w-[1180px] flex-col items-center px-4 text-center sm:px-8">
          <p className="mb-5 font-[family-name:var(--font-display)] text-[17px] font-bold leading-snug text-white/85 [text-shadow:0_1px_12px_rgb(13_13_30/0.5)] lg:text-[18px]">
            {d.labels?.eyebrow ?? "AI Video Production Studio"}
          </p>
          <h1
            className="max-w-[1060px] text-white [text-wrap:balance] lg:[text-shadow:0_2px_22px_rgb(13_13_30/0.45)]"
            style={{
              fontSize: "clamp(42px, min(calc(24px + 5.4vw), calc(14vh - 30px)), 90px)",
              lineHeight: 1.08,
              WebkitTextStroke: "1px rgb(13 13 30 / 0.55)",
              paintOrder: "stroke fill",
            }}
          >
            <span className="font-serif text-pink" style={{ lineHeight: "inherit" }}>
              {d.hero.h1.before.split(" ")[0]}
            </span>{" "}
            {d.hero.h1.before.split(" ").slice(1).join(" ")}{" "}
            <span className="relative inline-block whitespace-nowrap font-serif text-[#60a5f5]" style={{ lineHeight: "inherit" }}>
              {d.hero.h1.accent}
              <svg
                aria-hidden
                viewBox="0 0 400 24"
                preserveAspectRatio="none"
                className="absolute -bottom-[0.06em] left-[2%] h-[0.2em] w-[94%] overflow-visible"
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
          <p className="mt-6 max-w-[740px] text-[20px] leading-relaxed text-white [text-shadow:0_1px_14px_rgb(13_13_30/0.55)] lg:text-[23px]">
            {d.hero.sub}
          </p>
          <div id="hero-ctas" className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-5">
            <EstimateButton location="ai-service-hero" className="inline-flex min-h-[52px] w-full items-center justify-center whitespace-nowrap rounded-full bg-[#fff259] px-9 font-[family-name:var(--font-display)] text-[18px] font-bold text-ink transition hover:brightness-95 sm:w-auto lg:min-h-16 lg:text-[19px]">
              Get a price in 24h
            </EstimateButton>
            {d.aiSamples?.video ? (
              <VideoLightboxButton
                src={d.aiSamples.video.src}
                title={d.aiSamples.video.title}
                className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 whitespace-nowrap rounded-full border-2 border-white bg-transparent pl-2.5 pr-8 text-[18px] font-semibold text-white transition hover:bg-white/10 sm:w-auto lg:min-h-16 lg:pl-3 lg:text-[19px]"
              >
                <span aria-hidden className="flex size-9 items-center justify-center rounded-full bg-white text-ink lg:size-11">
                  <svg viewBox="0 0 24 24" className="ml-0.5 size-3.5" fill="currentColor">
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                  </svg>
                </span>
                Watch AI showcase
              </VideoLightboxButton>
            ) : (
              <a
                href="#pricing"
                className="inline-flex min-h-[52px] w-full items-center justify-center whitespace-nowrap rounded-full border-2 border-white bg-transparent px-8 text-[18px] font-semibold text-white transition hover:bg-white/10 sm:w-auto lg:min-h-16 lg:text-[19px]"
              >
                See AI packages
              </a>
            )}
          </div>
          <p className="mt-4 font-[family-name:var(--font-display)] text-[17px] font-bold text-white [text-shadow:0_1px_12px_rgb(13_13_30/0.55)] lg:text-[18px]">
            {d.labels?.priceLine ?? `AI video packages from ${usdPrice(aiTiers[0].price)}`}
          </p>
          <p className="mt-2 flex flex-col items-center text-[17px] text-white/85 [text-shadow:0_1px_12px_rgb(13_13_30/0.55)] sm:block lg:text-[18px]">
            <span className="whitespace-nowrap">
              <span aria-hidden className="text-[#fff259]">★</span> <strong className="text-white">{site.rating.value}</strong> {site.rating.label}
            </span>
            <span aria-hidden className="hidden sm:inline"> · </span>
            <span className="whitespace-nowrap">
              {d.labels?.deliveryLine ?? `Fixed price confirmed within ${aiPricing.quoteTurnaround}`}
            </span>
          </p>
        </div>
      </section>

      {/* 2-4. Conversion-focused top sequence (Jump Bar merged into the first section below hero):
           - Price guide (/ai-video-cost/): Direct Answer (with jump bar) -> AI Pricing -> AI Showcase Video
           - Service pages: AI Showcase Video (with dark jump bar) -> Direct Answer -> AI Pricing */}
      {priceFirst ? (
        <>
          {answerSection}
          {pricingSection}
          {samplesSection}
        </>
      ) : (
        <>
          {samplesSection}
          {answerSection}
          {pricingSection}
        </>
      )}

      {/* 5. Studio Credibility Proof Band + Client Reviews (builds trust right after Pricing) */}
      <ProofBand compact eyebrow={d.trust.label} heading={d.trust.heading} headingAs="h2" summary={d.trust.summary} stats={d.trust.stats} />

      <HomeReviews
        heading={
          <>
            {d.reviews.h2.before} <span className="font-serif text-[var(--color-lemon)]">{d.reviews.h2.accent}</span>
          </>
        }
      />

      {/* 6. Lemon CTA band (captures high-intent buyers right after Price + Trust) */}
      <section aria-label="Get a price" className="bg-[var(--color-lemon)] text-ink">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 px-4 py-9 text-center sm:flex-row sm:px-8 sm:text-left lg:py-10">
          <p className="font-[family-name:var(--font-display)] text-[28px] font-black tracking-[-0.025em] lg:text-[36px]">{d.band.text}</p>
          <EstimateButton location="ai-service-band" className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-ink px-8 font-[family-name:var(--font-display)] text-[18px] font-bold text-white transition hover:bg-ink-2 sm:w-auto">
            {d.band.cta} <span aria-hidden className="ml-2">→</span>
          </EstimateButton>
        </div>
      </section>

      {/* 7. Compare (handles buyers comparing DIY / slow shoots vs studio) */}
      <CompareChanges c={d.compare} />

      {/* 7b. Format decision guide (Pure AI vs Hybrid AI + 2D vs Custom 2D + honest fit checklist) */}
      <AiVsTwoDSection />

      {/* 7c. Common concerns objection table + Enterprise governance strip */}
      <AiConcernsSection />

      {/* 8. Process (shows how simple and low-risk kickoff is) */}
      <ProcessSteps
        steps={d.process.steps}
        heading={
          <>
            <H2 h={d.process.h2} />
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted">{d.process.sub}</p>
          </>
        }
        cta={
          <EstimateButton location="ai-service-process" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-lemon)] px-7 font-semibold text-ink">
            Get a fixed quote <span aria-hidden className="ml-1.5">→</span>
          </EstimateButton>
        }
      />

      {/* 10. FAQ (word-for-word parity with FAQPage JSON-LD: page-specific top + 4 universal AI buyer FAQs) */}
      <FaqSection
        eyebrow={d.faq.eyebrow}
        heading={
          <div id="faq">
            <H2 h={d.faq.h2} className="mt-3 !text-[40px] xl:!text-[56px]" />
          </div>
        }
        introHtml={[d.faq.introHtml]}
        top={topFaqs}
        rest={rest}
        card={faqCard}
      />

      {/* 10b. E-E-A-T credibility footer ("Who's behind this page") */}
      <AiOwnerBand />

      {/* 11. Quote Form (AI needs + AI guarantees, zero 2D wording) */}
      <section id="book" className="stage stage-glow stage-in [--gx:50%] [--gy:100%]">
        <span id="contact" className="sr-only" />
        <div className={`${WRAP} py-14 lg:py-16`}>
          <p className="text-center font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]">{d.book.eyebrow}</p>
          <h2 className="mt-2 text-center text-[clamp(38px,4.4vw,64px)] tracking-[-0.04em]">
            {d.book.h2.before} <span className="font-serif font-normal text-[var(--color-lemon)]">{d.book.h2.accent}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-center text-[17px] text-on-stage-muted">{d.book.sub}</p>
          <ul aria-label="At a glance" className="mx-auto mt-8 grid max-w-[880px] grid-cols-2 gap-px overflow-hidden rounded-[18px] bg-white/10 text-center sm:grid-cols-4">
            {d.book.stats.map((x) => (
              <li key={x} className="bg-stage px-3 py-4 font-[family-name:var(--font-display)] text-[16px] font-bold text-white">
                {/Google/.test(x) && <span aria-hidden className="mr-1 text-[var(--color-lemon)]">★</span>}
                {x}
              </li>
            ))}
          </ul>
          <QuotePanel
            calendly={site.calendly}
            proof
            preselect={d.preselect}
            needs={["AI Social Spot", "AI Commercial", "AI Brand Film", "Hybrid AI + 2D", "AI Monthly Plan", "Not sure"]}
            submitLabel="Get my fixed price"
            title="Get your AI video quote"
            heard={false}
            marks="ink"
            guarantees={[
              "Fixed price within 1 business day",
              "SRT/VTT captions included",
              "Final files and project files",
              "Human direction and editing",
            ]}
          />
        </div>
      </section>
      <StickyCta href="#book" hideOn={["hero-ctas", "book"]} />
      <QuoteRedirect />
    </div>
  );
}
