import Link from "next/link";
import { ArrowDown, BadgeCheck, Play, Shapes, Timer } from "lucide-react";
import site from "@/content/site.json";
import { aiLaunch } from "@/lib/aiLaunch";
import { allWork, standardSmSrc, type Work } from "@/lib/work";
import { extraLine, planViews as sharedPlanViews, lengths, motion, multiPct, priceFor, pricing, revisionLine, tiers, upfront, upfrontPct, updatedLabel, usd } from "@/lib/pricing";
import { PRICING_PATH, bestFitLine, heroAnswerHtml, lengthRows, pricingConcerns } from "@/lib/pricingPage";
import { WIDE, WRAP } from "@/components/service/sections/ui";
import { SwipeTable } from "./SwipeTable";
import { priceIndex } from "@/lib/priceIndex";
import { Calculator, EmbedBox, PlanCards, type CalcData, type PlanView } from "./PricingClient";
import { CHART_TITLE, chartFootnote, pricingChartEmbed, pricingChartSvg } from "@/lib/pricingChart";

export { PRICING_PATH };

/**
 * /explainer-video-pricing/ rebuild (owner spec 2026-12-11, prompt 2026-12-12): new sections slotted into the live
 * template around the kept hero, reviews, FAQ and closing form. Every number comes from content/pricing.json.
 */
const H2 = "max-w-[26ch] [&_span]:font-serif [&_span]:!font-normal [&_span]:text-pink-ink";
const EYEBROW = "font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink";
const TH = "px-4 py-3 text-left font-[family-name:var(--font-display)] text-[15px] font-bold";
const TD = "px-4 py-3.5 align-top text-[16px]";

function Section({ id, tone = "white", eyebrow, title, intro, wide, children }: { id: string; tone?: "white" | "panel"; eyebrow?: string; title: React.ReactNode; intro?: React.ReactNode; wide?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} data-block="added" className={`scroll-mt-24 ${tone === "panel" ? "bg-panel" : "bg-white"}`}>
      <div className={`${wide ? WIDE : WRAP} py-14 lg:py-20`}>
        {eyebrow && <p className={EYEBROW}>{eyebrow}</p>}
        <h2 id={`${id}-h`} className={`${H2} ${eyebrow ? "mt-3" : ""}`}>
          {title}
        </h2>
        {intro && <div className="mt-4 max-w-[68ch] text-[17px] leading-relaxed text-ink-2 [&_strong]:text-ink">{intro}</div>}
        <div className="mt-8 lg:mt-10">{children}</div>
      </div>
    </section>
  );
}

const planViews = (): PlanView[] => sharedPlanViews() as PlanView[];

/** Jump links (owner 2026-12-12): numbered tiles with a short line each; every line is read from the price file. */
const JUMPS: [string, string, string][] = [
  ["plans", "Plans", `From ${usd(tiers[0].price)}`],
  ["by-length", "By length", `+${usd(pricing.extraLength.price)} per ${pricing.extraLength.perSeconds} sec`],
  ["rush", "Rush", `${tiers[2].name}, ${tiers[2].delivery.toLowerCase()}`],
  ["included", "Included", "vs. studio add-ons"],
  ["cost-per-minute", "Compare", "Cost per minute"],
  ["faq", "FAQs", "Straight answers"],
];

