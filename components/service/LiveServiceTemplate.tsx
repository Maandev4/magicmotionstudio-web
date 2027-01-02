import { VideoBox } from "@/components/post/VideoBox";
import { SwipeTable } from "@/components/pricing/SwipeTable";
import { revisionsLine } from "@/lib/pricing";
import { aiLaunch } from "@/lib/aiLaunch";
import { planWording } from "@/lib/planWording";
import Link from "next/link";
import { Fragment } from "react";
import type { Doc } from "@/lib/content";
import { blockPieces, covers, parseBlock, parseHero, parseProcess, parseStepCarousel, parseTestimonials, parseVideos } from "@/lib/liveSections";
import { VideosSection } from "@/components/service/sections/VideosSection";
import { liveFaq, localiseMoney, pricesIn, servicePricing, type LiveServiceData, type ServiceData } from "@/lib/service";
import site from "@/content/site.json";
import pricingData from "@/content/pricing.json";
import { QuoteRedirect } from "@/components/service/QuoteRedirect";
import { EstimateButton, EstimateQuiz } from "@/components/EstimateQuiz";
import { quizPricingFor } from "@/lib/service";
import { QuotePanel } from "@/components/QuotePanel";
import { StickyCta } from "@/components/StickyCta";
import { ProofBand } from "@/components/home/ProofBand";
import { ProcessSteps } from "@/components/service/ProcessSteps";
import { CompareSection } from "@/components/service/sections/CompareSection";
import { LiveHero } from "@/components/service/sections/LiveHero";
import { CompareChanges, type Changes } from "@/components/service/sections/CompareChanges";
import explainerData from "@/content/services/explainer-video-production.json";
import { ClosingSection } from "@/components/service/sections/ClosingSection";
import { RelatedServices } from "@/components/service/sections/RelatedSection";
import { HomeReviews } from "@/components/reviews/HomeReviews";
import confirmed from "@/content/reviews-confirmed.json";
import { getDoc } from "@/lib/content";
import { PricingSection, toPanelPlans } from "@/components/service/sections/PricingSection";
import { FaqSection } from "@/components/service/sections/FaqSection";
import { PortfolioSection } from "@/components/service/sections/PortfolioSection";
import { H2_LIVE as H2, SECTION_LG, INK_EYEBROW, WRAP } from "@/components/service/sections/ui";
import { VideoLightboxButton } from "@/components/service/VideoLightboxButton";
import { CostSection, DimensionSection, PerformSection, StackSection } from "@/components/service/sections/ThreeD";
import { ProcessHead } from "@/components/service/sections/ProcessHead";
import { CorpCards, ExplainedSection, IntroHead, More } from "@/components/service/sections/Corporate";
import { type WorkRow } from "@/components/home/WorkRows";
import { homeWorkRows, workRowsFor } from "@/lib/homeWork";
import { StackCard } from "@/components/service/StackCard";
import { RelatedArticles } from "@/components/service/sections/RelatedArticles";
import { AreaBand, cleanHeroHtml, parseArea } from "@/components/service/sections/AreaBand";
import { Collapse, ContentSection as LiveBlock, Extras, Raw, SectionHead, textOf } from "@/components/service/sections/ContentSection";
import { allWork, filmOf } from "@/lib/work";
import { casesForService } from "@/lib/linkClusters";
import { isBlocked } from "@/lib/render";
import { relatedDocs } from "@/lib/related";

/**
 * Service template, live-content variant (rollout pilot 2026-11-18).
 * Layout and section order come from the template; every word, link and image comes from the live page (content/pages/*.json).
 * Blocks marked `data-block="added"` are the approved shared blocks (trust band, pricing card); everything else is
 * `data-block="live"`. A live section that the parsers cannot reproduce word for word renders raw instead (never dropped).
 */

/** Page-specific blocks and hero copy (the pricing page, owner 2026-12-12): blocks replace or add keys named in `order`. */
export type LiveExtras = { blocks?: Record<string, React.ReactNode>; heroLeadHtml?: string; priceLine?: string };

