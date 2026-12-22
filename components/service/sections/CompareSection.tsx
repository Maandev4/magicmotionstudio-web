import * as cheerio from "cheerio";
import type { Block } from "@/lib/liveSections";
import { EstimateButton } from "@/components/EstimateQuiz";
import { ClampText, CompareToggle, MobileMore, RowsToggle } from "./Mobile";
import { Callouts, Extras, SectionHead } from "./ContentSection";
import { CardGrid, type IconName } from "./Corporate";

/**
 * "Why choose us" layout for the live-content variant (owner brief 2026-11-18, /saas-explainer-video/).
 * Layout only: the live heading, comparison <table>, reason cards and links render word for word.
 * The table stays a real <table>; under md each row restyles into a stacked card with CSS (no duplicate list).
 */
const EYEBROW = "font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink";

type Cell = { html: string; text: string };

function parseTable(html: string) {
  const $ = cheerio.load(html, null, false);
  const head = $("thead th").map((_, th) => $(th).text().trim()).get();
  const rows = $("tbody tr")
    .map((_, tr) => [$(tr).children("td").map((_, td): Cell => ({ html: ($(td).children("span").length === 1 && $(td).children().length === 1 ? $(td).children("span").html() : $(td).html()) ?? "", text: $(td).text().trim() })).get()])
    .get() as Cell[][];
  return { head, rows };
}

/** H2 from the live text with the accent moved to `accent` (same words, only the styled word changes). */
function accentH2(h2Html: string, accent?: string) {
  const text = cheerio.load(h2Html, null, false).root().text().replace(/\s+/g, " ").trim();
  const i = accent ? text.indexOf(accent) : -1;
  if (i < 0) return <h2 className="max-w-[24ch]" dangerouslySetInnerHTML={{ __html: h2Html }} />;
  return (
    <h2 className="max-w-[24ch]">
      {text.slice(0, i)}
      <span className="font-serif !font-normal text-pink">{accent}</span>
      {text.slice(i + accent!.length)}
    </h2>
  );
}

const Check = () => (
  <span aria-hidden className="mr-2.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] text-[12px] font-bold text-ink ring-1 ring-ink/15">
    ✓
  </span>
);
const Dot = () => <span aria-hidden className="mr-2.5 inline-block h-[2px] w-3 shrink-0 rounded-full bg-[#9a98a3]" />;

