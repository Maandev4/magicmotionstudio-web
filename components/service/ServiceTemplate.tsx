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
import { PrimaryCta } from "@/components/Button";
import { RevealHeading } from "@/components/RevealHeading";
import { ClientLogos } from "@/components/ClientLogos";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { QuotePanel } from "@/components/QuotePanel";
import { StickyCta } from "@/components/StickyCta";
import { RelatedBlock } from "@/components/RelatedBlock";
import { HeroVideo } from "@/components/service/HeroVideo";
import { HeroQuoteCard } from "@/components/service/HeroQuoteCard";
import clientData from "@/content/clients.json";
import { ReviewCarousel } from "@/components/home/ReviewCarousel";
import { BlogCard } from "@/components/home/BlogCard";
import { POSTS } from "@/components/home/BlogFeature";
import pricingData from "@/content/pricing.json";

const WRAP = "mx-auto max-w-[1200px] px-4 sm:px-8";
const SECTION = `${WRAP} py-14 lg:py-16`;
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
  const works = allWork();
  const work = (slug: string) => works.find((w) => w.slug === slug);
  const featured = work(d.featured.work);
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
  const heroLogos = (clientData.clients as { name: string; logo?: string; w?: number; h?: number }[]).filter((c) => c.logo).slice(0, 4);
  const teaser = (path: string) => POSTS.find((p) => p.path === path);

  return (
    <div className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema(doc, d))} />

      {/* 1. Hero: quote-first. Left = promise + proof, right = 3-field quote card. Mobile: copy, card, proof. */}
      <section className="relative isolate -mt-[84px] overflow-hidden bg-ink pt-[116px] text-white lg:pt-[132px]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_55%_at_80%_40%,rgb(255_242_89/0.08)_0%,rgb(0_0_0/0)_70%)]" />
        <div className={`${WRAP} pb-14 lg:pb-20`}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-x-14 lg:gap-y-8">
            <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">
              <p className="font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--color-lemon)]">{d.hero.eyebrow}</p>
              <h1 className="mt-3 !text-[clamp(40px,4.8vw,70px)] !leading-[1.02] text-white">
                {d.hero.h1.before} <span className="font-serif !font-normal text-[var(--color-lemon)]">{d.hero.h1.accent}</span>
              </h1>
              {d.hero.promise && <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/80 lg:text-xl">{d.hero.promise}</p>}
            </div>
            <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
              <HeroQuoteCard calendly={site.calendly} />
            </div>
            <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start">
              <figure className="flex flex-col gap-1.5 text-[15px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
                <p className="font-semibold text-white">
                  <span aria-hidden className="mr-1.5 tracking-[2px] text-[var(--color-lemon)]">★★★★★</span>5.0 Google reviews
                </p>
                <blockquote className="text-white/75">
                  &ldquo;By far my best experience.&rdquo; <figcaption className="inline text-white/55">— Angelo C., Larry N&rsquo; Leonard</figcaption>
                </blockquote>
              </figure>
              <ul aria-label="Clients" className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
                {heroLogos.map((c) => (
                  <li key={c.name}>
                    <picture>
                      <source type="image/webp" srcSet={`${c.logo}.webp`} />
                      <img src={`${c.logo}.png`} alt={c.name} width={c.w} height={c.h} loading="lazy" decoding="async" className="h-6 w-auto opacity-60 brightness-0 invert lg:h-7" />
                    </picture>
                  </li>
                ))}
              </ul>
              {d.hero.video && (
                <HeroVideo v={d.hero.video} variant="link" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-white underline-offset-4 hover:underline">
                  <span aria-hidden className="text-[var(--color-lemon)]">▶</span> Watch a 36-sec example
                </HeroVideo>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Logo marquee */}
      <section aria-label="Clients" className="bg-white">
        <ClientLogos />
      </section>

      {/* 2b. See what you get + In short (ink) */}
      <section aria-labelledby="see" className="bg-ink text-white">
        <div className={SECTION}>
          {d.hero.video && (
            <>
              <h2 id="see" className="!text-[clamp(30px,3.4vw,48px)] text-white">See what you get</h2>
              <div className="mt-8 max-w-[880px]">
                <HeroVideo v={d.hero.video} variant="card" className="shadow-[0_30px_80px_rgb(0_0_0/0.45)]" />
              </div>
              <div className="mt-5 flex max-w-[880px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[17px] text-white/75">A 36-second SaaS launch explainer. This is what Standard gets you.</p>
                <a href="#hero-quote" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] px-7 font-[family-name:var(--font-display)] font-bold text-ink hover:brightness-95">
                  Get a price in 24h <span aria-hidden className="ml-2">→</span>
                </a>
              </div>
            </>
          )}
          <aside aria-labelledby="in-short" className="mt-12 lg:mt-14">
            <h2 id="in-short" className="font-[family-name:var(--font-display)] !text-[13px] !font-bold !tracking-[0.08em] uppercase text-[var(--color-lemon)]">In short</h2>
            <p className="mt-2 line-clamp-3 max-w-[90ch] text-[16px] leading-relaxed text-white/70 sm:line-clamp-none lg:text-[17px]">{d.inShort}</p>
          </aside>
        </div>
      </section>

      {/* 3. Proof: logos + featured case (white) */}
      <section aria-label="Featured work" className="bg-white">
        {featured && (
          <div className={`${WRAP} grid items-center gap-8 py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-20`}>
            {featured.video.youtube ? (
              <YouTubeFacade embed={`https://www.youtube.com/embed/${featured.video.youtube}`} title={`${featured.client ?? featured.title} by Magic Motion Studio`} poster={featured.video.poster} />
            ) : null}
            <div className="min-w-0">
              <p className={EYEBROW}>Featured project · {featured.client ?? featured.title}</p>
              <h2 className="mt-2 !text-[clamp(28px,3vw,40px)]">{d.featured.headline}</h2>
              <p className="mt-3 text-lg text-muted">{d.featured.story}</p>
              <dl className="mt-6 grid grid-cols-2 gap-3">
                {featured.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl border border-line p-4">
                    <dd className="font-[family-name:var(--font-display)] text-[28px] font-black leading-none">{m.value}</dd>
                    <dt className="mt-1 text-sm text-muted">{m.label}</dt>
                  </div>
                ))}
              </dl>
              <div className="mt-5">
                <More href={featured.path} label="Read the case study" />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 4. Work (full-bleed ink, explainers only) */}
      <section aria-labelledby="work" className="bg-ink text-white">
        <div className={SECTION}>
          <p className={INK_EYEBROW}>{d.work.eyebrow}</p>
          <div id="work" className={ON_INK_H2}>
            <H2 h={d.work.h2} className="mt-2" />
          </div>
          <p className="mt-4 max-w-[60ch] text-lg text-white/70">{d.work.intro}</p>
          <ul className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {d.work.items.map((it, i) => {
              const w = it.local ? null : work(it.work);
              if (!it.local && !w) return null;
              const name = it.local ? it.local.title : w!.client || w!.title;
              return (
                <li key={it.work} className="min-w-0">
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
                </li>
              );
            })}
          </ul>
          <div className="mt-8">
            <Link href={d.work.more.href} className={`${TEXT_LINK} !text-white`}>
              {d.work.more.label} <span aria-hidden className="ml-1.5">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Lemon CTA band (as on the homepage) */}
      <section aria-label="Get a price" className="bg-[var(--color-lemon)] text-ink">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 px-4 py-9 text-center sm:flex-row sm:px-8 sm:text-left lg:py-10">
          <p className="font-[family-name:var(--font-display)] text-[28px] font-black tracking-[-0.025em] lg:text-[36px]">Want a video like these?</p>
          <a href="#book" className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-ink px-8 font-[family-name:var(--font-display)] text-[18px] font-bold text-white transition hover:bg-ink-2 sm:w-auto">
            Get a price in 24h <span aria-hidden className="ml-2">→</span>
          </a>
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
                  <PrimaryCta className={`!px-7 ${p.featured ? "!bg-[var(--color-lemon)]" : "!bg-ink !text-white"}`}>Get a price in 24h</PrimaryCta>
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
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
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
              <li key={x.title} className="flex gap-3 text-[17px] font-semibold text-white">
                <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-[var(--color-lemon)]" />
                {x.title}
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

      {/* 8. Process: compact 5-card row (this page only; homepage keeps the pinned MakingOf) */}
      <section aria-labelledby="process" className="bg-white">
        <div className={SECTION}>
          <div id="process">
            <H2 h={d.process.h2} />
          </div>
          <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted">{d.process.sub}</p>
          <ol className="mt-10 grid gap-4 md:grid-cols-5">
            {d.process.steps.map((st) => (
              <li key={st.n} className="flex min-w-0 flex-col rounded-[20px] border-2 border-line bg-white p-5">
                <span className="self-start rounded-full bg-[var(--color-lemon)] px-2.5 py-0.5 font-[family-name:var(--font-display)] text-[12px] font-bold text-ink">{st.week}</span>
                <h3 className="mt-3 !text-[18px] !font-bold !leading-snug">{st.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-[14px] leading-snug text-muted">{st.caption}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <PrimaryCta className="!bg-[var(--color-lemon)]">Get a price in 24h</PrimaryCta>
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
      <StickyCta href="#book" />
    </div>
  );
}