export function LiveServiceTemplate({ doc, data, shared, extras }: { doc: Doc; data: LiveServiceData; shared: ServiceData; extras?: LiveExtras }) {
  const S = doc.sections.map((s) => s.html);
  // Clean hero (owner 2026-12-03): the hero stat row and the "What you get" card come out (they repeat the trust band).
  if (data.cleanHero) S[data.sections.hero] = cleanHeroHtml(S[data.sections.hero]);
  // Custom-quote formats (pricing.json customQuote: anime, 3D): no price card, no price quiz; buttons open the quote form.
  const custom = (pricingData.customQuote as string[]).includes(data.pricingCategory);
  const { plans } = custom ? { plans: [] } : servicePricing(data.pricingCategory, data.currency);
  const parsedHero = parseHero(S[data.sections.hero]);
  const hero = extras?.heroLeadHtml ? { ...parsedHero, leadHtml: extras.heroLeadHtml } : parsedHero;
  const heroOk = covers(parsedHero.source, [parsedHero.eyebrow, parsedHero.leadHtml, ...parsedHero.ctas.map((c) => c.text), ...parsedHero.bullets, ...parsedHero.items, parsedHero.itemsTitle ?? "", parsedHero.itemsSub ?? "", ...parsedHero.links.map((l) => l.text), parsedHero.statsTitle ?? "", ...parsedHero.stats.flatMap((s) => [s.value, s.label]), ...parsedHero.buttons, ...parsedHero.chips, ...(parsedHero.card ? [parsedHero.card.title, ...parsedHero.card.textHtml] : []), ...parsedHero.extraHtml]);
  // Pages whose live copy has no process section (city pages) set process: -1 and never place "process" in the order.
  const proc = data.sections.process >= 0 ? parseProcess(S[data.sections.process]) : null;
  // Anime is quote-only (owner rule R7): a step's duration chip ("1-2 weeks", "Day 3") reads "Timeline based on scope"
  // (owner 2026-12-01, answer 3). Quote-turnaround chips ("24hr quote") and non-timing chips stay.
  const TIMING = /\b(\d+\s*(?:[-–]|to)\s*)?\d*\s*(days?|weeks?|months?)\b/i;
  const scoped = (w: string) => (data.pricingCategory === "anime" && TIMING.test(w) ? "Timeline based on scope" : w);
  const procOk = proc && proc.head && covers(proc.source, [...textOf(proc.head), ...proc.steps.flatMap((s) => [s.week, s.n, s.title, s.bodyHtml, ...s.tags]), ...proc.buttons, ...proc.extraHtml]);
  // One FAQ list (live accordion + schema-only questions, duplicates merged); the FAQPage schema is built from the same list.
  const faq = liveFaq(doc, data);
  const faqItems = faq.items;
  // Shared work rows (added): the explainer page's verified rows for the listed projects.
  const works = allWork();
  // Standard case studies placed first (data.caseRows), each optionally replacing one shared row. Only visible ones count
  // (approved, or the local preview), so production keeps the current rows until the owner approves (lib/work.ts).
  const cases = (data.caseRows ?? []).flatMap((c) => {
    const w = works.find((x) => x.slug === c.work && x.layout === "standard" && x.row);
    return w ? [{ w, replaces: c.replaces }] : [];
  });
  const replaced = new Set(cases.flatMap((c) => (c.replaces ? [c.replaces] : [])));
  const caseRows: WorkRow[] = cases.map(({ w }) => ({
    name: w.client || w.title,
    href: w.path,
    headline: w.row!.headline,
    story: w.row!.story,
    stats: w.row!.stats ?? w.metrics,
    bullets: (w.facts ?? []).slice(0, 2),
    poster: w.video.poster,
    youtube: w.video.youtube || undefined,
    preview: filmOf(w),
    tag: w.industry,
  }));
  const sharedRows: WorkRow[] = data.workRows.filter((slug) => !replaced.has(slug)).flatMap((slug) => {
    const it = shared.work.items.find((x) => x.work === slug);
    if (!it) return [];
    const w = it.local ? null : works.find((x) => x.slug === it.work);
    if (!it.local && !w) return [];
    return [
      {
        name: it.local ? it.local.title : w!.client || w!.title,
        href: w ? w.path : shared.work.more.href,
        cta: w ? undefined : "See more explainers →",
        headline: it.row.headline,
        story: it.row.story,
        stats: it.row.stats ?? w?.metrics ?? [],
        bullets: it.row.bullets ?? (w?.facts ?? []).slice(0, 2),
        poster: data.workPosters?.[slug] ?? (it.local ? `${it.local.video.base}-poster.jpg` : w!.video.poster),
        youtube: w?.video.youtube || undefined,
        preview: it.local ? `${it.local.video.base}.mp4` : w?.video.preview || undefined,
        quote: w?.quote ? { text: w.quote.text, who: w.quote.who } : undefined,
        tag: it.industry ?? w?.industry,
      },
    ];
  });
  const rows: WorkRow[] = [...caseRows, ...sharedRows];
  // Live decorative pattern images (kept for parity: same src + alt), lazy and faint in the closing ink section so they never become the LCP.
  // Blocked files (owner exclusions, content/blocked-media.json) never render; marquee clones appear once.
  const decor = [...new Set(data.sections.decor.flatMap((i) => [...S[i].matchAll(/<img[^>]*>/g)].map((m) => m[0]).filter((t) => !isBlocked(t))))].map((t) => t.replace(/\sloading="[^"]*"/, "").replace("<img", '<img loading="lazy" decoding="async"'));

  const related = data.related ? data.related.flatMap((p) => getDoc(p) ?? []) : relatedDocs(doc, 4).slice(0, 4);
  // Australian line on the pricing page (owner 2026-11-23): published AU amounts and the GST note, straight from pricing.json.
  const au = data.auLine ? pricesIn(data.pricingCategory, "AUD") : null;
  const auBlock = au ? (
    <section key="auLine" data-block="added" className="bg-white">
      <div className="mx-auto max-w-[1200px] px-4 pb-10 sm:px-8">
        <div className="rounded-[24px] border-2 border-line bg-panel p-6 sm:p-8">
          <p className="font-[family-name:var(--font-display)] text-[19px] font-bold text-ink">
            Australian pricing: Launch {au.money(au.starter)} / Growth {au.money(au.pro)}
          </p>
          <p className="mt-2 text-[16px] text-muted">
            {au.note}. See{" "}
            <Link className="underline underline-offset-4 hover:text-ink" href="/explainer-video-production-sydney/">Sydney</Link>,{" "}
            <Link className="underline underline-offset-4 hover:text-ink" href="/explainer-video-production-melbourne/">Melbourne</Link>,{" "}
            <Link className="underline underline-offset-4 hover:text-ink" href="/explainer-video-production-brisbane/">Brisbane</Link>,{" "}
            <Link className="underline underline-offset-4 hover:text-ink" href="/explainer-video-production-perth/">Perth</Link>,{" "}
            <Link className="underline underline-offset-4 hover:text-ink" href="/explainer-video-production-adelaide/">Adelaide</Link> and{" "}
            <Link className="underline underline-offset-4 hover:text-ink" href="/explainer-video-production-canberra/">Canberra</Link>.
          </p>
        </div>
      </div>
    </section>
  ) : null;
  const heroPriceLabel =
    data.pricingCategory === "2d"
      ? "2D animation"
      : data.pricingCategory === "motion"
        ? "Motion graphics"
        : "Explainers";
  const heroSym = data.currency === "AUD" ? "AU$" : "$";
  const heroPriceLine = extras?.priceLine ? extras.priceLine : !custom && plans[0] ? `${heroPriceLabel} from ${heroSym}${plans[0].price.toLocaleString("en-US")}` : undefined;
  const blocks: Record<string, React.ReactNode> = {
    auLine: auBlock,
    hero: <LiveHero key="hero" h1Html={doc.h1Html} hero={data.heroExtras === false ? { ...hero, chips: [], card: undefined } : hero} ok={heroOk} wall={data.wall} heroStyle={data.heroStyle} custom={custom} priceLine={heroPriceLine} />,
    trust: (
      <div key="trust" data-block="added">
        {/* Custom-quote and non-explainer pages (trustLabel ""): no explainer summary; custom quote: no timeline stat. */}
        <ProofBand compact eyebrow={data.trustLabel === undefined ? shared.trust.label : data.trustLabel || undefined} heading={data.trustHeading ?? shared.trust.heading} headingAs="p" summary={custom || data.trustLabel === "" ? undefined : localiseMoney(data.pricingCategory, data.currency)(shared.trust.summary)} stats={data.trustStats ?? (custom || data.noTimelineStat ? shared.trust.stats.filter((x) => !/week/i.test(`${x.value} ${x.label}`)) : shared.trust.stats)} />
      </div>
    ),
    process: !proc ? null : procOk ? (
      <div key="process" data-block="live" data-live="process">
        <ProcessSteps
          heading={data.processCallout ? <ProcessHead h={proc.head!} c={data.processCallout} /> : <><SectionHead h={proc.head!} /><Extras items={proc.extraHtml} className="mt-4" /></>}
          steps={proc.steps.map((s, i) => ({ ...(/^stage \d{1,2}$/i.test(s.n) ? { n: s.n.replace(/\D/g, ""), week: s.n } : { n: s.n, week: scoped(s.week) }), title: s.title, line: "", bodyHtml: s.bodyHtml, tags: s.tags.map(scoped), ...data.processImages[i % data.processImages.length] }))}
          cta={
            <span data-block="added">
              <EstimateButton location="service-process" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-lemon)] px-7 font-[family-name:var(--font-display)] font-bold text-ink">
                Get a price in 24h
              </EstimateButton>
            </span>
          }
        />
      </div>
    ) : (
      <Raw key="process" html={S[data.sections.process]} label="process" />
    ),
    pricing: custom ? null : (
      <Fragment key="pricing">
        <PricingSection
          added
          eyebrow={shared.pricing.eyebrow}
          heading={
            // Real H2 on every live page (owner 2026-12-03). !leading keeps the old <p> line height against the unlayered `main h2`
            // rule; the pricing page (pricingHeadingTag, h2 since 2026-12-01) keeps its approved look.
            <h2 className={`${H2} mt-5 font-[family-name:var(--font-display)] text-[clamp(32px,3.4vw,47px)] font-black leading-[1.05] tracking-[-0.04em] [&_span]:text-pink-ink ${data.pricingHeadingTag === "h2" ? "" : "!leading-[1.05]"}`}>
              {(data.pricingHeading ?? shared.pricing.h2).before} <span>{(data.pricingHeading ?? shared.pricing.h2).accent}</span>
            </h2>
          }
          short={shared.pricing.short}
          shortLink={data.pricingShortLink}
          moreHref={data.pricingMoreHref ?? shared.pricing.more.href}
          plans={data.currency ? toPanelPlans(plans, undefined, data.currency) : undefined}
          cards={data.currency ? undefined : { category: data.pricingCategory }}
          note={pricesIn(data.pricingCategory, data.currency)?.note}
          title={data.pricingTitle}
          glass={data.pricingGlass}
        />
        {data.pricingAfterLink && (
          <div data-block="added" className="bg-white">
            <p className={`${WRAP} pb-10 text-[17px] leading-relaxed text-ink-2 lg:pb-14`}>
              {data.pricingAfterLink.before}
              <Link className="underline underline-offset-4 hover:text-ink" href={data.pricingAfterLink.href}>
                {data.pricingAfterLink.label}
              </Link>
              {data.pricingAfterLink.after}
            </p>
          </div>
        )}
      </Fragment>
    ),
    faq:
      faq.head && faqItems.length ? (
        <div key="faq" data-block="live" data-live="faq">
          <FaqSection
            eyebrow={faq.head.eyebrow}
            heading={<h2 id="faq" className={`${H2} mt-3 !text-[40px] xl:!text-[56px] [&_span]:text-pink`} dangerouslySetInnerHTML={{ __html: faq.head.h2Html }} />}
            introHtml={faq.head.introHtml}
            top={faqItems.slice(0, data.faqVisible ?? 5)}
            rest={faqItems.slice(data.faqVisible ?? 5)}
            card={(cls) => (
              <div className={`rounded-[20px] bg-ink p-7 text-white ${cls}`}>
                {faq.head!.links.map((l) => (
                  <a key={l.href} href={l.href} className="font-[family-name:var(--font-display)] text-[20px] font-bold underline underline-offset-4 hover:text-[var(--color-lemon)]">
                    {l.text}
                  </a>
                ))}
                <a href={`mailto:${site.email}`} data-block="added" className="mt-2 block w-fit text-[17px] text-white/85 underline underline-offset-4 hover:text-white">
                  {site.email}
                </a>
              </div>
            )}
          />
        </div>
      ) : data.sections.faq >= 0 ? (
        <Raw key="faq" html={S[data.sections.faq]} label="faq" />
      ) : null,
  };

  // The explainer page's "What changes when you work with us", same copy, on any page that places `changes` (owner 2026-12-01).
  if (data.order.includes("changes"))
    blocks.changes = (
      <div key="changes" data-block="added">
        {/* Tokens ({{standard}} …) filled from this page's own pricing, as the explainer page fills them (owner 2026-12-01). */}
        <CompareChanges c={{ ...(JSON.parse((data.currency ? (t: string) => t : planWording)(servicePricing(data.pricingCategory, data.currency).fill(JSON.stringify(data.changes ?? explainerData.compare)))) as Changes), ...(data.compareHeading ? { h2: data.compareHeading } : {}) }} />
      </div>
    );
  // Light link box to the pricing page and the 2D studio (owner 2026-12-16), on pages that place `videoBox`.
  if (data.order.includes("videoBox"))
    blocks.videoBox = (
      <aside key="videoBox" data-block="added" aria-label="Animated video for your business" className="bg-white">
        <div className="mx-auto flex max-w-[1200px] justify-center px-4 py-8 sm:px-8"><VideoBox price={!custom} /></div>
      </aside>
    );
  // Structured GEO direct-answer block + responsive table (Wave 1, 2026-12-24), opt-in via data.geoBlock + "geo" in order.
  if (data.order.includes("geo") && data.geoBlock) {
    const g = data.geoBlock;
    const noteHtml = aiLaunch && g.aiLaunchNoteHtml ? [g.noteHtml, g.aiLaunchNoteHtml].filter(Boolean).join(" ") : g.noteHtml;
    blocks.geo = (
      <section key="geo" id={g.id} aria-labelledby={`${g.id}-h`} data-block="added" className={`scroll-mt-24 ${g.tone === "panel" ? "bg-panel" : "bg-white"}`}>
        <div className={`${WRAP} py-14 lg:py-20`}>
          {g.eyebrow && <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink">{g.eyebrow}</p>}
          <h2 id={`${g.id}-h`} className={`max-w-[26ch] ${g.eyebrow ? "mt-3" : ""}`}>{g.h2}</h2>
          {g.answerHtml && (
            <p
              className="prose-live mt-5 max-w-[74ch] text-[18px] leading-relaxed text-ink-2 [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-ink"
              dangerouslySetInnerHTML={{ __html: g.answerHtml }}
            />
          )}
          {g.table && (
            <div className="mt-8">
              <SwipeTable className="bg-white">
                <table className="w-full min-w-[540px] border-collapse text-left">
                  <caption className="sr-only">{g.table.caption}</caption>
                  <thead className="bg-ink text-white">
                    <tr>
                      {g.table.head.map((h) => (
                        <th key={h} scope="col" className="px-5 py-3.5 font-[family-name:var(--font-display)] text-[15px] font-bold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {g.table.rows.map((row, ri) => (
                      <tr key={ri} className={`border-t border-line ${ri % 2 === 1 ? "bg-panel/60" : "bg-white"}`}>
                        {row.map((cell, ci) =>
                          ci === 0 ? (
                            <th key={ci} scope="row" className="px-5 py-3.5 align-top font-[family-name:var(--font-display)] text-[16px] font-bold text-ink">
                              {cell}
                            </th>
                          ) : (
                            <td
                              key={ci}
                              className="px-5 py-3.5 align-top text-[16px] text-ink-2 [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-pink-ink"
                              dangerouslySetInnerHTML={{ __html: cell }}
                            />
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </SwipeTable>
            </div>
          )}
          {g.subBlock && (
            <div className="mt-10 max-w-[74ch] rounded-[20px] border border-line bg-white p-6 lg:p-7">
              <h3 className="font-[family-name:var(--font-display)] !text-[22px] font-bold leading-snug text-ink">{g.subBlock.h3}</h3>
              <p
                className="prose-live mt-3 text-[17px] leading-relaxed text-ink-2 [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4"
                dangerouslySetInnerHTML={{ __html: g.subBlock.bodyHtml }}
              />
            </div>
          )}
          {noteHtml && (
            <p
              className="prose-live mt-6 max-w-[74ch] text-[16px] leading-relaxed text-ink-2 [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-pink-ink"
              dangerouslySetInnerHTML={{ __html: noteHtml }}
            />
          )}
        </div>
      </section>
    );
  }
  // The lemon CTA band of the reference page (docs/DESIGN-LOCK.md 7b), on pages that place `band` (owner 2026-12-01).
  if (data.order.includes("band") && !custom)
    blocks.band = (
      <section key="band" data-block="added" aria-label="Get a price" className="bg-[var(--color-lemon)] text-ink">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 px-4 py-9 text-center sm:flex-row sm:px-8 sm:text-left lg:py-10">
          <p className="font-[family-name:var(--font-display)] text-[28px] font-black tracking-[-0.025em] lg:text-[36px]">{shared.band.text.replace(servicePricing("explainer").fill("{{standard}}"), servicePricing(data.pricingCategory, data.currency).fill("{{standard}}"))}</p>
          <EstimateButton location="service-band" className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-ink px-8 font-[family-name:var(--font-display)] text-[18px] font-bold text-white transition hover:bg-ink-2 sm:w-auto">
            {shared.band.cta} <span aria-hidden className="ml-2">→</span>
          </EstimateButton>
        </div>
      </section>
    );
  // Pages whose live copy has no review section get the homepage set before the FAQ (owner 2026-11-19).
  const order = data.order.some((k) => k.startsWith("reviews")) ? data.order : data.order.flatMap((k) => (k === "faq" ? ["reviews", k] : [k]));
  if (!Object.keys(data.blocks).some((k) => k.startsWith("reviews")))
    blocks.reviews = (
      <div key="reviews" data-block="added">
        <HomeReviews
          heading={
            data.reviewsHeading ? (
              <>
                {data.reviewsHeading.before} <span className="font-serif text-[var(--color-lemon)]">{data.reviewsHeading.accent}</span>
              </>
            ) : undefined
          }
        />
      </div>
    );
  const lastCompare = [...data.order].reverse().find((k) => data.blocks[k]?.layout === "compare");
  for (const [key, cfg] of Object.entries(data.blocks)) {
    if (key.startsWith("reviews")) {
      // Owner 2026-11-19/20: the homepage review set on every page, alongside the page's own confirmed reviews. The live
      // heading and eyebrow stay; unconfirmed live reviews, the rating line and review stats are held (content/changes.md).
      if (data.reviewsMerge?.includes(key)) continue;
      const live = parseTestimonials(S[cfg.section]);
      const head = live.head;
      // Folded review sections (owner 2026-12-01, 2D page): their confirmed reviews join this one, after the homepage set.
      const merged = key === "reviews" ? (data.reviewsMerge ?? []).flatMap((k) => (data.blocks[k] ? parseTestimonials(S[data.blocks[k].section]).items : [])) : [];
      // The page's own reviews that the owner confirmed real (owner plan 2026-11-20) lead the carousel, verbatim.
      // Confirmed live reviews keep their own headline and project line (owner 2026-11-23); the review stats row follows the carousel.
      const own = [...live.items, ...merged]
        .filter((r, i, all) => all.findIndex((x) => x.name.replace(/[.\s]/g, "").toLowerCase() === r.name.replace(/[.\s]/g, "").toLowerCase()) === i)
        // Live markup prints the same person as "A.B" and "A.B.", so the match ignores dots, spaces and case.
        .filter((r) => confirmed.names.some((n) => n.replace(/[.\s]/g, "").toLowerCase() === r.name.replace(/[.\s]/g, "").toLowerCase()))
        .map((r) => ({
          name: r.name,
          role: r.role ?? "",
          headline: r.headline,
          meta: r.meta,
          text: r.quoteHtml.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, " ").trim(),
        }));
      blocks[key] = (
        <div key={key} data-block="added" data-live={key}>
          <HomeReviews
            labelledBy={`${key}-h`}
            extra={own}
            extraLast={merged.length > 0}
            // A second live review section on the same page (2D page) shows only its own confirmed reviews: the
            // homepage set already ran in the first, and showing it twice read as a repeat (owner, 2026-12-01).
            homeSet={!(own.length > 0 && order.filter((k) => k.startsWith("reviews") && data.blocks[k]).indexOf(key) > 0)}
            eyebrow={head?.eyebrow}
            heading={
              // Batch 2 (owner 2026-12-22): a live review heading that repeats the main page's H2 gets the city version.
              data.reviewsHeading && (!head || /What clients say after we deliver/i.test(head.h2Html.replace(/<[^>]+>/g, ""))) ? (
                <>
                  {data.reviewsHeading.before} <span className="font-serif text-[var(--color-lemon)]">{data.reviewsHeading.accent}</span>
                </>
              ) : head ? (
                <span className="[&_span]:font-serif [&_span]:text-[var(--color-lemon)]" dangerouslySetInnerHTML={{ __html: head.h2Html }} />
              ) : undefined
            }
            after={
              data.reviewStats !== false && live.stats.length ? (
                <dl data-block="live" data-live={`${key}-stats`} className="mt-10 grid grid-cols-2 gap-6 border-t hair pt-8 lg:grid-cols-4">
                  {live.stats.map((x) => (
                    <div key={x.label}>
                      <dt className="font-[family-name:var(--font-display)] text-[clamp(28px,3vw,40px)] font-black leading-none tracking-[-0.03em] text-on-stage">{x.value}</dt>
                      <dd className="mt-2 text-[15px] text-on-stage-muted">{x.label}</dd>
                    </div>
                  ))}
                </dl>
              ) : undefined
            }
          />
        </div>
      );
      continue;
    }
    // Sections the parsers cannot reproduce word for word (tabbed buyer's guides, bespoke panels) render as live markup.
    if (cfg.layout === "raw") {
      blocks[key] = <Raw key={key} html={S[cfg.section]} label={key} />;
      continue;
    }
    if (cfg.layout === "videos") {
      const v = parseVideos(S[cfg.section]);
      const videosOk = v.head && (v.items.length || v.tiles.length) && covers(v.source, [...textOf(v.head), ...v.items.flatMap((i) => [i.category, i.name]), ...v.tiles.map((t) => t.name), ...v.links.map((l) => l.text), ...v.buttons, ...v.extraHtml]);
      // Owner 2026-11-25: on pages that set `videosAsRows`, the live tiles render as the portfolio rows the
      // explainer page and the homepage use. Each row keeps the live name, category and video; a row whose project
      // is named in `videoWork` also carries that case study's summary, metrics and facts, which are confirmed copy.
      if (videosOk && data.videosAsRows) {
        // Owner 2026-11-25: the owner's running order, strongest project first; anything unlisted keeps live order.
        // Matched on words alone: the house style rewrites "Patchy — Meme Coin Anime" to "Patchy, Meme Coin Anime"
        // before this runs (lib/service.ts), so either spelling in the config finds its row.
        const sig = (x: string) => x.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
        // Verified row copy shared across all service & city pages so no portfolio row renders empty or sparse.
        // Matches owner-approved anime-animation-studio.json videoDetails and verified studio facts (no invented claims).
        const DEFAULT_VIDEO_DETAILS: Record<
          string,
          { headline?: string; story: string; stats: { value: string; label: string }[]; bullets: string[]; workSlug?: string }
        > = {
          "bitbrawl animation teaser": {
            workSlug: "bitbrawl",
            story: "A cinematic 2D fight scene and trailer for a game launch.",
            stats: [
              { value: "210K+", label: "views on X across 2 launch videos" },
              { value: "1 min", label: "trailer + 10s and 15s teasers" },
            ],
            bullets: ["Frame-by-frame 2D fight animation", "3 character turnarounds, full arena environment"],
          },
          "patchy meme coin anime": {
            story: "Anime character animation for Patchy, a meme coin: an original cast of characters in a full anime scene.",
            stats: [
              { value: "0:59", label: "anime film" },
              { value: "2D Anime", label: "character animation" },
            ],
            bullets: ["Anime character animation", "Original character cast and backgrounds"],
          },
          "japanese style 2d animation": {
            story: "An anime-style 2D animation sample: character design, backgrounds and effects.",
            stats: [
              { value: "1:13", label: "anime film" },
              { value: "1080p", label: "16:9" },
            ],
            bullets: ["Japanese-style character design", "Backgrounds and effects animation"],
          },
          "studio showreel": {
            story: "Highlights across 2D character animation, explainers, motion graphics and anime produced in-house by Magic Motion Studio.",
            stats: [
              { value: "1,000+", label: "videos delivered" },
              { value: "3–4 wks", label: "typical delivery" },
            ],
            bullets: ["2D, explainer, motion graphics & anime", "Script, design, voiceover & sound in-house"],
          },
          "2d animation reel": {
            story: "Custom 2D character animation, explainers and series work, illustrated and animated from scratch for each brand.",
            stats: [
              { value: "1,000+", label: "videos delivered" },
              { value: "100%", label: "custom illustrated" },
            ],
            bullets: ["Original characters and environments", "Script, storyboard, voiceover & sound"],
          },
        };
        const order = (data.videoOrder ?? []).map(sig);
        const rank = (name: string) => {
          const i = order.indexOf(sig(name));
          return i < 0 ? Number.MAX_SAFE_INTEGER : i;
        };
        const liveRows: WorkRow[] = [...v.items]
          .sort((a, b2) => rank(a.name) - rank(b2.name))
          .map((it) => {
            const nameKey = sig(it.name);
            const fallback = DEFAULT_VIDEO_DETAILS[nameKey];
            const mappedSlug = data.videoWork?.[it.name] ?? fallback?.workSlug;
            const w =
              works.find((x) => x.slug === mappedSlug) ??
              (it.youtube ? works.find((x) => x.video.youtube === it.youtube) : undefined);
            // The live title is often the name and the category again ("Patchy — Meme Coin Anime … Character
            // Animation"). A description that says nothing the headline and the chip do not say is dropped rather
            // than padded out, and no figure is invented for a row with no case study.
            const desc = it.title
              .replace(new RegExp(`^${it.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*[—–-]\\s*`), "")
              .replace(/\s*(?:[—–-]|by)\s*Magic Motion Studio\s*$/i, "")
              .trim();
            // Nothing the headline and the category chip do not already say: four fifths of the description's words
            // are in them, so it adds no information and the row reads better without it.
            const words = (x: string) => sig(x).split(" ").filter(Boolean);
            const known = new Set(words(`${it.name} ${it.category}`));
            const dw = words(desc);
            // Three words or fewer is a label, not a description ("Anime Animation" under a Sweden Rock row).
            const thin = dw.length <= 3 || dw.filter((x) => known.has(x)).length / dw.length >= 0.8;
            // A player with no label under it is the page's reel: its name is the player's own title.
            if (!it.name) {
              const reel = it.title.replace(/^Magic Motion Studio\s*[—–-]\s*/i, "").trim();
              const reelExtra = DEFAULT_VIDEO_DETAILS[sig(reel)];
              return {
                name: reel,
                href: v.links[0]?.href ?? shared.work.more.href,
                cta: v.links[0]?.text ? `${v.links[0].text} →` : undefined,
                headline: reelExtra?.headline ?? reel,
                story: reelExtra?.story ?? "",
                stats: reelExtra?.stats ?? [],
                bullets: reelExtra?.bullets ?? [],
                poster: `https://i.ytimg.com/vi/${it.youtube}/hqdefault.jpg`,
                ...(it.alt ? { posterAlt: it.alt } : {}),
                youtube: it.youtube,
              };
            }
            // Owner-supplied row copy for films with no case study (anime page, 2026-12-02) + shared defaults so
            // every portfolio row has story, 2 stats, and 2 bullets; a matched case study still wins.
            const extra = data.videoDetails?.[it.name] ?? fallback;
            const resolvedStats = w?.metrics?.length
              ? w.metrics
              : extra?.stats?.length === 1 && fallback?.stats?.length === 2
                ? fallback.stats
                : (extra?.stats ?? []);
            const resolvedBullets = (w?.facts ?? []).length ? (w?.facts ?? []).slice(0, 2) : (extra?.bullets ?? []);
            return {
              name: w?.client || w?.title || it.name,
              href: w ? w.path : (v.links[0]?.href ?? shared.work.more.href),
              cta: w ? undefined : `${v.links[0]?.text ?? "View in portfolio"} →`,
              headline: data.videoWork?.[it.name] && w ? w.title : (extra?.headline ?? it.name),
              story: w?.summary ?? extra?.story ?? (thin ? "" : desc),
              stats: resolvedStats,
              bullets: resolvedBullets,
              badge: it.category,
              poster: w?.video.poster ?? `https://i.ytimg.com/vi/${it.youtube}/hqdefault.jpg`,
              youtube: it.youtube,
              tag: w?.industry,
            };
          });
        // Project tiles that link to a case study (2D page) become that project's row: its confirmed summary,
        // metrics and facts, the live still as the poster (with its live alt) and the case study's film.
        const tileRows: WorkRow[] = v.tiles.flatMap((t): WorkRow[] => {
          const w = works.find((x) => x.path === t.href);
          // No case study behind the link: the live name and still only, nothing invented.
          if (!w) return [{ name: t.name, href: t.href, headline: t.name, story: "", stats: [], bullets: [], poster: t.image, posterAlt: t.alt }];
          return [{ name: t.name, href: w.path, headline: w.title, story: w.summary, stats: w.metrics ?? [], bullets: (w.facts ?? []).slice(0, 2), poster: t.image || w.video.poster, posterAlt: t.alt, youtube: w.video.youtube || undefined, preview: w.video.preview || undefined, tag: w.industry }];
        });
        liveRows.push(...tileRows);
        // Owner 2026-12-01 (2D page): the homepage "Work that did a job" rows, same content and order, replace the live tiles.
        if (cfg.homeWork) liveRows.splice(0, liveRows.length, ...homeWorkRows().map((r) => ({ ...r, posterAlt: r.posterAlt ?? `${r.name} animation still: ${r.story}` })));
        blocks[key] = (
          <div key={key} data-block="live" data-live={key}>
            <PortfolioSection heading={<div className="text-center"><SectionHead h={v.head!} dark center /><Extras items={v.extraHtml} dark className="mx-auto mt-4 max-w-[66ch]" /></div>} rows={liveRows} currentPath={doc.path} />
          </div>
        );
        continue;
      }
      blocks[key] = videosOk ? <VideosSection key={key} v={v} label={key} /> : <Raw key={key} html={S[cfg.section]} dark label={key} />;
      continue;
    }
    // Portfolio rows from the page config (3D page, owner 2026-12-02): the live section's heading, then one row per
    // project with its live name, description and category, and the still from public/. No film where none is uploaded.
    // Or rows for named case studies (`work`: slugs, 2D page 2027-01-02), built from each case study's own copy.
    const cfgRows = cfg.rows ?? (cfg.work ? workRowsFor(cfg.work) : undefined);
    if (cfgRows) {
      const hb = parseBlock(S[cfg.section]);
      blocks[key] = (
        <div key={key} data-block="live" data-live={key}>
          <PortfolioSection heading={<div className="text-center">{hb.head && <SectionHead h={hb.head} dark center />}</div>} rows={cfgRows} currentPath={doc.path} />
        </div>
      );
      if (cfg.id) blocks[key] = <div key={key} id={cfg.id} className="scroll-mt-24">{blocks[key]}</div>;
      continue;
    }
    let pb = parseBlock(S[cfg.section]);
    // Live pages that split one card group across sections (2D page: a "Where it works" header, then one use case
    // per section) fold the following sections' cards into this one, so they read as one carousel, not five lone
    // cards (owner, 2026-12-01). Only when every merged section is fully accounted for on its own.
    const merge = (data.mergeCards?.[key] ?? []).map((k) => parseBlock(S[data.blocks[k].section]));
    // The merged keys sit in `skip`, so a merge that cannot account for every word would drop them: fail the build.
    if (merge.length && !merge.every((m) => covers(m.source, blockPieces(m)))) throw new Error(`${doc.path}: mergeCards into ${key} cannot account for every word of the merged sections`);
    // The merged block keeps the first section's markup as its source: shape detectors (guides, chapters) read the
    // source, and the joined markup of several sections can look like one of them. Every merged section was checked
    // word for word above.
    if (merge.length)
      pb = { ...pb, cards: [...pb.cards, ...merge.flatMap((m) => m.cards)], extraHtml: [...pb.extraHtml, ...merge.flatMap((m) => m.extraHtml)], links: [...pb.links, ...merge.flatMap((m) => m.links)] };
    // A second process block, which the auto-layout files as plain content: 12 city pages and the real-estate page
    // carry the five-step carousel here and no content shape matched it, so the section rendered as raw markup
    // (owner's design review, 2026-11-24). Only taken when the content parse would have fallen back anyway.
    if (cfg.layout === "process" || !pb.head || !covers(pb.source, blockPieces(pb))) {
      const pr = parseStepCarousel(S[cfg.section]);
      if (pr) {
        blocks[key] = (
          <div key={key} data-block="live" data-live={key}>
            <ProcessSteps
              heading={<SectionHead h={pr.head} />}
              steps={pr.steps.map((x, i) => ({ ...x, week: scoped(x.week), tags: x.tags.map(scoped), line: "", ...data.processImages[i % data.processImages.length] }))}
              cta={
                <span data-block="added">
                  <EstimateButton location="service-process" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-lemon)] px-7 font-[family-name:var(--font-display)] font-bold text-ink">
                    Get a price in 24h
                  </EstimateButton>
                </span>
              }
            />
          </div>
        );
        continue;
      }
    }
    // Backdrop band (2D page "What is 2D animation", owner 2026-12-02): eyebrow, H2, intro and the guide link as a
    // pill over a faint still that stays put on desktop while the page scrolls. Every live word renders.
    // "Show, not describe" split (3D page, owner 2026-12-02): heading + intro left, the render as a sharp image card
    // right (play overlay when a clip exists), then the two "Choose…" callouts as a 2-up comparison with their
    // sentences as bullets, the last closing paragraph as one line and the others behind "Read more". Live words only.
    // Corporate page sections (owner 2026-12-03, components/service/sections/Corporate.tsx).
    if (cfg.corp && pb.head) {
      const c = cfg.corp;
      const tone = cfg.tone === "panel" ? "panel" : "white";
      blocks[key] =
        c.kind === "explained" ? <ExplainedSection key={key} b={pb} html={S[cfg.section]} label={key} />
        : c.kind === "types" ? (
          <section key={key} data-block="live" data-live={key} className={tone === "panel" ? "bg-panel" : "bg-white"}>
            <div className={`${WRAP} pt-14 lg:pt-20`}><IntroHead h={pb.head} keep={c.keep} /></div>
            <LiveBlock b={pb} tone={tone} label={`${key}-cards`} hideHead carousel flushTop teaser={2} />
          </section>
        )
        : <CorpCards key={key} b={pb} tone={tone} label={key} icons={c.icons} drop={c.drop} cols={c.cols} keep={c.keep} keepFull={c.keepFull} after={pb.extraHtml.length ? <More className="mt-8"><Extras items={pb.extraHtml} className="mt-2" /></More> : undefined} />;
      continue;
    }
    // 3D page sections (owner 3D redesign 2026-12-02, components/service/sections/ThreeD.tsx).
    if (cfg.three && pb.head) {
      const t = cfg.three;
      const merged = t.merge && data.blocks[t.merge] ? parseBlock(S[data.blocks[t.merge].section]) : null;
      blocks[key] =
        t.kind === "dimension" ? <DimensionSection key={key} b={pb} cmp={merged} media={t.media!} label={key} tail={t.tail !== false} />
        : t.kind === "perform" ? <PerformSection key={key} b={pb} media={t.media!} label={key} timeline={t.timeline !== false} />
        : t.kind === "stack" ? <StackSection key={key} b={pb} label={key} />
        : <CostSection key={key} b={pb} label={key} lowers={t.lowers} tone={cfg.tone === "white" ? "white" : "panel"} />;
      if (cfg.id) blocks[key] = <div key={key} id={cfg.id} className="scroll-mt-24">{blocks[key]}</div>;
      continue;
    }
    if (cfg.split && pb.head) {
      const h = pb.head;
      const sp = cfg.split;
      const sentences = (t: string) => t.split(/(?<=\.)\s+(?=[A-Z])/).map((x) => x.trim()).filter(Boolean);
      const [first, second] = h.callouts;
      const extra = pb.extraHtml;
      const img = (
        // eslint-disable-next-line @next/next/no-img-element -- lazy still below the fold
        <img src={sp.image} alt={sp.alt} width={sp.w} height={sp.h} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
      );
      blocks[key] = (
        <section key={key} data-block="live" data-live={key} aria-labelledby={`${key}-h`} className="relative isolate overflow-hidden bg-ink text-white">
          <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 -z-10 size-[560px] rounded-full bg-[var(--color-lemon)] opacity-[0.08] blur-[130px]" />
          <div className={SECTION_LG}>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
              <div>
                {h.eyebrow && <p className={INK_EYEBROW}>{h.eyebrow}</p>}
                <h2 id={`${key}-h`} className="mt-2 max-w-[20ch] text-white [&_span]:font-serif [&_span]:!font-normal [&_span]:text-[var(--color-lemon)]" dangerouslySetInnerHTML={{ __html: h.h2Html }} />
                {h.introHtml.map((x, i) => (
                  <p key={i} className="prose-live mt-5 max-w-[52ch] text-[18px] leading-relaxed text-white/85" dangerouslySetInnerHTML={{ __html: x }} />
                ))}
              </div>
              <div className="overflow-hidden rounded-[24px] border-2 border-[var(--color-lemon)]/40 shadow-[0_0_60px_rgb(255_242_89/0.12)]">
                {sp.video ? (
                  <VideoLightboxButton src={sp.video} title={sp.alt} className="group relative block w-full">
                    {img}
                    <span aria-hidden className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink transition group-hover:scale-105">
                      <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>
                    </span>
                  </VideoLightboxButton>
                ) : (
                  img
                )}
              </div>
            </div>
            {first && second && (
              <div className="mt-12 grid gap-6 md:grid-cols-2">
                {[first, second].map((c, ci) => (
                  <div key={c.label} className={`flex h-full flex-col rounded-[24px] p-6 lg:p-8 ${ci === 0 ? "border-2 border-[var(--color-lemon)] bg-white/[0.04]" : "border-2 border-white/20"}`}>
                    <h3 className={`font-[family-name:var(--font-display)] !text-[22px] !font-black !leading-[1.2] lg:!text-[24px] ${ci === 0 ? "text-white" : "text-white/85"}`}>{c.label}</h3>
                    <ul className="mt-5 flex flex-col gap-3">
                      {sentences(c.text).map((x) => (
                        <li key={x} className={`flex gap-3 text-[17px] leading-snug ${ci === 0 ? "text-white/90" : "text-white/75"}`}>
                          <span aria-hidden className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${ci === 0 ? "bg-[var(--color-lemon)] text-ink" : "border border-white/40 text-white/70"}`}>{ci === 0 ? "✓" : "–"}</span>
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {extra.length > 0 && (
              <div className="mt-10">
                <p className="prose-live max-w-[78ch] text-[17px] leading-relaxed text-white/85 [&_a]:font-semibold [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_a]:underline-offset-4" dangerouslySetInnerHTML={{ __html: extra[extra.length - 1] }} />
                {extra.length > 1 && (
                  <details className="group/rm mt-4">
                    <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-[family-name:var(--font-display)] font-bold text-[var(--color-lemon)] underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                      <span className="group-open/rm:hidden">Read more</span>
                      <span className="hidden group-open/rm:inline">Show less</span>
                    </summary>
                    <div className="mt-3 max-w-[78ch] space-y-4">
                      {extra.slice(0, -1).map((x, i) => (
                        <p key={i} className="prose-live text-[17px] leading-relaxed text-white/80 [&_a]:text-[var(--color-lemon)] [&_a]:underline" dangerouslySetInnerHTML={{ __html: x }} />
                      ))}
                    </div>
                  </details>
                )}
              </div>
            )}
          </div>
        </section>
      );
      if (cfg.id) blocks[key] = <div key={key} id={cfg.id} className="scroll-mt-24">{blocks[key]}</div>;
      continue;
    }
    // City "Serving …" service-area band (owner 2026-12-03): own layout when the live markup has that shape.
    if (cfg.area) {
      const a = parseArea(S[cfg.section]);
      if (a) {
        blocks[key] = <AreaBand key={key} a={a} label={key} />;
        continue;
      }
    }
    if (cfg.backdrop && pb.head && !pb.cards.length) {
      const h = pb.head;
      const linkOnly = (p: string) => /^\s*<a\b[^>]*>[^<]*<\/a>\s*$/.test(p);
      const paras = h.introHtml.filter((p) => !linkOnly(p));
      const links = [...h.introHtml.filter(linkOnly).map((p) => ({ href: p.match(/href="([^"]+)"/)![1], text: p.replace(/<[^>]+>/g, "").trim() })), ...h.links, ...pb.links];
      blocks[key] = (
        <section key={key} data-block="live" data-live={key} aria-labelledby={`${key}-h`} className="relative isolate overflow-hidden bg-ink text-white">
          <div aria-hidden className="absolute inset-0 -z-10 bg-cover bg-[position:70%_center] opacity-70 lg:bg-fixed" style={{ backgroundImage: `url(${cfg.backdrop})` }} />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink from-25% via-ink/80 via-50% to-ink/10" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/70 via-transparent to-ink/40" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-ink/55 lg:hidden" />
          <div aria-hidden className="absolute -left-40 -top-40 -z-10 size-[520px] rounded-full bg-[var(--color-lemon)] opacity-[0.07] blur-[120px]" />
          <div className={`mx-auto max-w-[1200px] px-4 py-20 sm:px-8 lg:py-28 ${cfg.center ? "text-center" : ""}`}>
            {h.eyebrow && <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]">{h.eyebrow}</p>}
            <h2 id={`${key}-h`} className={`mt-2 text-white [&_span]:font-serif [&_span]:!font-normal [&_span]:text-[var(--color-lemon)] ${cfg.center ? "mx-auto max-w-[24ch]" : "max-w-[18ch]"}`} dangerouslySetInnerHTML={{ __html: h.h2Html }} />
            {paras.map((p, i) => (
              <p key={i} className={`prose-live mt-5 text-[19px] leading-relaxed text-white/85 [&_strong]:text-white ${cfg.center ? "mx-auto max-w-[70ch]" : "max-w-[58ch]"}`} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
            {h.callouts.length > 0 && (
              <div className={`mt-10 grid gap-5 md:grid-cols-2 ${cfg.center ? "text-left" : ""}`}>
                {h.callouts.map((c) => (
                  <div key={c.label} className="rounded-[24px] border border-white/15 bg-white/[0.07] p-6 backdrop-blur-xl lg:p-8">
                    <p className="font-[family-name:var(--font-display)] text-[19px] font-bold text-[var(--color-lemon)]">{c.label}</p>
                    <p className="mt-3 text-[17px] leading-relaxed text-white/85">{c.text}</p>
                  </div>
                ))}
              </div>
            )}
            {pb.extraHtml.length > 0 && (
              <div className={`mt-10 space-y-4 ${cfg.center ? "mx-auto max-w-[78ch]" : "max-w-[68ch]"}`}>
                {pb.extraHtml.map((x, i) => (
                  <p key={i} className="prose-live text-[17px] leading-relaxed text-white/80 [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: x }} />
                ))}
              </div>
            )}
            {links.length > 0 && (
              <div className={`mt-9 flex flex-wrap gap-3 ${cfg.center ? "justify-center" : ""}`}>
                {links.map((l) => (
                  <a key={l.href} href={l.href} className="inline-flex min-h-12 items-center rounded-full border-2 border-white/60 px-7 font-[family-name:var(--font-display)] text-[17px] font-bold text-white transition hover:border-white">
                    {l.text} <span aria-hidden className="ml-2">→</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>
      );
      continue;
    }
    blocks[key] =
      cfg.layout === "compare" && pb.head && covers(pb.source, blockPieces(pb)) ? (
        <CompareSection key={key} b={pb} accent={cfg.accent} label={key} button={key === lastCompare} noTop={cfg.collapse} tone={cfg.tone} intro={cfg.intro} rows={cfg.compareRows} reasonIcons={cfg.reasonIcons} wideCard={cfg.wideCard} />
      ) : (
        <LiveBlock key={key} b={pb} tone={cfg.tone} label={key} cardsCols={cfg.cols} stepsGrid={cfg.stepsGrid} mobileInitial={cfg.mobileInitial} carousel={cfg.carousel} flushTop={cfg.flushTop} packageTiming={data.packageTiming} compact={cfg.compact} noTop={cfg.collapse} teaser={cfg.teaser} glass={cfg.glass} intro={cfg.intro} calloutSide={cfg.calloutSide} featuresRow={cfg.featuresRow} />
      );
    // Long sections as accordion rows (owner 2026-12-01): `collapse` in the block config.
    if (cfg.collapse) blocks[key] = <Collapse key={key} h={pb.head} label={key}>{blocks[key]}</Collapse>;
    // Live rows wider than a phone (the neighbourhood marquees on city pages) scroll inside the block, never the page.
    if (cfg.scrollX) blocks[key] = <div key={key} className="overflow-x-auto">{blocks[key]}</div>;
    // Live in-page anchors (hero "See the 3D Work" → #our-3d-work): only pages that set one get the wrapper.
    if (cfg.id) blocks[key] = <div key={key} id={cfg.id} className="scroll-mt-24">{blocks[key]}</div>;
  }
  // Stacked cards (owner 2026-12-02): consecutive blocks with `stack` slide over each other as rounded panels. One
  // wrapper holds the run, so the sticky cards release when it ends; neighbours with the same colour share a card.
  // Blue (#59B2FD, owner 2026-12-02): pink accents fail contrast on it, so its eyebrow and script accent turn ink.
  const STACK_BG = { ink: "bg-ink", blue: "bg-[#59b2fd] [&_[data-head-eyebrow]]:!text-ink [&_h2_span]:!text-ink", panel: "bg-panel" } as const;
  // Runs of neighbouring stacked blocks (in page order) each get their own wrapper.
  const runs: string[][] = [];
  data.order.forEach((k, i) => {
    if (!data.blocks[k]?.stack || !blocks[k]) return;
    const prev = data.order[i - 1];
    if (runs.length && runs[runs.length - 1].at(-1) === prev) runs[runs.length - 1].push(k);
    else runs.push([k]);
  });
  for (const run of runs) {
    const groups: { bg: (typeof STACK_BG)[keyof typeof STACK_BG]; keys: string[] }[] = [];
    for (const k of run) {
      const bg = STACK_BG[data.blocks[k].stack!];
      if (groups.length && groups[groups.length - 1].bg === bg) groups[groups.length - 1].keys.push(k);
      else groups.push({ bg, keys: [k] });
    }
    const head = run[0];
    blocks[head] = (
      <div key={head} className="relative">
        {groups.map((g, i) => (
          <StackCard key={g.keys[0]} bg={g.bg} first={i === 0}>
            {g.keys.map((k) => blocks[k])}
          </StackCard>
        ))}
      </div>
    );
    for (const k of run.slice(1)) blocks[k] = null;
  }
  // Work: live heading, then the shared work rows (added), then the live project cards and portfolio link.
  const wb = data.blocks.work && parseBlock(S[data.blocks.work.section]);
  if (rows.length) {
    const sharedHead = (
      <div data-block="added">
        <p className={`font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]`}>{shared.work.eyebrow}</p>
        <h2 className="mt-2 text-white">
          {(data.workHeading ?? shared.work.h2).before} <span className="font-serif !font-normal text-[var(--color-lemon)]">{(data.workHeading ?? shared.work.h2).accent}</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[60ch] text-lg text-white/70">{shared.work.intro}</p>
      </div>
    );
    blocks.work = (
      <div key="work" data-block="added">
        <PortfolioSection
          rows={rows}
          filters={data.workTabs ? shared.work.filters : undefined}
          industryLinks={
            data.workTabs
              ? {
                  label: shared.work.industryLinks.label,
                  links: [
                    { label: "Explainer video production", href: "/explainer-video-production/" },
                    ...shared.work.industryLinks.links,
                    ...(aiLaunch && data.aiLaunchLink ? [data.aiLaunchLink] : []),
                  ],
                }
              : undefined
          }
          currentPath={doc.path}
          heading={wb?.head ? <div data-block="live" data-live="work-head"><SectionHead h={wb.head} dark center /></div> : sharedHead}
          after={data.workCards !== false && wb && (wb.cards.length || wb.links.length) ? <LiveBlock b={wb} tone="ink" label="work" hideHead scroller /> : undefined}
        />
      </div>
    );
  }
  // Case studies for this service (2026-12-11, internal-linking): published work whose own `services` list names this page,
  // minus any already shown in the rows. Unapproved or held work never appears (allWork). City pages match nothing.
  // Case studies already shown as config rows (`work`, 2D page) are left out too.
  const workShown = Object.values(data.blocks).flatMap((b) => (b.work ? workRowsFor(b.work).map((r) => r.href) : []));
  const caseLinks = casesForService(doc.path, [...rows.map((r) => r.href), ...workShown]).slice(0, 4);
  if (caseLinks.length)
    blocks.caseLinks = (
      <section key="caseLinks" data-block="added" aria-labelledby="case-links" className="border-t border-line bg-white">
        <div className={`${WRAP} py-14 lg:py-16`}>
          <h2 id="case-links" className="!text-[clamp(26px,2.6vw,34px)] tracking-[-0.03em] text-ink">
            Case studies for this <span className="font-serif !font-normal text-pink">service</span>
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {caseLinks.map((w) => (
              <li key={w.path}>
                <Link href={w.path} className="group flex h-full flex-col rounded-[20px] border-2 border-line bg-panel p-5 transition hover:border-ink">
                  <span className="font-[family-name:var(--font-display)] text-[18px] font-bold leading-snug text-ink">{w.client || w.title}</span>
                  <span className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-muted">{w.summary}</span>
                  <span className="mt-auto pt-3 font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink">
                    Read the case study <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  // Closing: the live CTA section merged with the form into one ending (owner 2026-11-18). Falls back to the
  // generic block + separate form if the live section cannot be reproduced word for word.
  const closingKey = data.closing;
  const cb = closingKey ? parseBlock(S[data.blocks[closingKey].section]) : null;
  const closingOk = !!cb?.head && ((data.closingExtras === false && data.closingIntro === false) || covers(cb.source, blockPieces(cb)));
  const form = (
    <QuotePanel
      calendly={site.calendly}
      proof
      preselect={data.preselect}
      needs={["Explainer", "Anime", "2D animation", "Not sure"]}
      submitLabel="Get my price"
      marks="ink"
      heard={false}
      // Same rule as the trust band stat (owner 2026-11-23): pages that sell custom-quote formats do not promise a timeline.
      guarantees={["Full rights to your video", data.currency ? "3 revision rounds" : revisionsLine, ...(custom || data.noTimelineStat || data.formTimeline === false ? [] : ["3–4 weeks, brief to final"]), "One team, no handoffs"]}
    />
  );
  const closing =
    cb && closingOk ? (
      <ClosingSection key="closing" b={cb} form={form} decor={decor} extras={data.closingExtras !== false} intro={data.closingIntro !== false} />
    ) : (
      <div key="closing" className="relative isolate">
        {closingKey && blocks[closingKey]}
        <section id="book" className="mx-auto max-w-[1200px] px-4 py-16 sm:px-8">{form}</section>
      </div>
    );

  if (extras?.blocks) Object.assign(blocks, extras.blocks);
  return (
    <div className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      {(blocks.caseLinks ? (order.includes("faq") ? order.flatMap((k) => (k === "faq" ? ["caseLinks", k] : [k])) : [...order, "caseLinks"]) : order).filter((k) => k !== closingKey).map((k) => blocks[k])}
      {data.relatedHeading ? <RelatedArticles docs={related.slice(0, 3)} /> : <RelatedServices docs={related} quoteOnly={custom} />}
      {closing}
      {custom ? <QuoteRedirect /> : <EstimateQuiz pricing={quizPricingFor(data.pricingCategory, data.currency)} />}
      <StickyCta href="#book" hideOn={["book"]} quiz={!custom} />
    </div>
  );
}