export function CompareSection({ b, accent, label, button = true, noTop, tone = "white", intro, rows, reasonIcons, wideCard }: { /** Intro display (SectionHead modes). */ intro?: "sentence" | "clamp"; /** Table rows visible before "Show full comparison" (all rows stay in the HTML). */ rows?: number; /** Reason cards as a compact 3-column icon grid. */ reasonIcons?: IconName[]; /** Render a single card full-width instead of 1/3 width. */ wideCard?: boolean; b: Block; accent?: string; label: string; /** Section background (page config). */ tone?: "white" | "panel" | "ink"; /** Only the last comparison/reasons block on a page carries the button. */ button?: boolean; /** Heading shown in an accordion summary. */ noTop?: boolean }) {
  const t = b.tableHtml ? parseTable(b.tableHtml) : null;
  return (
    <section data-block="live" data-live={label} className={tone === "panel" ? "bg-panel" : "bg-white"}>
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 lg:py-20">
        {!noTop && b.head?.eyebrow && <p className={EYEBROW}>{b.head.eyebrow}</p>}
        {!noTop && <div className="mt-2">{b.head && accentH2(b.head.h2Html, accent)}</div>}
        {intro && b.head ? (
          <SectionHead h={b.head} noTop noLinks intro={intro} />
        ) : (
          <>
            {b.head?.introHtml.map((p, i) => (
              <p key={i} className="prose-live mt-5 max-w-[760px] text-[20px] leading-relaxed text-ink-2 [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4" dangerouslySetInnerHTML={{ __html: p }} />
            ))}
            {b.head && <Callouts items={b.head.callouts} />}
          </>
        )}
        <Extras items={b.extraHtml} />
        {t && (
          <CompareToggle>
          <RowsToggle rows={rows} total={t.rows.length}>
          {/* Glass panel (owner 2026-12-03): frosted table over soft lemon/pink glows. */}
          <div className="relative mt-12">
          <div className="relative rounded-[24px] border border-white/80 bg-white/45 shadow-[0_20px_60px_rgb(13_13_30/0.10)] backdrop-blur-xl">
          <table className="svc-compare relative w-full border-separate border-spacing-0 text-left text-[16px]">
            <thead>
              <tr>
                {t.head.map((h, i) => (
                  <th key={h} scope="col" className={`border-b border-white/70 px-5 py-4 font-[family-name:var(--font-display)] text-[15px] font-bold ${i === 0 ? "rounded-tl-[24px] border-l bg-white/70 text-ink backdrop-blur-xl" : ""} ${i === 1 ? "bg-[var(--color-lemon)] text-ink" : ""} ${i > 1 ? "bg-white/70 text-ink-2 backdrop-blur-xl" : ""} ${i === t.head.length - 1 ? "rounded-tr-[24px] border-r" : ""} border-t`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, ci) => {
                    const last = ri === t.rows.length - 1;
                    const edge = `${ci === 0 ? "border-l" : ""} ${ci === r.length - 1 ? "border-r" : ""} ${last && ci === 0 ? "rounded-bl-[24px]" : ""} ${last && ci === r.length - 1 ? "rounded-br-[24px]" : ""}`;
                    if (ci === 0)
                      return (
                        <th key={ci} scope="row" className={`h-16 border-b border-white/70 px-5 font-[family-name:var(--font-display)] font-bold text-ink ${edge}`}>
                          {/<[a-z]/i.test(c.html) ? <span className="[&_div]:mt-1 [&_div]:text-[13px] [&_div]:font-medium [&_div]:text-muted" dangerouslySetInnerHTML={{ __html: c.html }} /> : c.text}
                        </th>
                      );
                    return (
                      <td key={ci} data-label={t.head[ci]} className={`h-16 border-b border-white/70 px-5 ${ci === 1 ? "bg-[rgb(255_242_89/0.18)] font-semibold text-ink" : "text-ink-2"} ${edge}`}>
                        <span className="flex items-center">
                          {ci === 1 ? <Check /> : <Dot />}
                          <span className="[&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4" dangerouslySetInnerHTML={{ __html: c.html }} />
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          </div>
          </RowsToggle>
          </CompareToggle>
        )}

        {b.cards.length > 0 && reasonIcons && <CardGrid b={b} icons={reasonIcons} cols={3} label={`${label}-reasons`} oneLine />}
        {b.cards.length > 0 && !reasonIcons && (
          <div className="mt-14">
            <MobileMore initial={3} more="Show 3 more" less="Show fewer" className={wideCard && b.cards.length === 1 ? "grid grid-cols-1" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"} itemClassName={`group flex flex-col rounded-[24px] border border-line ${wideCard && b.cards.length === 1 ? "bg-panel p-8 lg:p-10" : "bg-white p-8 transition duration-200 hover:-translate-y-1 hover:border-ink motion-reduce:transition-none motion-reduce:hover:translate-y-0"}`}>
              {b.cards.map((c) => (
                <div key={c.h3} className="contents">
                  {c.label && (
                    <p className="-ml-3 self-start rounded-full px-3 py-1.5 font-serif text-[26px] leading-none text-pink transition-colors group-hover:bg-ink group-hover:text-[var(--color-lemon)] motion-reduce:transition-none">
                      {c.label}
                    </p>
                  )}
                  <h3 className="mt-4 font-[family-name:var(--font-display)] !text-[24px] !font-black !leading-[1.15] !tracking-[-0.02em] text-ink">{c.h3}</h3>
                  {/* Body 17px / 1.6, max 6 lines visible; the rest behind "Read more" (stays in the HTML). */}
                  <ClampText lines={6} lineHeight={27.2} className="mt-3">
                    {c.bodyHtml.map((p, i) => (
                      <p key={i} className="prose-live text-[17px] leading-[1.6] text-ink-2 [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-pink-ink" dangerouslySetInnerHTML={{ __html: p }} />
                    ))}
                  </ClampText>
                  {c.notes.map((n) => (
                    <p key={n.label} className="mt-3 text-[15px] leading-snug text-ink-2">
                      <strong className="font-semibold text-ink">{n.label}</strong> {n.text}
                    </p>
                  ))}
                  {c.tags.length > 0 && (
                    <ul className="mt-auto flex flex-wrap gap-2 border-t border-line pt-5">
                      {c.tags.map((t) => (
                        <li key={t} className="rounded-full border border-line-3 px-3 py-1 text-[13px] font-medium text-ink-2">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </MobileMore>
          </div>
        )}

        {/* Parts some live comparison sections also carry (anime pages, 2026-11-20): shown only when present. */}
        {b.stats.length > 0 && (
          <div className="mt-12">
            {b.statsTitle && <p className={`${EYEBROW} mb-4 text-ink-2`}>{b.statsTitle}</p>}
            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {b.stats.map((x) => (
                <div key={x.value + x.label} className="flex flex-col-reverse rounded-[20px] border border-line bg-white p-5">
                  <dt className="mt-2 text-[15px] leading-snug text-ink-2">
                    {x.label}
                    {x.sourceHtml && <span className="mt-2 block text-[13px] text-muted" dangerouslySetInnerHTML={{ __html: x.sourceHtml }} />}
                  </dt>
                  <dd className="font-[family-name:var(--font-display)] text-[34px] font-black leading-none tracking-[-0.03em] text-ink">{x.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        {b.features.length > 0 && (
          <div className="mt-12">
            {b.featuresTitle && <p className={`${EYEBROW} mb-4 text-ink-2`}>{b.featuresTitle}</p>}
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {b.features.map((x) => (
                <li key={x.title} className="rounded-[24px] border border-line bg-white p-6">
                  <p className="font-[family-name:var(--font-display)] text-[19px] font-bold leading-snug text-ink">{x.title}</p>
                  <p className="prose-live mt-2 text-[16px] leading-relaxed text-ink-2 [&_a]:underline [&_a]:underline-offset-4" dangerouslySetInnerHTML={{ __html: x.textHtml }} />
                </li>
              ))}
            </ul>
          </div>
        )}
        {b.ticks.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-2.5">
            {b.ticks.map((t) => (
              <li key={t} className="rounded-full bg-[var(--color-lemon)] px-4 py-2 text-[15px] font-semibold text-ink [&_a]:underline" dangerouslySetInnerHTML={{ __html: t }} />
            ))}
          </ul>
        )}

        {b.links.length > 0 && (
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {b.links.map((l, i) => (
              <a key={`${l.href}${l.text}${i}`} href={l.href} className="inline-flex min-h-11 items-center font-[family-name:var(--font-display)] font-bold text-ink underline underline-offset-4">
                {l.text}
              </a>
            ))}
          </p>
        )}

        {button && <div data-block="added" className="mt-12 flex justify-center">
          <EstimateButton location="service-why" className="inline-flex min-h-14 items-center justify-center rounded-full bg-[var(--color-lemon)] px-8 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
            Get a price in 24h
          </EstimateButton>
        </div>}
      </div>
    </section>
  );
}
