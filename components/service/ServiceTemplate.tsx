import Link from "next/link";
import * as cheerio from "cheerio";
import type { Doc } from "@/lib/content";
import { getDoc } from "@/lib/content";
import { getHome } from "@/lib/home";
import { allWork } from "@/lib/work";
import { jsonLd, pageSchema } from "@/lib/schema";
import { quizPricingFor, servicePricing, type ServiceData } from "@/lib/service";
import site from "@/content/site.json";
import { RevealHeading } from "@/components/RevealHeading";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { QuotePanel } from "@/components/QuotePanel";
import { StickyCta } from "@/components/StickyCta";
import { EstimateButton, EstimateQuiz } from "@/components/EstimateQuiz";
import { VideoLightboxButton } from "@/components/service/VideoLightboxButton";
import { Scroller } from "@/components/service/Scroller";
import { PricingPanel } from "@/components/service/PricingPanel";
import pricingData from "@/content/pricing.json";
import { WorkWall } from "@/components/service/WorkWall";
import { ProcessSteps } from "@/components/service/ProcessSteps";
import { FaqList } from "@/components/service/FaqList";
import { ReviewCarousel } from "@/components/home/ReviewCarousel";
import { ProofBand } from "@/components/home/ProofBand";
import { WorkRows, type WorkRow } from "@/components/home/WorkRows";
import { BlogCard } from "@/components/home/BlogCard";
import { POSTS } from "@/components/home/BlogFeature";

const WRAP = "mx-auto max-w-[1200px] px-4 sm:px-8";
const SECTION = `${WRAP} py-14 lg:py-16`;
const EYEBROW = "font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink";
const CHIP = ["bg-[var(--color-lemon)]", "bg-pink", "bg-[#78d8d8]"];
const plain = (html: string) => cheerio.load(html, null, false).root().text().replace(/\s+/g, " ").trim();

function H2({ h, className = "" }: { h: { before: string; accent: string }; className?: string }) {
  return <RevealHeading a={h.before} b={h.accent} className={className} />;
}

