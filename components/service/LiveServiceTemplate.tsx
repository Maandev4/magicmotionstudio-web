import type { Doc } from "@/lib/content";
import { liveHtml } from "@/lib/render";
import { covers, parseBlock, parseHero, parseProcess, type Block, type Head } from "@/lib/liveSections";
import { liveFaq, servicePricing, type LiveServiceData, type ServiceData } from "@/lib/service";
import site from "@/content/site.json";
import pricingData from "@/content/pricing.json";
import { EstimateButton, EstimateQuiz } from "@/components/EstimateQuiz";
import { quizPricingFor } from "@/lib/service";
import { QuotePanel } from "@/components/QuotePanel";
import { StickyCta } from "@/components/StickyCta";
import { ProofBand } from "@/components/home/ProofBand";
import { WorkWall } from "@/components/service/WorkWall";
import { ProcessSteps } from "@/components/service/ProcessSteps";
import { PricingPanel } from "@/components/service/PricingPanel";
import { FaqList } from "@/components/service/FaqList";
import { CompareBlock } from "@/components/service/CompareBlock";
import Link from "next/link";
import { WorkRows, type WorkRow } from "@/components/home/WorkRows";
import { allWork } from "@/lib/work";
import { relatedDocs } from "@/lib/related";

/**
 * Service template, live-content variant (rollout pilot 2026-11-18).
 * Layout and section order come from the template; every word, link and image comes from the live page (content/pages/*.json).
 * Blocks marked `data-block="added"` are the approved shared blocks (trust band, pricing card); everything else is
 * `data-block="live"`. A live section that the parsers cannot reproduce word for word renders raw instead (never dropped).
 */

const WRAP = "mx-auto max-w-[1200px] px-4 sm:px-8";
const SECTION = `${WRAP} py-14 lg:py-20`;
const EYEBROW = "font-[family-name:var(--font-display)] text-[15px] font-bold";
const H2 = "max-w-[24ch] [&_span]:font-serif [&_span]:!font-normal";
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const textOf = (h: Head | null) => (h ? [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text)] : []);

function SectionHead({ h, dark, center, noLinks }: { h: Head; dark?: boolean; center?: boolean; noLinks?: boolean }) {
  return (
    <div className={center ? "mx-auto text-center" : ""}>
      {h.eyebrow && <p className={`${EYEBROW} ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{h.eyebrow}</p>}
      <h2
        className={`${H2} mt-2 ${center ? "mx-auto" : ""} ${dark ? "text-white [&_span]:text-[var(--color-lemon)]" : "[&_span]:text-pink"}`}
        dangerouslySetInnerHTML={{ __html: h.h2Html }}
      />
      {h.introHtml.map((p, i) => (
        <p
          key={i}
          className={`prose-live mt-4 max-w-[66ch] text-[18px] leading-relaxed ${center ? "mx-auto" : ""} [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/80 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2"}`}
          dangerouslySetInnerHTML={{ __html: p }}
        />
      ))}
      {!noLinks && h.links.length > 0 && (
        <p className={`mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center ${center ? "justify-center" : ""}`}>
          {h.links.map((l, i) => (
            <a
              key={l.href + l.text}
              href={l.href}
              className={
                i === 0
                  ? `inline-flex min-h-12 items-center justify-center rounded-full border-2 px-7 font-[family-name:var(--font-display)] text-[17px] font-bold transition ${dark ? "border-white/70 text-white hover:border-white" : "border-ink text-ink hover:bg-[var(--color-lemon)]"}`
                  : `inline-flex min-h-12 items-center px-2 text-[17px] font-semibold underline underline-offset-4 ${dark ? "text-white hover:text-[var(--color-lemon)]" : "text-ink hover:text-pink-ink"}`
              }
            >
              {l.text}
            </a>
          ))}
        </p>
      )}
    </div>
  );
}

function Links({ links, dark }: { links: { href: string; text: string }[]; dark?: boolean }) {
  if (!links.length) return null;
  return (
    <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
      {links.map((l) => (
        <a key={l.href + l.text} href={l.href} className={`inline-flex min-h-11 items-center font-[family-name:var(--font-display)] font-bold underline underline-offset-4 ${dark ? "text-white hover:text-[var(--color-lemon)]" : "text-ink hover:text-pink-ink"}`}>
          {l.text}
        </a>
      ))}
    </p>
  );
}

