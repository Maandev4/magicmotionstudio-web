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
import { ReelButton } from "@/components/home/ReelButton";
import { HeroVideo } from "@/components/service/HeroVideo";
import { MakingOf } from "@/components/home/MakingOf";
import { ReviewCarousel } from "@/components/home/ReviewCarousel";
import { BlogCard } from "@/components/home/BlogCard";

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
  const home = getHome();
  const reelId = home.work.reel.match(/embed\/([\w-]+)/)?.[1];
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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema(doc, d))} />

      {/* 1. Hero */}
      <section className={`${WRAP} pb-12 pt-6 lg:pb-16`}>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="min-w-0">
            <p className={EYEBROW}>{d.hero.eyebrow}</p>
            <h1 className="mt-3">
              {d.hero.h1.before} <span className="font-serif !font-normal text-pink">{d.hero.h1.accent}</span>
            </h1>
            <p className="prose-live mt-5 max-w-[60ch] text-lg leading-relaxed text-muted lg:text-xl" dangerouslySetInnerHTML={{ __html: d.hero.subHtml }} />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <PrimaryCta className="w-full !bg-[var(--color-lemon)] !px-8 sm:w-auto">Get a price in 24h</PrimaryCta>
              {reelId && (
                <ReelButton embed={home.work.reel} title={home.work.reelTitle ?? "Showreel"} label="Watch the reel" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-ink px-7 font-semibold hover:bg-ink hover:text-paper sm:w-auto">
                  Watch the reel
                </ReelButton>
              )}
            </div>
            <ul aria-label="At a glance" className="mt-7 flex flex-wrap gap-x-3 gap-y-1 text-[15px] text-ink-2">
              {d.hero.proof.map((p, i) => (
                <li key={p} className="flex items-center gap-3 font-semibold">
                  {i > 0 && <span aria-hidden className="text-line-3">·</span>}
                  {/Google/.test(p) && <span aria-hidden className="text-pink-ink">★</span>}
                  {p}
                </li>
              ))}
            </ul>
          </div>
          {d.hero.video ? (
            <HeroVideo v={d.hero.video} />
          ) : reelId && (
            <ReelButton embed={home.work.reel} title={home.work.reelTitle ?? "Showreel"} label="Watch the showreel" className="group relative block aspect-video w-full overflow-hidden rounded-[20px] border-2 border-ink bg-ink">
              {/* eslint-disable-next-line @next/next/no-img-element -- remote YouTube poster */}
              <img src={`https://i.ytimg.com/vi/${reelId}/maxresdefault.jpg`} alt="" width={1280} height={720} fetchPriority="high" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
              <span aria-hidden className="absolute left-1/2 top-1/2 flex size-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-lemon)] text-xl text-ink">▶</span>
            </ReelButton>
          )}
        </div>

        {/* 2. In short (answer box) */}
        <aside aria-labelledby="in-short" className="mt-10 rounded-[20px] border-2 border-ink bg-white p-6 lg:mt-12 lg:p-8">
          <h2 id="in-short" className="font-[family-name:var(--font-display)] !text-[15px] !font-bold !tracking-[0.06em] uppercase text-ink">In short</h2>
          <p className="mt-2 max-w-[80ch] text-[17px] leading-relaxed text-ink lg:text-lg">{d.inShort}</p>
        </aside>
      </section>

      {/* 3. Proof */}
      <section aria-label="Clients and featured work" className="bg-white">
        <ClientLogos />
        {featured && (
          <div className={`${WRAP} grid items-center gap-8 py-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-16`}>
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

      {/* 4. Work */}
      <section aria-labelledby="work" className={SECTION}>
        <p className={EYEBROW}>{d.work.eyebrow}</p>
        <div id="work">
          <H2 h={d.work.h2} className="mt-2" />
        </div>
        <p className="mt-4 max-w-[60ch] text-lg text-muted">{d.work.intro}</p>
        <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {d.work.items.map((it, i) => {
            const w = work(it.work);
            if (!w) return null;
            const name = w.client || w.title;
            return (
              <li key={it.work} className="min-w-0">
                {w.video.youtube ? (
                  <YouTubeFacade embed={`https://www.youtube.com/embed/${w.video.youtube}`} title={`${name} by Magic Motion Studio`} poster={w.video.poster} />
                ) : (
                  <Link href={w.path} className="relative block aspect-video overflow-hidden rounded-[20px] border border-line bg-ink">
                    <Image src={w.video.poster} alt={`${name} animation still`} fill sizes="(min-width: 1024px) 380px, 90vw" className="object-cover" />
                  </Link>
                )}
                <span className={`mt-4 inline-block rounded-full px-3 py-1 font-[family-name:var(--font-display)] text-[13px] font-bold text-ink ${CHIP[i % 3]}`}>{it.chip}</span>
                <h3 className="mt-2 !text-[20px] !font-bold !leading-snug">{name}</h3>
                <p className="mt-1 text-[15px] text-muted">{w.summary}</p>
                <Link href={w.path} className="mt-2 inline-flex min-h-11 items-center text-[15px] font-semibold underline-offset-4 hover:underline">
                  View project <span aria-hidden className="ml-1">→</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-8">
          <More {...d.work.more} />
        </div>
      </section>

      {/* 5. Pricing */}
      <section aria-labelledby="pricing" className="bg-panel">
        <div className={SECTION}>
          <p className={EYEBROW}>{d.pricing.eyebrow}</p>
          <div id="pricing">
            <H2 h={d.pricing.h2} className="mt-2" />
          </div>
          <p className="prose-live mt-4 max-w-[64ch] text-lg text-muted" dangerouslySetInnerHTML={{ __html: d.pricing.intro }} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {plans.map((p) => (
              <article key={p.name} className={`relative flex flex-col rounded-[24px] border-2 bg-white p-6 lg:p-8 ${p.featured ? "border-ink" : "border-line"}`}>
                {p.featured && <span className="absolute -top-3.5 left-6 rounded-full bg-ink px-3 py-1 text-[13px] font-semibold text-white">Most chosen plan</span>}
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

      {/* 6. Types */}
      <section aria-labelledby="types" className={SECTION}>
        <p className={EYEBROW}>{d.types.eyebrow}</p>
        <div id="types">
          <H2 h={d.types.h2} className="mt-2" />
        </div>
        <p className="mt-4 max-w-[64ch] text-lg text-muted">{d.types.intro}</p>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {d.types.items.map((t, i) => (
            <li key={t.title} className="min-w-0">
              <Link href={t.href!} className="group flex h-full flex-col rounded-[20px] border-2 border-line bg-white p-6 transition hover:border-[var(--color-lemon)] motion-safe:hover:-translate-y-1 motion-reduce:transition-none">
                <span className={`self-start rounded-full px-3 py-1 font-[family-name:var(--font-display)] text-[13px] font-bold text-ink ${CHIP[i % 3]}`}>{t.tag}</span>
                <h3 className="mt-3 !text-[22px] !font-bold !leading-snug">{t.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.body}</p>
                <span className="mt-auto pt-4 font-[family-name:var(--font-display)] font-bold underline-offset-4 group-hover:underline">
                  {t.cta} <span aria-hidden>→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 7. Why it works */}
      <section aria-labelledby="why" className="bg-ink text-white">
        <div className={SECTION}>
          <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]">{d.why.eyebrow}</p>
          <div id="why" className="[&_h2]:text-white [&_.text-pink]:!text-[var(--color-lemon)]">
            <H2 h={d.why.h2} className="mt-2" />
          </div>
          <div className="mt-5 grid gap-4 text-lg leading-relaxed text-white/80 lg:grid-cols-2 lg:gap-10">
            {d.why.paragraphs.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {d.why.benefits.map((b) => (
              <li key={b.title} className="rounded-[20px] border border-white/15 bg-white/5 p-6">
                <h3 className="!text-[20px] !font-bold !leading-snug text-white">{b.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{b.body}</p>
              </li>
            ))}
          </ul>

          <p className="mt-16 font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]">{d.why.numbers.eyebrow}</p>
          <div className="[&_h2]:text-white [&_.text-pink]:!text-[var(--color-lemon)]">
            <H2 h={d.why.numbers.h2} className="mt-2" />
          </div>
          <p className="mt-4 max-w-[64ch] text-lg text-white/80">{d.why.numbers.intro}</p>
          <dl className="mt-8 grid grid-cols-2 border-y border-white/20 lg:grid-cols-4">
            {d.why.numbers.stats.map((s, i) => (
              <div key={s.value} className={`flex flex-col-reverse gap-1 py-6 ${i % 2 ? "border-l border-white/20 pl-5" : "pr-5"} ${i >= 2 ? "border-t border-white/20 lg:border-t-0" : ""} lg:px-6 ${i === 2 ? "lg:border-l" : ""} ${i === 0 ? "lg:pl-0" : ""}`}>
                <dt className="text-[15px] leading-snug text-white/80">
                  {s.label}
                  <span className="mt-1 block text-[13px] text-white/60">{s.source}</span>
                </dt>
                <dd className="font-[family-name:var(--font-display)] text-[clamp(40px,4.4vw,60px)] font-black leading-none tracking-[-0.03em] text-[var(--color-lemon)]">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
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
        </div>
      </section>

      {/* 8. Process */}
      <MakingOf
        steps={d.process.steps}
        heading={
          <>
            <H2 h={d.process.h2} />
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted">{d.process.sub}</p>
          </>
        }
        cta={<PrimaryCta className="!bg-[var(--color-lemon)]">Get a price in 24h</PrimaryCta>}
      />

      {/* 9. Reviews (real Google reviews, verbatim) */}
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

      {/* 10. Industries */}
      <section aria-labelledby="industries" className={SECTION}>
        <p className={EYEBROW}>{d.industries.eyebrow}</p>
        <div id="industries">
          <H2 h={d.industries.h2} className="mt-2" />
        </div>
        <p className="mt-4 max-w-[64ch] text-lg text-muted">{d.industries.intro}</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {d.industries.items.map((x) => {
            const inner = (
              <>
                <h3 className="!text-[18px] !font-bold !leading-snug">{x.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{x.body}</p>
                {x.href && (
                  <span className="mt-auto pt-3 text-[14px] font-semibold underline-offset-4 group-hover:underline">
                    See {x.title.split(" ")[0]} explainers <span aria-hidden>→</span>
                  </span>
                )}
              </>
            );
            return (
              <li key={x.title} className="min-w-0">
                {x.href ? (
                  <Link href={x.href} className="group flex h-full flex-col rounded-[18px] border-2 border-line bg-white p-5 transition hover:border-[var(--color-lemon)]">
                    {inner}
                  </Link>
                ) : (
                  <div className="flex h-full flex-col rounded-[18px] border border-line bg-panel p-5">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* 11. FAQ */}
      <section aria-labelledby="faq" className={`mx-auto max-w-[960px] px-4 py-16 sm:px-8 lg:py-20`}>
        <p className={`${EYEBROW} text-center`}>{d.faq.eyebrow}</p>
        <div id="faq">
          <H2 h={d.faq.h2} className="mt-2 text-center" />
        </div>
        <p className="prose-live mx-auto mt-4 max-w-[60ch] text-center text-[17px] text-muted" dangerouslySetInnerHTML={{ __html: d.faq.introHtml }} />
        <div className="mt-10 flex flex-col gap-3">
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
      </section>

      {/* 12. Related articles + related services */}
      {articles.length > 0 && (
        <section aria-labelledby="articles" className={`${WRAP} pt-4`}>
          <h2 id="articles" className="!text-[clamp(26px,2.6vw,36px)]">Related articles</h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {articles.map((a, i) => (
              <li key={a.path} className="min-w-0">
                <BlogCard doc={a} index={i} />
              </li>
            ))}
          </ul>
        </section>
      )}
      <RelatedBlock doc={doc} />

      {/* 13. Form */}
      <section id="book" className="stage stage-glow stage-in mt-20 [--gx:50%] [--gy:100%]">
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
    </>
  );
}