function Jump() {
  return (
    <nav key="jump" aria-label="On this page" data-block="added" className="bg-white">
      <div className={`${WIDE} pt-8 lg:pt-10`}>
        <div className="rounded-[24px] border border-line bg-panel p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-1">
            <p className="flex items-center gap-2.5 font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.14em] text-pink-ink">
              <span aria-hidden className="grid size-6 place-items-center rounded-[7px] bg-pink-ink">
                <Play className="size-3 fill-white text-white" />
              </span>
              Jump straight to it
            </p>
            <p className="hidden text-[14px] text-muted md:block">
              Every plan: <strong className="font-semibold text-ink">editable source files, SRT/VTT caption files + 4K master</strong>
            </p>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 xl:grid-cols-6">
            {JUMPS.map(([id, label, line], i) => (
              <li key={id}>
                <a href={`#${id}`} className="group relative block h-full rounded-[16px] border border-line bg-white p-3.5 transition-colors hover:border-ink sm:p-4">
                  <span className="block font-[family-name:var(--font-display)] text-[13px] font-bold tabular-nums text-pink-ink">{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden className="absolute right-3 top-3 grid size-7 place-items-center rounded-full bg-[var(--color-pink-tint)] text-pink-ink transition-colors group-hover:bg-pink-ink group-hover:text-white">
                    <ArrowDown className="size-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="mt-1 block font-[family-name:var(--font-display)] text-[17px] font-bold leading-tight text-ink">{label}</span>
                  <span className="mt-1 block whitespace-nowrap text-[13px] leading-snug text-muted">{line}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

/**
 * One dark band under the cards (owner 2026-12-12): three notes on the left, the custom quote on the right; stacked on
 * mobile. The claims are read by scripts/check-plan-consistency.ts, so the wording stays as approved.
 */
function PlanNotes() {
  const custom = pricing.custom;
  const items = [
    { icon: Timer, lead: `+${pricing.extraLength.freeSeconds} seconds free`, body: <>Up to {pricing.extraLength.freeSeconds} extra seconds free on every plan.</> },
    {
      icon: Shapes,
      lead: `Motion graphics only, ${usd(-motion.delta)} less`,
      body: (
        <>
          {tiers[0].name} {usd(priceFor("launch", 60, "motion"))}, Growth {usd(priceFor("growth", 60, "motion"))}, Premium {usd(priceFor("premium", 60, "motion"))}.{" "}
          <Link href="/motion-graphics-services/" className="font-semibold text-[var(--color-lemon)] underline underline-offset-4">
            Motion graphics services
          </Link>
        </>
      ),
    },
    { icon: BadgeCheck, lead: "Never extra", body: <>Editable source files, SRT/VTT caption files and 4K master on every plan. Strategy call, ad cutdowns and vertical versions come with Growth and Premium.</> },
  ];
  return (
    <div className="mt-10 grid gap-8 rounded-[24px] bg-ink p-7 text-white sm:p-9 lg:mt-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
      <ul className="grid gap-8 md:grid-cols-3 md:gap-8">
        {items.map((x) => (
          <li key={x.lead}>
            <span aria-hidden className="grid size-10 place-items-center rounded-[12px] bg-white/[0.08]">
              <x.icon className="size-5 text-[var(--color-lemon)]" strokeWidth={2.25} />
            </span>
            <h3 className="mt-4 text-balance font-[family-name:var(--font-display)] !text-[18px] font-bold leading-snug tracking-[-0.01em] !text-white">{x.lead}</h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-white/75">{x.body}</p>
          </li>
        ))}
      </ul>
      <div className="flex flex-col items-start border-t border-white/15 pt-8 lg:max-w-[300px] lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <h3 className="text-balance font-[family-name:var(--font-display)] !text-[22px] font-bold leading-tight tracking-[-0.02em] !text-white">{custom.line}</h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-white/75">{custom.text}</p>
        <a href="#book" className="mt-5 inline-flex min-h-12 items-center whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-6 font-[family-name:var(--font-display)] font-bold text-ink hover:brightness-95">
          {custom.cta} <span aria-hidden className="ml-1.5">→</span>
        </a>
      </div>
    </div>
  );
}

function Plans() {
  const [l, g, p] = tiers;
  return (
    <Section
      key="plans"
      id="plans"
      wide
      eyebrow="Explainer video plans"
      title={<>How much does an explainer video <span>cost?</span></>}
      intro={
        <p>
          A custom 60-second animated explainer video at Magic Motion Studio costs <strong>{usd(l.price)}</strong> on the {l.name} plan, <strong>{usd(g.price)}</strong> on {g.name} and <strong>{usd(p.price)}</strong> on {p.name}. Motion graphics videos cost {usd(-motion.delta)} less on each plan. Each extra {pricing.extraLength.perSeconds} seconds adds {usd(pricing.extraLength.price)}. Every plan includes SRT/VTT captions and source files, and we confirm a fixed price within one business day. In our <Link href="/explainer-video-price-index-2027/" className="font-semibold text-ink underline underline-offset-4">2027 Price Index</Link>, {priceIndex().none} of {priceIndex().total} US studios ({priceIndex().nonePct}%) showed no price on their website.
        </p>
      }
    >
      <PlanCards
        plans={planViews()}
        budgets={pricing.budgets}
        aboveLine="Editable source files on every plan. Social versions included on Growth and Premium. Built for healthcare, SaaS and education teams."
        copy={{ pct: upfrontPct, priceLine: `First ${pricing.baseSeconds} sec, ${extraLine}` }}
      />
      <p className="mx-auto mt-8 max-w-[760px] text-center text-[17px] leading-relaxed text-ink-2">{revisionLine()}</p>
      <PlanNotes />
    </Section>
  );
}

function ByLength() {
  const rows = lengthRows();
  return (
    <Section key="length" id="by-length" tone="panel" title={<>Explainer video cost <span>by length</span></>} intro={<p>Every plan adds {usd(pricing.extraLength.price)} per extra {pricing.extraLength.perSeconds} seconds, pro-rated, and the first {pricing.extraLength.freeSeconds} extra seconds are free. Prices below are 50/50; paying upfront takes {upfrontPct} off.</p>}>
      <SwipeTable className="bg-white">
        <table className="w-full min-w-[560px] border-collapse">
          <caption className="sr-only">Explainer video price by plan and length, USD, 50/50 payment</caption>
          <thead className="bg-ink text-white">
            <tr>
              <th scope="col" className={TH}>Plan</th>
              {lengths.map((l) => (
                <th key={l.seconds} scope="col" className={TH}>{l.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className={`border-t border-line ${r.id === "growth" ? "bg-[var(--color-lemon)]/25" : ""}`}>
                <th scope="row" className={`${TD} text-left font-bold`}>
                  {r.name}
                  {r.note && <span className="block text-[14px] font-normal text-muted">{r.note}</span>}
                </th>
                {r.cells.map((c, i) => (
                  <td key={i} className={`${TD} font-[family-name:var(--font-display)] font-bold`}>{usd(c)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </SwipeTable>
      <p className="mt-4 text-[15px] text-muted">Prices are for 2D animation and motion graphics. Heavy 3D, live action and broadcast rights are quoted separately. Videos over 2 minutes may take longer.</p>
    </Section>
  );
}

function Rush() {
  const [l, g, p] = tiers;
  return (
    <Section key="rush" id="rush" title={<>Rush <span>delivery</span></>} intro={<p><strong>Premium is the fast plan:</strong> about 2 weeks for 60 seconds, with storyboard and subtitles in 2 languages. There is no separate rush fee. It depends on our schedule and is confirmed before payment. Faster than 2 weeks is quoted only when the schedule allows.</p>}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-[24px] border-2 border-line p-6 lg:p-8">
          <p className="font-[family-name:var(--font-display)] text-[19px] font-bold">Standard</p>
          <p className="mt-3 text-[16px] text-ink-2">
            {l.name}: {l.delivery.toLowerCase()}, {usd(l.price)}
            <br />
            {g.name}: {g.delivery.toLowerCase()}, {usd(g.price)}
          </p>
        </div>
        <div className="rounded-[24px] border-2 border-ink bg-[var(--color-lemon)]/30 p-6 lg:p-8">
          <p className="font-[family-name:var(--font-display)] text-[19px] font-bold">Rush: Premium</p>
          <p className="mt-3 text-[16px] text-ink-2">
            {p.delivery}, {usd(p.price)} for 60 seconds ({usd(upfront(p.price))} paid upfront)
          </p>
        </div>
      </div>
    </Section>
  );
}

function Calc() {
  const table = Object.fromEntries(tiers.map((t) => [t.id, Object.fromEntries(lengths.map((l) => [l.seconds, priceFor(t.id, l.seconds)]))]));
  const d: CalcData = {
    plans: planViews(),
    table,
    lengths,
    motionDelta: motion.delta,
    discount: pricing.upfrontDiscount,
    budgets: pricing.budgets,
    calendly: site.calendly,
    days: Object.fromEntries(tiers.map((t) => [t.id, t.deliveryDays])),
  };
  return (
    <Section key="calc" id="calculator" tone="panel" title={<>Estimate your <span>price</span></>} intro={<p>Five quick choices, one price. No email needed to see it; we only ask when you lock it in.</p>}>
      <Calculator d={d} />
    </Section>
  );
}

/** Embeddable price chart (seo-ctr-dec17): SVG and embed code from content/pricing.json via lib/pricingChart.ts. */
function Chart() {
  return (
    <Section key="chart" id="price-chart" title={<>{CHART_TITLE.replace(/ Pricing$/, "")} <span>Pricing</span></>} intro={<p>Our fixed prices at a glance. {chartFootnote()} Free to share with a link back.</p>}>
      <figure className="mx-auto max-w-[560px] overflow-hidden rounded-[24px] border border-line bg-white p-4 sm:p-6">
        <div dangerouslySetInnerHTML={{ __html: pricingChartSvg() }} />
        <figcaption className="sr-only">{CHART_TITLE}, Magic Motion Studio</figcaption>
      </figure>
      <div className="mx-auto max-w-[560px]">
        <EmbedBox code={pricingChartEmbed()} />
      </div>
    </Section>
  );
}

/** Every feature, plan by plan, from the features rows in content/pricing.json (the cards list only what each plan adds). */
function PlanTable() {
  const cell = (v: string | null) =>
    v ? (
      <>
        <span aria-hidden className="font-bold text-pink-ink">✓</span>
        <span className="sr-only">Included</span>
        {v !== "Included" && <span className="ml-1.5">{v.replace(/^Included, /, "").replace(/^\w/, (c) => c.toUpperCase())}</span>}
      </>
    ) : (
      <>
        <span aria-hidden className="text-faint">–</span>
        <span className="sr-only">Not included</span>
      </>
    );
  return (
    <>
      <h3 className="mb-4 font-[family-name:var(--font-display)] !text-[22px] font-bold">Every feature, plan by plan</h3>
      <SwipeTable>
        <table className="w-full min-w-[560px] border-collapse">
          <thead className="bg-panel">
            <tr>
              <th scope="col" className={TH}>Feature</th>
              {tiers.map((t) => (
                <th key={t.id} scope="col" className={`${TH} text-center`}>{t.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pricing.features.map((f) => (
              <tr key={f.label} className="border-t border-line">
                <th scope="row" className={`${TD} text-left font-semibold`}>{f.label}</th>
                {tiers.map((t) => (
                  <td key={t.id} className={`${TD} text-center`}>{cell((f as Record<string, string | null>)[t.id] ?? null)}</td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-line">
              <th scope="row" className={`${TD} text-left font-semibold`}>Revision rounds per stage</th>
              {tiers.map((t) => (
                <td key={t.id} className={`${TD} text-center`}>{t.revisions}</td>
              ))}
            </tr>
            <tr className="border-t border-line">
              <th scope="row" className={`${TD} text-left font-semibold`}>Delivery for 60 sec</th>
              {tiers.map((t) => (
                <td key={t.id} className={`${TD} text-center`}>{t.delivery}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </SwipeTable>
    </>
  );
}

function Included() {
  const rows: [string, string][] = [
    ["Scriptwriting", "Included with Growth and Premium"],
    ["Storyboard", "Included"],
    ["Professional voiceover", "Included"],
    ["Music and sound design", "Included"],
    ["4K master", "Included"],
    ["Editable source files", "Included"],
    ["SRT/VTT caption files", "Included"],
    ["Social cutdowns and aspect ratios", "Included with Growth and Premium"],
    ["Rush delivery", "Premium plan, published price"],
  ];
  return (
    <Section key="included" id="included" title={<>What&apos;s <span>included</span></>} intro={<p>What other studios often bill as an extra, compared with what you get here.</p>}>
      <PlanTable />
      <h3 className="mb-4 mt-12 font-[family-name:var(--font-display)] !text-[22px] font-bold">Often billed as an extra elsewhere</h3>
      <div className="overflow-x-auto rounded-[20px] border-2 border-line">
        <table className="w-full border-collapse">
          <thead className="bg-panel">
            <tr>
              <th scope="col" className={TH}>Often billed as an extra elsewhere</th>
              <th scope="col" className={TH}>At Magic Motion Studio</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([a, b]) => (
              <tr key={a} className="border-t border-line">
                <th scope="row" className={`${TD} text-left font-semibold`}>{a}</th>
                <td className={TD}>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

/** Cost per finished minute (owner 2026-12-27): every figure is a plan price from the by-length table divided by its minutes. */
function PerMinute() {
  const rows = lengthRows();
  const perMin = (price: number, seconds: number) => usd(Math.round(price / (seconds / 60)));
  const last = lengths[lengths.length - 1];
  const low = Math.round(priceFor("launch", last.seconds) / (last.seconds / 60));
  const high = priceFor("premium", pricing.baseSeconds);
  const idx = priceIndex();
  return (
    <Section
      key="perMinute"
      id="cost-per-minute"
      tone="panel"
      title={<>Explainer video cost <span>per minute</span></>}
      intro={
        <p>
          Our explainer videos cost <strong>{usd(low)} to {usd(high)} per finished minute</strong>. Longer videos cost less per minute: a {last.seconds / 60}-minute video on {rows[0].name} works out to {usd(low)} a minute, while a 60-second Premium video is {usd(high)}. Pay upfront and you save {upfrontPct}. The table shows the price per minute for every plan and length.
        </p>
      }
    >
      <SwipeTable className="bg-white">
        <table className="w-full min-w-[560px] border-collapse">
          <caption className="sr-only">Explainer video price per finished minute by plan and length, USD, 50/50 payment</caption>
          <thead className="bg-ink text-white">
            <tr>
              <th scope="col" className={TH}>Plan</th>
              {lengths.map((l) => (
                <th key={l.seconds} scope="col" className={TH}>{l.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className={`border-t border-line ${r.id === "growth" ? "bg-[var(--color-lemon)]/25" : ""}`}>
                <th scope="row" className={`${TD} text-left font-bold`}>{r.name}</th>
                {r.cells.map((c, i) => (
                  <td key={i} className={`${TD} font-[family-name:var(--font-display)] font-bold`}>{perMin(c, lengths[i].seconds)}/min</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </SwipeTable>
      <p className="mt-4 text-[15px] text-muted">Each figure is the plan price for that length divided by its minutes, 50/50 payment. Paying upfront takes {upfrontPct} off.</p>
      <div className="mt-8 grid max-w-[760px] gap-4 text-[17px] leading-relaxed text-ink-2">
        <p>
          <strong className="text-ink">Why do longer videos cost less per minute?</strong> Some work happens once, however long the video is: planning, the script outline, and the art style and characters. After that, each extra {pricing.extraLength.perSeconds} seconds adds {usd(pricing.extraLength.price)} for more animation and voiceover, so the price per minute goes down.
        </p>
        <p>
          In our <Link href="/explainer-video-price-index-2027/" className="font-semibold text-ink underline underline-offset-4">2027 Price Index</Link> of {idx.total} US studios, the median published starting price for a 60-second video was {usd(idx.median)}, and {idx.none} of {idx.total} ({idx.nonePct}%) showed no price at all.
        </p>
        <p>
          Pricing a style other than an explainer? Start with our guide <Link href="/animation-video-cost/" className="font-semibold text-ink underline underline-offset-4">comparing 2D, 3D, motion graphics and whiteboard animation costs</Link>.{aiLaunch ? <> Looking for AI spots or commercials? See our <Link href="/ai-video-cost/" className="font-semibold text-ink underline underline-offset-4">AI video pricing</Link>.</> : null}
        </p>
      </div>
    </Section>
  );
}

/** Live case studies, healthcare and SaaS first (owner prompt 2026-12-12). Facts are the case studies' own quick facts. */
function Proof() {
  const rank = (w: Work) => (w.industry === "healthcare" ? 0 : w.industry === "saas" ? 1 : 2);
  const works = allWork()
    .filter((w) => w.layout === "standard")
    .sort((a, b) => rank(a) - rank(b));
  if (!works.length) return null;
  return (
    <Section key="proof" id="projects" title={<>Recent <span>projects</span></>} intro={<p>A low price raises a fair question: is the quality good? Here is recent work, with the length and style of each video.</p>}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {works.map((w) => {
          const f = w.standard!.films[0];
          const q = w.standard!.quickFacts as Record<string, string>;
          return (
            <li key={w.slug}>
              <Link href={w.path} className="group flex h-full flex-col overflow-hidden rounded-[24px] border-2 border-line bg-white transition hover:border-ink">
                {/* eslint-disable-next-line @next/next/no-img-element -- case-study poster, fixed size, lazy */}
                <img src={standardSmSrc(w, f.poster)} alt="" width={640} height={360} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
                <span className="flex flex-1 flex-col p-5">
                  <span className="font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.06em] text-pink-ink">{q.industry}</span>
                  <span className="mt-1.5 font-[family-name:var(--font-display)] text-[19px] font-bold leading-snug text-ink">{w.client || w.title}</span>
                  <span className="mt-3 grid gap-1 text-[15px] text-ink-2">
                    <span>
                      <strong className="text-ink">Length:</strong> {q.length}
                    </span>
                    <span>
                      <strong className="text-ink">Style:</strong> {q.style}
                    </span>
                  </span>
                  <span className="mt-auto pt-4 font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink">
                    Read the case study <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

function Concerns() {
  return (
    <Section key="concerns" id="concerns" tone="panel" title={<>Common <span>concerns</span></>}>
      <div className="overflow-x-auto rounded-[20px] border-2 border-line bg-white">
        <table className="w-full border-collapse">
          <thead className="bg-ink text-white">
            <tr>
              <th scope="col" className={TH}>The concern</th>
              <th scope="col" className={TH}>How it works at Magic Motion Studio</th>
            </tr>
          </thead>
          <tbody>
            {pricingConcerns().map(([c, a]) => (
              <tr key={c} className="border-t border-line">
                <th scope="row" className={`${TD} w-[34%] text-left font-semibold`}>{c}</th>
                <td className={TD}>{a}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

function Owner() {
  return (
    <section key="owner" aria-labelledby="owner-h" data-block="added" className="border-t border-line bg-white">
      <div className={`${WRAP} flex flex-col gap-2 py-10 sm:flex-row sm:items-center sm:justify-between`}>
        <h2 id="owner-h" className="!text-[22px] !tracking-[-0.02em]">
          Who&apos;s behind this page
        </h2>
        <p className="text-[16px] text-ink-2">
          Prices set by <strong className="text-ink">{pricing.owner.name}</strong>, {pricing.owner.role}, Magic Motion Studio. Prices last updated{" "}
          <time dateTime={pricing.updated}>{updatedLabel()}</time>. {multiPct} off 3+ videos ordered together.
        </p>
      </div>
    </section>
  );
}

/** Blocks, hero answer and price line handed to LiveServiceTemplate for the pricing page. */
export function pricingExtras() {
  return {
    heroLeadHtml: heroAnswerHtml(),
    priceLine: bestFitLine(),
    blocks: {
      jump: <Jump key="jump" />,
      pricing: <Plans key="pricing" />,
      length: <ByLength key="length" />,
      rush: <Rush key="rush" />,
      calc: <Calc key="calc" />,
      chart: <Chart key="chart" />,
      included: <Included key="included" />,
      perMinute: <PerMinute key="perMinute" />,
      proof: <Proof key="proof" />,
      concerns: <Concerns key="concerns" />,
      owner: <Owner key="owner" />,
    } as Record<string, React.ReactNode>,
  };
}

/** Pricing page structured data: the live plan Service nodes give way to one OfferCatalog from pricing.json. */
export function pricingSchema<T extends { "@graph"?: unknown[] } | null>(schema: T, url: string): T {
  if (!schema?.["@graph"]) return schema;
  const graph = (schema["@graph"] as Record<string, unknown>[]).filter((n) => !(n["@type"] === "Service" && /#(standard|pro)$/.test(String(n["@id"]))) && n["@type"] !== "Service");
  graph.push({
    "@type": "Service",
    "@id": `${url}#service`,
    name: "Animated explainer video production",
    serviceType: "Animated explainer video production",
    url,
    provider: { "@id": "https://magicmotionstudio.com/#organization" },
    areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "Country", name: "Australia" }],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      "@id": `${url}#plans`,
      name: "Explainer video plans",
      itemListElement: tiers.map((t) => ({
        "@type": "Offer",
        name: `${t.name} plan`,
        description: `${t.subtitle}. One 60-second animated explainer, ${t.delivery.toLowerCase()}, ${t.revisions} revision rounds per stage, SRT/VTT caption files, editable source files. ${extraLine}. Pay upfront: ${usd(upfront(t.price))}.`,
        price: t.price,
        priceCurrency: "USD",
        url: `${url}#plans`,
        availability: "https://schema.org/InStock",
        itemOffered: { "@type": "Service", name: `${t.name} explainer video plan` },
      })),
    },
  });
  return { ...schema, "@graph": graph };
}