/** Service + Offer + FAQPage + BreadcrumbList from the facts shown on the page; other live nodes kept. */
function schema(doc: Doc, d: ServiceData) {
  const { plans } = servicePricing(d.pricingCategory);
  const url = doc.seo.canonical;
  const live = (pageSchema(doc, ["FAQPage", "Question", "Answer", "BreadcrumbList", "ListItem"])?.["@graph"] ?? []) as Record<string, unknown>[];
  const kept = live.filter((n) => ![n["@type"]].flat().includes("Service"));
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...kept,
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Animated Explainer Video Production",
        serviceType: "Explainer video production",
        url,
        description: d.inShort,
        provider: { "@id": "https://magicmotionstudio.com/#organization" },
        areaServed: [
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "Australia" },
        ],
        offers: plans.map((p) => ({ "@type": "Offer", name: `${p.name} plan`, description: `${p.headline}. ${p.who}`, price: p.price, priceCurrency: "USD", url })),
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
        mainEntity: d.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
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
  const home = getHome();
  const { plans, usd } = servicePricing(d.pricingCategory);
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
        preview: it.local ? `${it.local.video.base}.mp4` : w?.video.preview || undefined,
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
  const teaser = (path: string) => POSTS.find((p) => p.path === path);

  return (
    <div className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema(doc, d))} />

      {/* 1. Hero: quote-first. LCP is the H1 text; the wall shows posters first and loops only after load. */}
      <section className="relative isolate -mt-[84px] flex min-h-[min(100svh,900px)] items-center overflow-hidden bg-ink pb-10 pt-[100px] text-white lg:h-[100svh] lg:max-h-[900px] lg:pb-6">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_60%_at_78%_45%,rgb(255_242_89/0.07)_0%,rgb(0_0_0/0)_70%)]" />
        <div className={`${WRAP} grid w-full items-center gap-8 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-10`}>
          <div className="min-w-0">
            <h1 className="!text-[clamp(40px,4.3vw,62px)] !leading-[1.04] text-white">
              {d.hero.h1.before} <span className="font-serif !font-normal text-[var(--color-lemon)]">{d.hero.h1.accent}</span>
            </h1>
            <p className="mt-5 max-w-[46ch] text-[19px] leading-relaxed text-white/75 lg:text-[20px]">{d.hero.sub}</p>
            <div id="hero-ctas" className="mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center">
              <EstimateButton location="service-hero" className="inline-flex min-h-14 w-full items-center justify-center whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-6 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 min-[480px]:w-auto lg:px-5 lg:text-[16px] xl:px-7 xl:text-[17px]">
                Get my estimate <span aria-hidden className="ml-2">→</span>
              </EstimateButton>
              <VideoLightboxButton src={d.featured.video.base + ".mp4"} title={d.featured.video.name} className="inline-flex min-h-14 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-white/60 px-6 text-[17px] font-semibold text-white transition hover:border-white min-[480px]:w-auto lg:px-5 lg:text-[16px] xl:px-7 xl:text-[17px]">
                <span aria-hidden className="text-[var(--color-lemon)]">▶</span> Watch an example
              </VideoLightboxButton>
            </div>
            <p className="mt-3 text-[13px] text-white/60">{d.hero.microcopy}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <p className="flex items-center gap-2 text-[15px]">
                <span aria-hidden className="tracking-[2px] text-[var(--color-lemon)]">★★★★★</span>
                <strong className="font-semibold text-white">5.0 on Google</strong>
              </p>
            </div>
          </div>
          <WorkWall tiles={d.hero.wall} />
        </div>
      </section>

      {/* 2. Trust band (homepage component, page-specific label + summary) */}
      <ProofBand eyebrow={d.trust.label} heading={d.trust.heading} headingAs="h2" summary={d.trust.summary} stats={d.trust.stats} />

      {/* Typical studio vs Magic Motion Studio */}
      <section aria-labelledby="compare" className="bg-white">
        <div className={SECTION}>
          <div className="text-center">
            <p className={EYEBROW}>{d.compare.eyebrow}</p>
            <div id="compare">
              <H2 h={d.compare.h2} className="mt-2" />
            </div>
          </div>
          <div className="mx-auto mt-12 grid max-w-[1000px] gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-line">
            <div className="md:pr-12">
              <p className="inline-flex items-center gap-2 rounded-full bg-panel px-4 py-2 font-[family-name:var(--font-display)] text-[15px] font-bold">
                {d.compare.before.title} <span aria-hidden className="text-[#b0124f]">✕</span>
              </p>
              <h3 className="mt-6 !text-[clamp(24px,2.4vw,32px)] !font-bold !leading-tight text-muted">{d.compare.before.subhead}</h3>
              <ul className="mt-6 flex flex-col gap-4">
                {d.compare.before.items.map((x) => (
                  <li key={x} className="flex gap-3 text-[17px] text-muted">
                    <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-line-3 text-[12px] text-faint">✕</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:pl-12">
              <p className="inline-flex items-center gap-2 rounded-full bg-[var(--color-lemon)] px-4 py-2 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink">
                {d.compare.after.title} <span aria-hidden>✓</span>
              </p>
              <h3 className="mt-6 !text-[clamp(24px,2.4vw,32px)] !font-black !leading-tight text-ink">{d.compare.after.subhead}</h3>
              <ul className="mt-6 flex flex-col gap-4">
                {d.compare.after.items.map((x) => (
                  <li key={x} className="flex gap-3 text-[17px] font-semibold text-ink">
                    <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-[12px] text-[var(--color-lemon)]">✓</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Work: the homepage "Work that did a job" rows, with industry tabs */}
      <WorkRows
        location="service_work"
        initial={3}
        filters={workFilters}
        rows={workRows}
        heading={
          <>
            <p className={INK_EYEBROW}>{d.work.eyebrow}</p>
            <div className={ON_INK_H2}>
              <H2 h={d.work.h2} className="mt-2" />
            </div>
            <p className="mx-auto mt-4 max-w-[60ch] text-lg text-white/70">{d.work.intro}</p>
          </>
        }
        afterTabs={
          <p className="mt-4 text-[14px] text-white/70">
            {d.work.industryLinks.label}{" "}
            {d.work.industryLinks.links.map((l, i) => (
              <span key={l.href}>
                {i > 0 && <span aria-hidden> · </span>}
                <Link href={l.href} className="underline-offset-4 transition-colors hover:text-[var(--color-lemon)] hover:underline">
                  {l.label}
                </Link>
              </span>
            ))}
          </p>
        }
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

      {/* 5. Pricing: short copy + two link cards on the left, one switchable plan card on the right */}
      <section aria-labelledby="pricing" className="bg-white">
        <div className={`${WRAP} py-10 lg:py-14`}>
          <div className="grid items-start gap-10 rounded-[32px] bg-panel p-6 sm:p-10 lg:grid-cols-2 lg:gap-12 lg:p-14">
            <div className="flex h-full flex-col">
              <p className="self-start rounded-full border-2 border-line-3 bg-white px-4 py-1.5 font-[family-name:var(--font-display)] text-[15px] font-bold">{d.pricing.eyebrow}</p>
              <div id="pricing">
                <H2 h={d.pricing.h2} className="[&_.text-pink]:!text-pink-ink mt-5" />
              </div>
              <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-muted">{d.pricing.short}</p>
              <div className="mt-8 flex flex-col gap-4 lg:mt-auto lg:pt-10">
                {[
                  { href: site.calendly, title: "Book a 30-min intro call", body: "Talk it through with the team before you decide." },
                  { href: "#book", title: `Custom projects from ${usd(pricingData.custom.from)}`, body: "Series, 3D or longer runtimes, quoted to scope." },
                  { href: d.pricing.more.href, title: "See the full cost breakdown", body: "Every factor that moves an explainer video's price." },
                ].map((c) => (
                  <a key={c.title} href={c.href} className="group relative block rounded-[20px] border-2 border-line bg-white/60 p-5 pr-14 transition hover:border-ink hover:bg-white">
                    <span className="block font-[family-name:var(--font-display)] text-[19px] font-bold text-pink-ink">{c.title}</span>
                    <span className="mt-1 block text-[15px] text-muted">{c.body}</span>
                    <span aria-hidden className="absolute right-5 top-5 text-[22px] text-pink-ink transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                  </a>
                ))}
              </div>
            </div>
            <PricingPanel
              title="Explainer video cost"
              calendly={site.calendly}
              plans={plans.map((p) => ({
                name: p.name,
                tier: p.tier,
                badge: p.badge,
                price: usd(p.price),
                who: p.who,
                srTitle: d.pricing.planTitles[p.name],
                note: p.note,
                includes: [p.headline, ...p.includes.filter((x) => !/^Everything in/.test(x)), ...(p.tier === "starter" ? ["Sound design"] : ["Everything in Launch"])],
              }))}
            />
          </div>
        </div>
      </section>

      {/* 9. Reviews (ink; real Google reviews, verbatim) */}
      <section aria-labelledby="reviews" className="stage">
        <div className={SECTION}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="reviews">
              {d.reviews.h2.before} <span className="font-serif text-[var(--color-lemon)]">{d.reviews.h2.accent}</span>
            </h2>
            <p className="text-sm text-on-stage-muted">
              <span aria-hidden className="mr-1.5 tracking-[2px] text-star">★★★★★</span>
              <strong className="text-on-stage">5.0</strong> Google reviews
            </p>
          </div>
          <ReviewCarousel reviews={home.reviews.items} />
          {d.reviews.videos.length > 0 && (
            <ul aria-label="Video testimonials" className="mt-10 grid gap-6 md:grid-cols-2">
              {d.reviews.videos.map((v) => (
                <li key={v.youtube}>
                  <YouTubeFacade embed={`https://www.youtube.com/embed/${v.youtube}`} title={v.title} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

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
          <div id="types">
            <H2 h={d.types.h2} className="[&_.text-pink]:!text-pink-ink mt-2" />
          </div>
          <p className="mt-4 max-w-[64ch] text-lg text-muted">{d.types.intro}</p>
          <Scroller label="Explainer video styles">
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
          <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {d.why.numbers.stats.map((s) => (
              <div key={s.value} className="flex flex-col rounded-[20px] bg-white/5 p-5 lg:p-6">
                <dd className="font-[family-name:var(--font-display)] text-[clamp(40px,4.4vw,60px)] font-black leading-none tracking-[-0.03em] text-[var(--color-lemon)]">{s.value}</dd>
                <dt className="mt-3 flex flex-1 flex-col text-[15px] leading-snug text-white/80">
                  {s.label}
                  <span className="mt-auto block pt-3 text-[13px] text-white/60">{s.source}</span>
                </dt>
              </div>
            ))}
          </dl>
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

      {/* 11. FAQ (white): sticky intro left, question rows right (xl+); single column below */}
      <section aria-labelledby="faq" className="bg-white">
        <div className={`${WRAP} py-20 xl:grid xl:grid-cols-[42fr_58fr] xl:gap-16 xl:py-28`}>
          <div className="xl:sticky xl:top-28 xl:self-start">
            <p className="font-[family-name:var(--font-display)] text-[15px] font-bold uppercase tracking-[0.12em] text-ink">{d.faq.eyebrow}</p>
            <div id="faq">
              <H2 h={d.faq.h2} className="mt-3 !text-[40px] xl:!text-[56px]" />
            </div>
            <p className="prose-live mt-5 max-w-[40ch] text-[18px] text-ink-2" dangerouslySetInnerHTML={{ __html: d.faq.introHtml }} />
            {faqCard("mt-10 hidden xl:block")}
          </div>
          <div className="mt-10 xl:mt-0">
            <FaqList top={d.faq.top.map((i) => d.faq.items[i]).filter(Boolean)} rest={rest} />
            {faqCard("mt-12 xl:hidden")}
          </div>
        </div>
      </section>

      {/* 12. Related articles (light grey) */}
      <section className="bg-panel">
        <div className={SECTION}>
          {articles.length > 0 && (
            <div aria-labelledby="articles">
              <h2 id="articles" className="!text-[clamp(26px,2.6vw,36px)]">Related articles</h2>
              <ul className="mt-6 grid gap-6 md:grid-cols-3">
                {articles.map((a, i) => (
                  <li key={a.path} className="min-w-0">
                    <BlogCard doc={a} index={i} chip={teaser(a.path)?.chip} teaser={teaser(a.path)?.teaser} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 13. Form (ink) */}
      <section id="book" className="stage stage-glow stage-in [--gx:50%] [--gy:100%]">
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
            guarantees={["Full rights to your video", "3 revision rounds", "3–4 weeks, brief to final", "One team, no handoffs"]}
          />
        </div>
      </section>
      <StickyCta href="#book" hideOn={["hero-ctas", "book"]} quiz />
      <EstimateQuiz pricing={quizPricing} />
    </div>
  );
}
