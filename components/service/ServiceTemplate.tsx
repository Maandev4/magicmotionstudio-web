import Image from "next/image";
import Link from "next/link";
import * as cheerio from "cheerio";
import type { Doc } from "@/lib/content";
import { getDoc } from "@/lib/content";
import { getHome } from "@/lib/home";
import { allWork } from "@/lib/work";
import { jsonLd, pageSchema } from "@/lib/schema";
import { servicePricing, type ServiceData } from "@/lib/service";
import site from "@/content/site.json";
import { RevealHeading } from "@/components/RevealHeading";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { QuotePanel } from "@/components/QuotePanel";
import { StickyCta } from "@/components/StickyCta";
import { RelatedBlock } from "@/components/RelatedBlock";
import { ReelButton } from "@/components/home/ReelButton";
import { HeroVideo } from "@/components/service/HeroVideo";
import { EstimateButton, EstimateQuiz } from "@/components/EstimateQuiz";
import { VideoLightboxButton } from "@/components/service/VideoLightboxButton";
import { FilterGrid } from "@/components/service/FilterGrid";
import { WorkWall } from "@/components/service/WorkWall";
import clients from "@/content/clients.json";
import { ProcessSteps } from "@/components/service/ProcessSteps";
import { ReviewCarousel } from "@/components/home/ReviewCarousel";
import { BlogCard } from "@/components/home/BlogCard";
import { POSTS } from "@/components/home/BlogFeature";
import pricingData from "@/content/pricing.json";

const WRAP = "mx-auto max-w-[1200px] px-4 sm:px-8";
const SECTION = `${WRAP} py-16 lg:py-20`;
const EYEBROW = "font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink";
const TEXT_LINK = "inline-flex min-h-11 items-center font-[family-name:var(--font-display)] font-bold text-ink underline-offset-4 hover:underline";
const CHIP = ["bg-[var(--color-lemon)]", "bg-pink", "bg-[#78d8d8]"];
const plain = (html: string) => cheerio.load(html, null, false).root().text().replace(/\s+/g, " ").trim();