/** Raw fallback: the live section as imported, in template spacing. Never loses text. */
function Raw({ html, dark, label }: { html: string; dark?: boolean; label: string }) {
  return (
    <section data-block="live" data-live={label} className={dark ? "stage" : "bg-white"}>
      <div className={`${SECTION} cs-live svc-raw ${dark ? "svc-raw-dark" : ""}`} dangerouslySetInnerHTML={{ __html: liveHtml(html) }} />
    </section>
  );
}

/** Generic live block: heading, optional stats/table, cards, stand-alone links. */
function LiveBlock({ b, tone, label, cardsCols = 3, hideHead }: { b: Block; tone: "white" | "panel" | "ink"; label: string; cardsCols?: 2 | 3; hideHead?: boolean }) {
  const pieces = [
    ...textOf(b.head),
    ...b.cards.flatMap((c) => [c.label ?? "", c.h3, ...c.bodyHtml, ...c.tags]),
    b.tableHtml ?? "",
    b.statsTitle ?? "",
    ...b.stats.flatMap((s) => [s.value, s.label]),
    ...b.links.map((l) => l.text),
    ...b.ticks,
    b.steps?.title ?? "",
    ...(b.steps?.items ?? []).flatMap((x) => [x.n, x.title, x.text]),
    b.timeline?.title ?? "",
    ...(b.timeline?.items ?? []).flatMap((x) => [x.when, x.text]),
  ];
  const side = b.stats.length > 0 || !!b.steps || !!b.timeline;
  const dark = tone === "ink";
  if (!b.head || !covers(b.source, pieces)) return <Raw html={b.source} dark={dark} label={label} />;
  const bg = dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white";
  return (
    <section data-block="live" data-live={label} className={bg}>
      <div className={hideHead ? `${WRAP} pb-14 lg:pb-20` : SECTION}>
        <div className={side ? "grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16" : ""}>
          <div>
            {!hideHead && <SectionHead h={b.head} dark={dark} />}
            {b.ticks.length > 0 && (
              <ul className="mt-7 flex flex-col gap-3">
                {b.ticks.map((t) => (
                  <li key={t} className={`flex gap-3 text-[16px] leading-snug [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/85 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2"}`}>
                    <span aria-hidden className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-[var(--color-lemon)]"}`}>✓</span>
                    <span dangerouslySetInnerHTML={{ __html: t }} />
                  </li>
                ))}
              </ul>
            )}
          </div>
          {side && (
            <div className="flex flex-col gap-6">
              {b.statsTitle && <p className={`${EYEBROW} -mb-3 ${dark ? "text-white/70" : "text-ink-2"}`}>{b.statsTitle}</p>}
              <dl className={`grid grid-cols-2 gap-3 ${b.stats.length ? "" : "hidden"}`}>
                {b.stats.map((s) => (
                  <div key={s.value + s.label} className={`flex flex-col-reverse rounded-[20px] p-5 ${dark ? "bg-stage-2" : "bg-panel"}`}>
                    <dt className={`mt-2 text-[14px] leading-snug ${dark ? "text-white/75" : "text-ink-2"}`}>{s.label}</dt>
                    <dd className="font-[family-name:var(--font-display)] text-[34px] font-black leading-none tracking-[-0.03em]">{s.value}</dd>
                  </div>
                ))}
              </dl>
              {b.steps && (
                <div className={`rounded-[24px] p-6 ${dark ? "bg-stage-2" : "border-2 border-line"}`}>
                  {b.steps.title && <p className={`${EYEBROW} ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{b.steps.title}</p>}
                  <ol className="mt-4 flex flex-col gap-4">
                    {b.steps.items.map((x) => (
                      <li key={x.n} className="flex gap-4">
                        <span className="font-serif text-[26px] leading-none text-pink">{x.n}</span>
                        <span>
                          <span className={`block font-[family-name:var(--font-display)] text-[17px] font-bold ${dark ? "text-white" : "text-ink"}`}>{x.title}</span>
                          <span className={`mt-1 block text-[15px] leading-snug ${dark ? "text-white/75" : "text-ink-2"}`}>{x.text}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {b.timeline && (
                <div className={`rounded-[24px] p-6 ${dark ? "bg-stage-2" : "border-2 border-line"}`}>
                  {b.timeline.title && <p className={`${EYEBROW} ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{b.timeline.title}</p>}
                  <ol className="mt-4 flex flex-col gap-3">
                    {b.timeline.items.map((x) => (
                      <li key={x.when + x.text} className="grid grid-cols-[72px_1fr] gap-3 text-[15px] leading-snug">
                        <span className={`font-[family-name:var(--font-display)] font-bold ${dark ? "text-[var(--color-lemon)]" : "text-ink"}`}>{x.when}</span>
                        <span className={dark ? "text-white/80" : "text-ink-2"}>{x.text}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}
        </div>
        {b.tableHtml && (
          <div className="svc-table mt-10 overflow-x-auto rounded-[20px] border-2 border-line" dangerouslySetInnerHTML={{ __html: b.tableHtml }} />
        )}
        {b.cards.length > 0 && (
          <ul className={`${hideHead ? "" : "mt-10"} grid gap-5 sm:grid-cols-2 ${cardsCols === 3 ? "lg:grid-cols-3" : ""}`}>
            {b.cards.map((c) => (
              <li key={c.h3} className={`flex flex-col rounded-[24px] p-6 lg:p-7 ${dark ? "bg-stage-2" : tone === "panel" ? "bg-white" : "border-2 border-line"}`}>
                {c.label && <p className={`${EYEBROW} text-[13px] ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{c.label}</p>}
                <h3 className={`mt-2 !text-[22px] !font-bold !leading-snug ${dark ? "text-white" : ""}`}>{c.h3}</h3>
                {c.bodyHtml.map((p, i) => (
                  <p key={i} className={`prose-live mt-3 text-[16px] leading-relaxed [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/75 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2"}`} dangerouslySetInnerHTML={{ __html: p }} />
                ))}
                {c.tags.length > 0 && (
                  <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                    {c.tags.map((t) => (
                      <li key={t} className={`rounded-full px-3 py-1 text-[13px] font-medium ${dark ? "bg-white/10 text-white" : "bg-panel text-ink-2"}`}>{t}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        )}
        <Links links={b.links} dark={dark} />
      </div>
    </section>
  );
}

export function LiveServiceTemplate({ doc, data, shared }: { doc: Doc; data: LiveServiceData; shared: ServiceData }) {
  const S = doc.sections.map((s) => s.html);
  const { plans } = servicePricing(data.pricingCategory);
  const hero = parseHero(S[data.sections.hero]);
  const heroOk = covers(hero.source, [hero.eyebrow, hero.leadHtml, ...hero.ctas.map((c) => c.text), ...hero.bullets, hero.statsTitle ?? "", ...hero.stats.flatMap((s) => [s.value, s.label])]);
  const proc = parseProcess(S[data.sections.process]);
  const procOk = proc.head && covers(proc.source, [...textOf(proc.head), ...proc.steps.flatMap((s) => [s.week, s.n, s.title, s.bodyHtml, ...s.tags])]);
  // One FAQ list (live accordion + schema-only questions, duplicates merged); the FAQPage schema is built from the same list.
  const faq = liveFaq(doc, data);
  const faqItems = faq.items;
  // Shared work rows (added): the explainer page's verified rows for the listed projects.
  const works = allWork();
  const rows: WorkRow[] = data.workRows.flatMap((slug) => {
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
  const industryLinks = shared.work.industryLinks.links.filter((l) => l.href !== doc.path);
  // Live decorative pattern images (kept for parity: same src + alt), lazy and faint in the closing ink section so they never become the LCP.
  const decor = data.sections.decor.flatMap((i) => [...S[i].matchAll(/<img[^>]*>/g)].map((m) => m[0].replace(/\sloading="[^"]*"/, "").replace("<img", '<img loading="lazy" decoding="async"')));

  const related = relatedDocs(doc, 4).slice(0, 4);
  const blocks: Record<string, React.ReactNode> = {
    hero: (
      <section key="hero" data-block="live" data-live="hero" className="relative isolate -mt-[84px] overflow-hidden bg-ink pb-14 pt-[120px] text-white lg:pb-16">
        <div className={`${WRAP} grid w-full items-center gap-10 lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)]`}>
          <div className="min-w-0">
            {heroOk && <p className={`${EYEBROW} text-[var(--color-lemon)]`}>{hero.eyebrow}</p>}
            <h1
              className="mt-3 !text-[clamp(40px,4.6vw,66px)] !leading-[1.04] text-white [&_span]:font-serif [&_span]:!font-normal [&_span:first-of-type]:text-pink [&_span:last-of-type]:text-[#60A5F5]"
              dangerouslySetInnerHTML={{ __html: doc.h1Html }}
            />
            {heroOk ? (
              <>
                <p className="prose-live mt-5 max-w-[52ch] text-[19px] leading-relaxed text-white/80 [&_a]:ml-1.5 [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_a]:underline-offset-4 [&_strong]:font-semibold [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: hero.leadHtml }} />
                <div className="mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center">
                  <span data-block="added">
                    <EstimateButton location="service-hero" className="inline-flex min-h-14 w-full items-center justify-center whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-7 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 min-[480px]:w-auto">
                      Get a price in 24h
                    </EstimateButton>
                  </span>
                  {/* Owner 2026-11-18: hero keeps "Get a price in 24h" + "See Pricing" as a text link; "Start a Project" stays in the closing CTA only. */}
                  {hero.ctas
                    .filter((c) => c.href !== "/contact/")
                    .map((c) => (
                      <a key={c.href} href={c.href} className="inline-flex min-h-12 items-center justify-center px-2 text-[17px] font-semibold text-white underline underline-offset-4 hover:text-[var(--color-lemon)]">
                        {c.text}
                      </a>
                    ))}
                </div>
                <ul className="mt-8 flex flex-col gap-3">
                  {hero.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[16px] leading-snug text-white/80 [&_a]:ml-1.5 [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_strong]:text-white">
                      <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] text-[11px] text-ink">✓</span>
                      <span dangerouslySetInnerHTML={{ __html: b }} />
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="cs-live svc-raw svc-raw-dark mt-6" dangerouslySetInnerHTML={{ __html: hero.source }} />
            )}
          </div>
          <div data-block="added" className="hidden lg:block">
            <WorkWall tiles={data.wall} />
          </div>
        </div>
        {heroOk && hero.stats.length > 0 && (
          <div className={`${WRAP} mt-14`}>
            {hero.statsTitle && <p className={`${EYEBROW} text-white/70`}>{hero.statsTitle}</p>}
            <dl className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {hero.stats.map((s) => (
                <div key={s.value + s.label} className="flex flex-col-reverse rounded-[20px] bg-stage-2 p-5">
                  <dt className="mt-2 text-[14px] leading-snug text-white/75">{s.label}</dt>
                  <dd className="font-[family-name:var(--font-display)] text-[36px] font-black leading-none tracking-[-0.03em] text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>
    ),
    trust: (
      <div key="trust" data-block="added">
        <ProofBand eyebrow={shared.trust.label} heading={shared.trust.heading} headingAs="p" summary={shared.trust.summary} stats={shared.trust.stats} />
      </div>
    ),
    process: procOk ? (
      <div key="process" data-block="live" data-live="process">
        <ProcessSteps
          heading={<SectionHead h={proc.head!} />}
          steps={proc.steps.map((s, i) => ({ n: s.n, week: s.week, title: s.title, line: "", bodyHtml: s.bodyHtml, tags: s.tags, ...data.processImages[i % data.processImages.length] }))}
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
    pricing: (
      <section key="pricing" data-block="added" aria-label="Pricing" className="bg-white">
        <div className={`${WRAP} py-10 lg:py-14`}>
          <div className="grid items-start gap-10 rounded-[32px] bg-panel p-6 sm:p-10 lg:grid-cols-2 lg:gap-12 lg:p-14">
            <div className="flex h-full flex-col">
              <p className="self-start rounded-full border-2 border-line-3 bg-white px-4 py-1.5 font-[family-name:var(--font-display)] text-[15px] font-bold">{shared.pricing.eyebrow}</p>
              <p className={`${H2} mt-5 font-[family-name:var(--font-display)] text-[clamp(32px,3.4vw,47px)] font-black leading-[1.05] tracking-[-0.04em] [&_span]:text-pink-ink`}>
                {(data.pricingHeading ?? shared.pricing.h2).before} <span>{(data.pricingHeading ?? shared.pricing.h2).accent}</span>
              </p>
              <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-ink-2">{shared.pricing.short}</p>
              <div className="mt-8 flex flex-col gap-4 lg:mt-auto lg:pt-10">
                {[
                  { href: site.calendly, title: "Book a 30-min intro call", body: "Talk it through with the team before you decide." },
                  { href: "#book", title: `Custom projects from ${usd(pricingData.custom.from)}`, body: "Series, 3D or longer runtimes, quoted to scope." },
                  { href: shared.pricing.more.href, title: "See the full cost breakdown", body: "Every factor that moves an explainer video's price." },
                ].map((c) => (
                  <a key={c.title} href={c.href} className="group relative block rounded-[20px] border-2 border-line bg-white/60 p-5 pr-14 transition hover:border-ink hover:bg-white">
                    <span className="block font-[family-name:var(--font-display)] text-[19px] font-bold text-pink-ink">{c.title}</span>
                    <span className="mt-1 block text-[15px] text-ink-2">{c.body}</span>
                    <span aria-hidden className="absolute right-5 top-5 text-[22px] text-pink-ink">↗</span>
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
                note: p.note,
                includes: [p.headline, ...p.includes.filter((x) => !/^Everything in/.test(x)), ...(p.tier === "starter" ? ["Sound design"] : ["Everything in Launch"])],
              }))}
            />
          </div>
        </div>
      </section>
    ),
    faq:
      faq.head && faqItems.length ? (
        <section key="faq" data-block="live" data-live="faq" aria-labelledby="faq" className="bg-white">
          <div className={`${WRAP} py-20 xl:grid xl:grid-cols-[42fr_58fr] xl:gap-16 xl:py-28`}>
            <div className="xl:sticky xl:top-28 xl:self-start">
              {faq.head.eyebrow && <p className="font-[family-name:var(--font-display)] text-[15px] font-bold uppercase tracking-[0.12em] text-ink">{faq.head.eyebrow}</p>}
              <h2 id="faq" className={`${H2} mt-3 !text-[40px] xl:!text-[56px] [&_span]:text-pink`} dangerouslySetInnerHTML={{ __html: faq.head.h2Html }} />
              {faq.head.introHtml.map((p, i) => (
                <p key={i} className="prose-live mt-5 max-w-[40ch] text-[18px] text-ink-2" dangerouslySetInnerHTML={{ __html: p }} />
              ))}
              <div className="mt-10 hidden rounded-[20px] bg-ink p-7 text-white xl:block">
                {faq.head.links.map((l) => (
                  <a key={l.href} href={l.href} className="font-[family-name:var(--font-display)] text-[20px] font-bold underline underline-offset-4 hover:text-[var(--color-lemon)]">
                    {l.text}
                  </a>
                ))}
                <a href={`mailto:${site.email}`} data-block="added" className="mt-2 block w-fit text-[17px] text-white/85 underline underline-offset-4 hover:text-white">{site.email}</a>
              </div>
            </div>
            <div className="mt-10 xl:mt-0">
              <FaqList top={faqItems.slice(0, 5)} rest={faqItems.slice(5)} />
              <div className="mt-12 rounded-[20px] bg-ink p-7 text-white xl:hidden">
                {faq.head.links.map((l) => (
                  <a key={l.href} href={l.href} className="font-[family-name:var(--font-display)] text-[20px] font-bold underline underline-offset-4">
                    {l.text}
                  </a>
                ))}
                <a href={`mailto:${site.email}`} data-block="added" className="mt-2 block w-fit text-[17px] text-white/85 underline underline-offset-4">{site.email}</a>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <Raw key="faq" html={S[data.sections.faq]} label="faq" />
      ),
  };
  for (const [key, cfg] of Object.entries(data.blocks)) {
    const pb = parseBlock(S[cfg.section]);
    blocks[key] =
      cfg.layout === "compare" && pb.head && covers(pb.source, [...textOf(pb.head), ...pb.cards.flatMap((c) => [c.label ?? "", c.h3, ...c.bodyHtml, ...c.tags]), pb.tableHtml ?? "", ...pb.links.map((l) => l.text)]) ? (
        <CompareBlock key={key} b={pb} accent={cfg.accent} label={key} />
      ) : (
        <LiveBlock key={key} b={pb} tone={cfg.tone} label={key} cardsCols={cfg.cols} />
      );
  }
  // Work: live heading, then the shared work rows (added), then the live project cards and portfolio link.
  const wb = data.blocks.work && parseBlock(S[data.blocks.work.section]);
  if (wb?.head && rows.length)
    blocks.work = (
      <div key="work" className="stage">
        <div data-block="added">
          <WorkRows
            location="service_work"
            rows={rows}
            initial={data.workInitial}
            filters={data.workTabs ? shared.work.filters : undefined}
            heading={<div data-block="live" data-live="work-head"><SectionHead h={wb.head} dark center /></div>}
            afterTabs={
              data.workTabs && industryLinks.length > 0 ? (
                <p className="mt-4 text-[14px] text-white/70">
                  {shared.work.industryLinks.label}{" "}
                  {industryLinks.map((l, i) => (
                    <span key={l.href}>
                      {i > 0 && <span aria-hidden> · </span>}
                      <Link href={l.href} className="underline-offset-4 transition-colors hover:text-[var(--color-lemon)] hover:underline">
                        {l.label}
                      </Link>
                    </span>
                  ))}
                </p>
              ) : undefined
            }
          />
        </div>
        <LiveBlock b={wb} tone="ink" label="work" hideHead />
      </div>
    );
  // Closing: the live CTA section merged with the form into one ending (owner 2026-11-18). Falls back to the
  // generic block + separate form if the live section cannot be reproduced word for word.
  const closingKey = data.closing;
  const cb = closingKey ? parseBlock(S[data.blocks[closingKey].section]) : null;
  const closingOk =
    !!cb?.head &&
    covers(cb.source, [
      ...textOf(cb.head),
      ...cb.cards.flatMap((c) => [c.label ?? "", c.h3, ...c.bodyHtml, ...c.tags]),
      ...cb.links.map((l) => l.text),
      ...cb.ticks,
      cb.timeline?.title ?? "",
      ...(cb.timeline?.items ?? []).flatMap((x) => [x.when, x.text]),
    ]);
  const form = (
    <QuotePanel
      calendly={site.calendly}
      proof
      preselect={data.preselect}
      needs={["Explainer", "Anime", "2D animation", "Not sure"]}
      submitLabel="Get my price"
      marks="ink"
      heard={false}
      guarantees={["Full rights to your video", "3 revision rounds", "3–4 weeks, brief to final", "One team, no handoffs"]}
    />
  );
  const decorLayer = <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [&_img]:absolute [&_img]:h-auto [&_img]:w-[420px] [&_img:first-child]:-left-28 [&_img:first-child]:-top-10 [&_img:last-child]:-bottom-24 [&_img:last-child]:-right-28" dangerouslySetInnerHTML={{ __html: decor.join("") }} />;
  const closing =
    cb && closingOk ? (
      <section key="closing" id="book" data-block="live" data-live="closing" aria-labelledby="closing-h" className="stage relative isolate overflow-hidden">
        {decorLayer}
        <div className={`${WRAP} py-16 lg:py-24`}>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col">
              {cb.head!.eyebrow && <p className={`${EYEBROW} text-[var(--color-lemon)]`}>{cb.head!.eyebrow}</p>}
              <h2 id="closing-h" className={`${H2} mt-2 text-white [&_span]:text-[var(--color-lemon)]`} dangerouslySetInnerHTML={{ __html: cb.head!.h2Html }} />
              {cb.head!.introHtml.map((p, i) => (
                <p key={i} className="prose-live mt-4 max-w-[56ch] text-[18px] leading-relaxed text-white/80 [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: p }} />
              ))}
              {cb.ticks.length > 0 && (
                <ul className="mt-7 flex flex-col gap-3">
                  {cb.ticks.map((t) => (
                    <li key={t} className="flex gap-3 text-[16px] leading-snug text-white/85 [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-white">
                      <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] text-[11px] text-ink">✓</span>
                      <span dangerouslySetInnerHTML={{ __html: t }} />
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-9 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center">
                <span data-block="added">
                  <EstimateButton location="service-closing" className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-[var(--color-lemon)] px-8 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 min-[480px]:w-auto">
                    Get a price in 24h
                  </EstimateButton>
                </span>
                {cb.head!.links.map((l) => (
                  <a key={l.href + l.text} href={l.href} className="inline-flex min-h-12 items-center px-2 text-[17px] font-semibold text-white underline underline-offset-4 hover:text-[var(--color-lemon)]">
                    {l.text}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-5">
              {cb.cards.map((c, ci) => (
                <div key={c.h3} className="rounded-[24px] bg-stage-2 p-7">
                  {c.label && <p className={`${EYEBROW} text-[13px] text-[var(--color-lemon)]`}>{c.label}</p>}
                  <h3 className="mt-2 !text-[24px] !font-black !leading-snug text-white">{c.h3}</h3>
                  {c.bodyHtml.map((p, i) => (
                    <p key={i} className="prose-live mt-3 text-[16px] leading-relaxed text-white/75 [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: p }} />
                  ))}
                  {/* The block's stand-alone links (e.g. "Brief Us Today") belong to its card: no orphan links. */}
                  {ci === 0 &&
                    cb.links.map((l) => (
                      <a key={l.href + l.text} href={l.href} className="mt-4 inline-flex min-h-11 items-center font-[family-name:var(--font-display)] font-bold text-[var(--color-lemon)] underline underline-offset-4">
                        {l.text} <span aria-hidden className="ml-1.5">→</span>
                      </a>
                    ))}
                </div>
              ))}
              {cb.timeline && (
                <div className="rounded-[24px] border border-white/15 p-7">
                  {cb.timeline.title && <p className={`${EYEBROW} text-[var(--color-lemon)]`}>{cb.timeline.title}</p>}
                  <ol className="mt-4 flex flex-col gap-3">
                    {cb.timeline.items.map((x) => (
                      <li key={x.when + x.text} className="grid grid-cols-[72px_1fr] gap-3 text-[15px] leading-snug">
                        <span className="font-[family-name:var(--font-display)] font-bold text-[var(--color-lemon)]">{x.when}</span>
                        <span className="text-white/80">{x.text}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
          <div className="mt-14 rounded-[32px] bg-white p-5 text-ink sm:p-10">{form}</div>
        </div>
      </section>
    ) : (
      <div key="closing" className="relative isolate">
        {closingKey && blocks[closingKey]}
        <section id="book" className="mx-auto max-w-[1200px] px-4 py-16 sm:px-8">{form}</section>
        {decorLayer}
      </div>
    );

  return (
    <div className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      {data.order.filter((k) => k !== closingKey).map((k) => blocks[k])}
      {related.length > 0 && (
        <section aria-label="Related" className="bg-white">
          <div className={`${WRAP} pt-14 lg:pt-20`}>
            <h2 className="!text-[clamp(28px,2.8vw,40px)]">Related services</h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.path} className="min-w-0">
                  <Link href={r.path} className="group flex h-full flex-col rounded-[24px] border-2 border-line bg-white p-6 transition hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                    <h3 className="font-[family-name:var(--font-display)] !text-[20px] !font-bold !leading-[1.2] text-ink">{r.h1 || r.title}</h3>
                    <span className="mt-2 line-clamp-3 text-[15px] leading-snug text-ink-2">{r.seo.description}</span>
                    <span className="mt-auto pt-5 font-[family-name:var(--font-display)] font-bold text-pink-ink group-hover:underline group-hover:underline-offset-4">
                      See service <span aria-hidden>→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {closing}
      <EstimateQuiz pricing={quizPricingFor(data.pricingCategory)} />
      <StickyCta href="#book" hideOn={["book"]} quiz />
    </div>
  );
}