function H2({ h, className = "" }: { h: { before: string; accent: string }; className?: string }) {
  return <RevealHeading a={h.before} b={h.accent} className={className} />;
}
const More = ({ href, label }: { href: string; label: string }) => (
  <Link href={href} className={TEXT_LINK}>
    {label} <span aria-hidden className="ml-1.5">→</span>
  </Link>
);
const Check = () => (
  <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-[var(--color-lemon)]">
    <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 6.5 5 9l4.5-6" />
    </svg>
  </span>
);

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
        offers: plans.map((p) => ({ "@type": "Offer", name: `${p.name} plan`, description: p.summary, price: p.price, priceCurrency: "USD", url })),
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
  const { plans, fill, usd } = servicePricing(d.pricingCategory);
  const custom = pricingData.custom;
  const home = getHome();
  const workFilters = d.work.filters;
  const quizPricing = {
    categories: pricingData.categories,
    revisions: pricingData.revisions,
    standardIncludes: d.quiz.standardIncludes.map(fill),
    proIncludes: d.quiz.proIncludes.map(fill),
    calendly: site.calendly,
  };
  const heroLogos = d.hero.logos.flatMap((n) => clients.clients.filter((c) => c.name === n && c.logo) as { name: string; logo: string; w: number; h: number }[]);
  const reelId = home.work.reel.match(/embed\/([\w-]+)/)?.[1];
  const works = allWork();
  const work = (slug: string) => works.find((w) => w.slug === slug);
  const featuredCase = d.featured.work ? work(d.featured.work) : undefined;
  const articles = d.articles.flatMap((p) => getDoc(p) ?? []);
  const rest = d.faq.items.filter((_, i) => !d.faq.top.includes(i));
  const faqItem = (f: { q: string; a: string }) => (
    <details key={f.q} className="group rounded-2xl border border-line bg-panel">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 px-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
        <h3>{f.q}</h3>
        <span aria-hidden className="text-faint transition group-open:rotate-45">+</span>
      </summary>
      <div className="prose-live px-6 pb-5 text-base leading-relaxed text-muted" dangerouslySetInnerHTML={{ __html: f.a }} />
    </details>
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
            <div id="hero-ctas" className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <EstimateButton location="service-hero" className="inline-flex min-h-14 items-center justify-center rounded-full bg-[var(--color-lemon)] px-8 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 w-full sm:w-auto">
                Get my estimate <span aria-hidden className="ml-2">→</span>
              </EstimateButton>
              <VideoLightboxButton src={d.featured.video.base + ".mp4"} title={d.featured.video.name} className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full border-2 border-white/60 px-7 text-[17px] font-semibold text-white transition hover:border-white sm:w-auto">
                <span aria-hidden className="text-[var(--color-lemon)]">▶</span> Watch a recent project
              </VideoLightboxButton>
            </div>
            <p className="mt-3 text-[13px] text-white/60">{d.hero.microcopy}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <p className="flex items-center gap-2 text-[15px]">
                <span aria-hidden className="tracking-[2px] text-[var(--color-lemon)]">★★★★★</span>
                <strong className="font-semibold text-white">5.0 on Google</strong>
              </p>
              <span aria-hidden className="hidden h-5 w-px bg-white/25 sm:block" />
              <ul aria-label="Clients" className="flex flex-wrap items-center gap-x-5 gap-y-3">
                {heroLogos.map((c) => (
                  <li key={c.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized single-tone logo, recoloured white */}
                    <img src={`${c.logo}.png`} alt={c.name} width={c.w} height={c.h} loading="lazy" decoding="async" className="h-[22px] w-auto opacity-60 [filter:brightness(0)_invert(1)]" />
                  </li>
                ))}
              </ul>
            </div>
            {reelId && (
              <ReelButton embed={home.work.reel} title={home.work.reelTitle ?? "Showreel"} label={d.hero.reelLabel} className="mt-4 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-white underline-offset-4 hover:text-[var(--color-lemon)] hover:underline">
                <span aria-hidden className="text-[var(--color-lemon)]">▶</span> {d.hero.reelLabel}
              </ReelButton>
            )}
          </div>
          <WorkWall tiles={d.hero.wall} />
        </div>
      </section>

      {/* 3. Proof: logos + featured case (white) */}
      <section aria-label="Clients and featured work" className="bg-white">
        {/* 2. In short: facts grid, then the full answer sentence as real text */}
        <div className={`${WRAP} pt-14`}>
          <h2 className="font-[family-name:var(--font-display)] !text-[13px] !font-bold !tracking-[0.08em] uppercase text-pink-ink">In short</h2>
          <dl className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {d.inShortFacts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse rounded-[18px] border-2 border-line p-4 lg:p-5">
                <dt className="mt-1 text-[14px] text-muted">{f.label}</dt>
                <dd className="font-[family-name:var(--font-display)] text-[clamp(20px,2vw,26px)] font-black leading-tight tracking-[-0.02em] text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-[90ch] text-[15px] leading-relaxed text-muted">{d.inShort}</p>
        </div>
        <div className={`${WRAP} grid items-center gap-8 py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-20`}>
          <HeroVideo v={d.featured.video} variant="card" />
          <div className="min-w-0">
            <p className={EYEBROW}>Featured project · {d.featured.label}</p>
            <h2 className="mt-2 !text-[clamp(28px,3vw,40px)]">{d.featured.headline}</h2>
            <p className="mt-3 text-lg text-muted">{d.featured.story}</p>
            <dl className="mt-6 grid grid-cols-2 gap-3">
              {d.featured.facts.map((m) => (
                <div key={m.label} className="flex flex-col-reverse rounded-2xl border border-line p-4">
                  <dt className="mt-1 text-sm text-muted">{m.label}</dt>
                  <dd className="font-[family-name:var(--font-display)] text-[28px] font-black leading-none">{m.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5">
              <More href={featuredCase?.path ?? d.featured.more.href} label={featuredCase ? "Read the case study" : d.featured.more.label} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Work (full-bleed ink, explainers only) */}
      <section aria-labelledby="work" className="bg-ink text-white">
        <div className={SECTION}>
          <p className={INK_EYEBROW}>{d.work.eyebrow}</p>
          <div id="work" className={ON_INK_H2}>
            <H2 h={d.work.h2} className="mt-2" />
          </div>
          <p className="mt-4 max-w-[60ch] text-lg text-white/70">{d.work.intro}</p>
          <FilterGrid
            filters={workFilters}
            className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2"
            items={d.work.items.flatMap((it, i) => {
              const w = it.local ? null : work(it.work);
              if (!it.local && !w) return [];
              const name = it.local ? it.local.title : w!.client || w!.title;
                return [{ key: it.work, tag: w?.industry ?? "", node: (
                <>
                  {it.local ? (
                    <HeroVideo v={it.local.video} variant="card" />
                  ) : w!.video.youtube ? (
                    <YouTubeFacade embed={`https://www.youtube.com/embed/${w!.video.youtube}`} title={`${name} by Magic Motion Studio`} poster={w!.video.poster} />
                  ) : (
                    <Link href={w!.path} className="relative block aspect-video overflow-hidden rounded-[20px] bg-black">
                      <Image src={w!.video.poster} alt={`${name} animation still`} fill sizes="(min-width: 1024px) 560px, 90vw" className="object-cover" />
                    </Link>
                  )}
                  <span className={`mt-4 inline-block rounded-full px-3 py-1 font-[family-name:var(--font-display)] text-[13px] font-bold text-ink ${CHIP[i % 3]}`}>{it.chip}</span>
                  <h3 className="mt-2 !text-[22px] !font-bold !leading-snug text-white">{name}</h3>
                  <p className="mt-1 text-[15px] text-white/70">{it.local ? it.local.summary : w!.summary}</p>
                  {w && (
                    <Link href={w.path} className="mt-2 inline-flex min-h-11 items-center text-[15px] font-semibold text-white underline-offset-4 hover:underline">
                      View project <span aria-hidden className="ml-1">→</span>
                    </Link>
                  )}
                </>
              ) }];
            })}
          />
          <div className="mt-8">
            <Link href={d.work.more.href} className={`${TEXT_LINK} !text-white`}>
              {d.work.more.label} <span aria-hidden className="ml-1.5">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Typical studio vs Magic Motion Studio */}
      <section aria-labelledby="compare" className="bg-white">
        <div className={SECTION}>
          <p className={EYEBROW}>{d.compare.eyebrow}</p>
          <div id="compare">
            <H2 h={d.compare.h2} className="mt-2" />
          </div>
          <div className="mt-8 overflow-hidden rounded-[20px] border-2 border-line">
            <table className="w-full table-fixed border-collapse text-left text-[15px]">
              <caption className="sr-only">Typical studio compared with Magic Motion Studio</caption>
              <thead>
                <tr className="bg-panel font-[family-name:var(--font-display)] text-[14px]">
                  <th scope="col" className="w-[26%] p-3 sm:p-4"><span className="sr-only">Topic</span></th>
                  <th scope="col" className="p-3 font-bold text-muted sm:p-4">Typical studio</th>
                  <th scope="col" className="bg-ink p-3 font-bold text-white sm:p-4">Magic Motion Studio</th>
                </tr>
              </thead>
              <tbody>
                {d.compare.rows.map((r) => (
                  <tr key={r.topic} className="border-t border-line align-top">
                    <th scope="row" className="p-3 font-[family-name:var(--font-display)] font-bold sm:p-4">{r.topic}</th>
                    <td className="p-3 text-muted sm:p-4">{r.typical}</td>
                    <td className="bg-[var(--color-lemon)]/25 p-3 font-semibold sm:p-4">{r.mms}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Lemon CTA band (as on the homepage) */}
      <section aria-label="Get a price" className="bg-[var(--color-lemon)] text-ink">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 px-4 py-9 text-center sm:flex-row sm:px-8 sm:text-left lg:py-10">
          <p className="font-[family-name:var(--font-display)] text-[28px] font-black tracking-[-0.025em] lg:text-[36px]">Want a video like these?</p>
          <EstimateButton location="service-band" className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-ink px-8 font-[family-name:var(--font-display)] text-[18px] font-bold text-white transition hover:bg-ink-2 sm:w-auto">
            Get a price in 24h <span aria-hidden className="ml-2">→</span>
          </EstimateButton>
        </div>
      </section>

      {/* 5. Pricing (white) */}
      <section aria-labelledby="pricing" className="bg-white">
        <div className={SECTION}>
          <p className={EYEBROW}>{d.pricing.eyebrow}</p>
          <div id="pricing">
            <H2 h={d.pricing.h2} className="mt-2" />
          </div>
          <p className="prose-live mt-4 max-w-[64ch] text-lg text-muted" dangerouslySetInnerHTML={{ __html: d.pricing.intro }} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {plans.map((p) => (
              <article key={p.name} className={`relative flex flex-col rounded-[24px] border-2 bg-white p-6 lg:p-8 ${p.featured ? "border-ink" : "border-line"}`}>
                {"badge" in p && p.badge && <span className="absolute -top-3.5 left-6 rounded-full bg-ink px-3 py-1 text-[13px] font-semibold text-white">{p.badge}</span>}
                <p className="font-[family-name:var(--font-display)] text-lg font-bold">{p.name}</p>
                <h3 className="sr-only">{d.pricing.planTitles[p.name] ?? `${p.name} plan`}</h3>
                <p className="mt-2 font-[family-name:var(--font-display)] text-[48px] font-black leading-none tracking-[-0.03em]">
                  {usd(p.price)} <span className="text-base font-semibold tracking-normal text-muted">USD</span>
                </p>
                <p className="mt-3 text-[16px] text-muted">{p.summary}</p>
                <ul className="mt-6 flex flex-col gap-2.5">
                  {p.includes.map((x) => (
                    <li key={x} className="flex gap-2.5 text-[15px] leading-snug">
                      <Check />
                      {fill(x)}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-col gap-1 pt-8 sm:flex-row sm:items-center sm:gap-5">
                  <EstimateButton location="service-pricing" className={`inline-flex min-h-12 items-center justify-center rounded-full px-7 font-semibold ${p.featured ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-white"}`}>Get a price in 24h</EstimateButton>
                  <a href={site.calendly} className="inline-flex min-h-11 items-center text-[15px] underline underline-offset-4">or book a call</a>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-[17px]">
            {custom.line}{" "}
            <a href="#book" className="font-[family-name:var(--font-display)] font-bold underline underline-offset-4">
              Custom projects from {usd(custom.from)} <span aria-hidden>→</span>
            </a>
          </p>
          <p className="mt-3 text-[15px] text-muted">
            Prefer to talk first?{" "}
            <a href={site.calendly} className="font-semibold text-ink underline underline-offset-4">
              Book a 30-min intro call <span aria-hidden>→</span>
            </a>
          </p>
          <ul className="mt-8 grid gap-2 sm:grid-cols-2">
            {d.pricing.points.map((x) => (
              <li key={x} className="flex gap-2.5 text-[15px]">
                <Check />
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <More {...d.pricing.more} />
          </div>
        </div>
      </section>

      {/* 6. Styles (light grey); 2-line teasers, full text behind "Read more" */}
      <section aria-labelledby="types" className="bg-panel">
        <div className={SECTION}>
          <p className={EYEBROW}>{d.types.eyebrow}</p>
          <div id="types">
            <H2 h={d.types.h2} className="mt-2" />
          </div>
          <p className="mt-4 max-w-[64ch] text-lg text-muted">{d.types.intro}</p>
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {d.types.items.map((t, i) => (
              <li key={t.title} className="flex min-w-0 flex-col rounded-[20px] border-2 border-line bg-white p-6">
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
          </ul>
        </div>
      </section>

      {/* 7. Why it works + stats (ink); 4 bullets visible, the rest behind "Read more" */}
      <section aria-labelledby="why" className="bg-ink text-white">
        <div className={SECTION}>
          <p className={INK_EYEBROW}>{d.why.eyebrow}</p>
          <div id="why" className={ON_INK_H2}>
            <H2 h={d.why.h2} className="mt-2" />
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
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
          <details className="group/why mt-6">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-[family-name:var(--font-display)] font-bold text-[var(--color-lemon)] underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
              <span className="group-open/why:hidden">Read more</span>
              <span className="hidden group-open/why:inline">Show less</span>
            </summary>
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
          </details>

          <p className={`mt-16 ${INK_EYEBROW}`}>{d.why.numbers.eyebrow}</p>
          <div className={ON_INK_H2}>
            <H2 h={d.why.numbers.h2} className="mt-2" />
          </div>
          <p className="mt-4 max-w-[64ch] text-lg text-white/80">{d.why.numbers.intro}</p>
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
        </div>
      </section>

      {/* 8. Process (homepage component, white) */}
      <ProcessSteps
        steps={d.process.steps}
        heading={
          <>
            <H2 h={d.process.h2} />
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted">{d.process.sub}</p>
          </>
        }
        cta={<EstimateButton location="service-process" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-lemon)] px-7 font-semibold text-ink">Get a price in 24h</EstimateButton>}
      />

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

      {/* 10. Industries (white); one-line descriptions, every card links */}
      <section aria-labelledby="industries" className="bg-white">
        <div className={SECTION}>
          <p className={EYEBROW}>{d.industries.eyebrow}</p>
          <div id="industries">
            <H2 h={d.industries.h2} className="mt-2" />
          </div>
          <p className="mt-4 max-w-[64ch] text-lg text-muted">{d.industries.intro}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {d.industries.items.map((x) => (
              <li key={x.title} className="min-w-0">
                <Link href={x.href ?? "#book"} className="group flex h-full flex-col rounded-[18px] border-2 border-line bg-white p-5 transition hover:border-[var(--color-lemon)]">
                  <h3 className="!text-[18px] !font-bold !leading-snug">{x.title}</h3>
                  <p className="mt-1.5 line-clamp-1 text-[14px] text-muted">{x.body}</p>
                  <span className="mt-auto pt-3 text-[14px] font-semibold underline-offset-4 group-hover:underline">
                    {x.href && x.href !== "#book" ? `See ${x.title.split(" ")[0]} explainers` : "Get a price"} <span aria-hidden>→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 11. FAQ (white, left-aligned) */}
      <section aria-labelledby="faq" className="bg-white">
        <div className={`${WRAP} pb-16 lg:pb-20`}>
          <p className={EYEBROW}>{d.faq.eyebrow}</p>
          <div id="faq">
            <H2 h={d.faq.h2} className="mt-2" />
          </div>
          <p className="prose-live mt-4 max-w-[60ch] text-[17px] text-muted" dangerouslySetInnerHTML={{ __html: d.faq.introHtml }} />
          <div className="mt-10 flex max-w-[900px] flex-col gap-3">
            {d.faq.top.map((i) => d.faq.items[i]).filter(Boolean).map(faqItem)}
            {rest.length > 0 && (
              <details className="group/more mt-2">
                <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-[family-name:var(--font-display)] font-bold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                  More questions ({rest.length})
                  <span aria-hidden className="transition group-open/more:rotate-45">+</span>
                </summary>
                <div className="mt-3 flex flex-col gap-3">{rest.map(faqItem)}</div>
              </details>
            )}
          </div>
        </div>
      </section>

      {/* 12. Related articles + sibling services (light grey) */}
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
          <RelatedBlock doc={doc} paths={d.relatedServices} className="pt-14" />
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
          <QuotePanel
            calendly={site.calendly}
            proof
            preselect={d.preselect}
            needs={["Explainer", "Anime", "2D animation", "Not sure"]}
            submitLabel="Get my price"
            marks="ink"
            guarantees={["Full rights to your video", "3 revision rounds", "3–4 weeks, brief to final", "One team, no handoffs"]}
          />
        </div>
      </section>
      <StickyCta href="#book" hideOn={["hero-ctas", "book"]} />
      <EstimateQuiz pricing={quizPricing} />
    </div>
  );
}
