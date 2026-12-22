import { SwipeTable } from "@/components/pricing/SwipeTable";
import { fixHeadingOrder, liveHtml, responsiveLive, ytFacade } from "@/lib/render";
import { blockPieces, covers, type Block, type Head, parseCompareGrid, parseComparePanels, parseCtaOnly, parseGuideSection, parseLongForm, parseArticleAside, parseTileCards, parseTableStack, tableGrid, parsePackageCards, parseIconCards, parseStatsMosaic, parseAreaChips, parseBuyerGuide, parseLivePlans, parseChapter, parseBeforeAfter, parseFounder } from "@/lib/liveSections";
import { StatsMosaic } from "@/components/service/sections/StatsMosaic";
import { FeatureCards, QuoteCard } from "@/components/service/sections/FeatureCards";
import { CompareCards } from "@/components/service/sections/CompareCards";
import { CompareTable } from "@/components/service/sections/CompareTable";
import { ArticleAsideBlock, GuideBlock, LongFormBlock, Prose, TableStackBlock } from "@/components/service/sections/GuideSection";
import { PackageCards } from "@/components/service/sections/PackageCards";
import { TileCardsBlock } from "@/components/service/sections/TileCards";
import { BuyerGuideBlock } from "@/components/service/sections/BuyerGuide";
import { LivePlansBlock } from "@/components/service/sections/LivePlans";
import { ChapterBlock } from "@/components/service/sections/Chapter";
import { FounderBlock } from "@/components/service/sections/Founder";
import { CompareChanges } from "@/components/service/sections/CompareChanges";
import { EstimateButton } from "@/components/EstimateQuiz";
import { ClampText, MobileMore } from "./Mobile";
import { EmojiIcon, hasIcon } from "./icons";
import { ICONS, type IconName } from "./Corporate";
import { Scroller } from "@/components/service/Scroller";
import { WRAP, SECTION_LG as SECTION, EYEBROW, H2_LIVE as H2 } from "./ui";

/**
 * Content section for live copy: heading (eyebrow, H2, intro, links), optional aside (stats, numbered list, timeline),
 * table, card grid (use cases / reasons / project cards) and stand-alone links.
 * If the parsed pieces do not contain every live word, the section renders raw in template styling (never dropped).
 */
export const textOf = (h: Head | null) => (h ? [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text])] : []);

/** Leftover live text in template styling (safety net: every word stays, never raw markup). */
/** "<strong>Most studios</strong>Adobe Animate…": a bold label and its line. */
const LABELLED = /^\s*<strong>([^<]{1,40})<\/strong>\s*([\s\S]+)$/;

export function Extras({ items, dark, className = "mt-8", more }: { items: string[]; dark?: boolean; className?: string; /** First sentence visible, the rest behind Read more (owner 2026-12-03). */ more?: boolean }) {
  if (!items.length) return null;
  const m = more && !LABELLED.test(items[0]) && !/^\s*<(span|a)\b/.test(items[0]) ? items[0].match(/^([\s\S]*?[.!?])\s+(?=[A-Z<])([\s\S]*)$/) : null;
  if (m)
    return (
      <div className={`${className} max-w-[72ch]`}>
        <p className={`prose-live text-[17px] leading-relaxed [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/80 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2 [&_strong]:text-ink"}`} dangerouslySetInnerHTML={{ __html: m[1] }} />
        <details className="group/rm mt-1">
          <summary className={`inline-flex min-h-11 cursor-pointer list-none items-center font-[family-name:var(--font-display)] text-[15px] font-bold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden ${dark ? "text-[var(--color-lemon)]" : "text-ink"}`}>
            <span className="group-open/rm:hidden">Read more</span>
            <span className="hidden group-open/rm:inline">Show less</span>
          </summary>
          <Extras items={[m[2], ...items.slice(1)]} dark={dark} className="mt-2" />
        </details>
      </div>
    );
  // Three or more lines in a row under the same bold label ("Most studios", 2D page) read as one labelled list,
  // not a column of run-together lines (owner, 2026-12-01). Every word stays.
  const groups: (string | { label: string; lines: string[] })[] = [];
  for (const x of items) {
    const m = x.match(LABELLED);
    const last = groups[groups.length - 1];
    if (m && typeof last === "object" && last.label === m[1].trim()) last.lines.push(m[2]);
    else if (m) groups.push({ label: m[1].trim(), lines: [m[2]] });
    else groups.push(x);
  }
  const flat = groups.flatMap((g) => (typeof g === "object" && g.lines.length < 3 ? g.lines.map((l) => `<strong>${g.label}</strong> ${l}`) : [g]));
  const hasBox = flat.some((x) => typeof x === "object");
  const boxItems = hasBox ? flat.filter((x) => typeof x === "object") as { label: string; lines: string[] }[] : [];
  const restItems = hasBox ? flat.filter((x) => typeof x !== "object") as string[] : [];
  if (hasBox && boxItems.length === 1 && restItems.length > 0 && restItems.every((s) => LABELLED.test(s))) {
    return (
      <div className={`${className} grid gap-5 lg:grid-cols-2`}>
        {boxItems.map((x, i) => (
          <div key={i} className={`rounded-[24px] border-2 p-6 ${dark ? "border-white/20 bg-white/[0.04]" : "border-line-2 bg-white"}`}>
            <p className={`font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.1em] ${dark ? "text-white/60" : "text-ink-2"}`}>{x.label}</p>
            <ul className="mt-3 flex flex-col gap-2.5">
              {x.lines.map((l, j) => (
                <li key={j} className={`flex gap-2.5 text-[16px] leading-snug ${dark ? "text-white/80" : "text-ink-2"}`}>
                  <span aria-hidden className={dark ? "text-white/40" : "text-faint"}>–</span>
                  <span dangerouslySetInnerHTML={{ __html: l }} />
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className={`flex flex-col justify-center gap-4 rounded-[24px] border-2 p-6 ${dark ? "border-white/20 bg-white/[0.06]" : "border-ink bg-ink text-white"}`}>
          {restItems.map((x, i) => (
            <p key={i} className={`prose-live text-[16px] leading-relaxed [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/85 [&_a]:text-[var(--color-lemon)] [&_strong]:text-[var(--color-lemon)]" : "text-white/85 [&_a]:text-[var(--color-lemon)] [&_strong]:block [&_strong]:font-[family-name:var(--font-display)] [&_strong]:text-[13px] [&_strong]:uppercase [&_strong]:tracking-[0.08em] [&_strong]:text-[var(--color-lemon)]"}`} dangerouslySetInnerHTML={{ __html: x }} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className={`${className} flex max-w-[72ch] flex-col gap-3`}>
      {flat.map((x, i) =>
        typeof x === "object" ? (
          <div key={i} className={`rounded-[20px] border-2 p-5 ${dark ? "border-white/20" : "border-line-2 bg-panel"}`}>
            <p className={`font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.1em] ${dark ? "text-white/60" : "text-ink-2"}`}>{x.label}</p>
            <ul className="mt-3 flex flex-col gap-2">
              {x.lines.map((l, j) => (
                <li key={j} className={`flex gap-2.5 text-[16px] leading-snug ${dark ? "text-white/80" : "text-ink-2"}`}>
                  <span aria-hidden className={dark ? "text-white/40" : "text-faint"}>–</span>
                  <span dangerouslySetInnerHTML={{ __html: l }} />
                </li>
              ))}
            </ul>
          </div>
        ) :
        // A line that is only short spans ("Sentai Filmworks (Houston)", "San Japan" … with no separators, anime city
        // pages, rollout batch C) shows as a row of chips.
        /^(\s*<span>[^<]{1,60}<\/span>\s*){2,}$/.test(x) ? (
          <ul key={i} className="flex flex-wrap gap-2">
            {[...x.matchAll(/<span>([^<]{1,60})<\/span>/g)].map((m, j) => (
              <li key={j} className={`rounded-full px-4 py-1.5 text-[15px] font-semibold ${dark ? "bg-white/10 text-white" : "bg-panel text-ink"}`} dangerouslySetInnerHTML={{ __html: m[1] }} />
            ))}
          </ul>
        ) :
        // A line that is only links ("Los Angeles", "New York" … with no separators) shows as a row of link chips.
        /^(\s*<a [^>]*>[^<]*<\/a>\s*){2,}$/.test(x) ? (
          <p key={i} className={`flex flex-wrap gap-2 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:rounded-full [&_a]:border [&_a]:px-4 [&_a]:text-[15px] [&_a]:font-semibold ${dark ? "[&_a]:border-white/30 [&_a]:text-white hover:[&_a]:border-white" : "[&_a]:border-line-3 [&_a]:text-ink hover:[&_a]:border-ink"}`} dangerouslySetInnerHTML={{ __html: x }} />
        ) : /^<h3>[\s\S]*<\/h3>$/.test(x) ? (
          <h3 key={i} className={`mt-2 font-[family-name:var(--font-display)] text-[19px] font-bold ${dark ? "text-white" : "text-ink"}`} dangerouslySetInnerHTML={{ __html: x.slice(4, -5) }} />
        ) : (
          <p key={i} className={`prose-live text-[17px] leading-relaxed [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/80 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2 [&_strong]:text-ink"}`} dangerouslySetInnerHTML={{ __html: x }} />
        ),
      )}
    </div>
  );
}

/** Answer box, e.g. "Quick Answer": a short direct answer under the heading. */
export function Callouts({ items, dark }: { items: Head["callouts"]; dark?: boolean }) {
  if (!items.length) return null;
  return (
    <div className="mt-6 flex flex-col gap-3">
      {items.map((c) => (
        <div key={c.text.slice(0, 30)} className={`max-w-[760px] rounded-[20px] border-l-4 border-[var(--color-lemon)] p-5 lg:p-6 ${dark ? "bg-white/5" : "bg-[rgb(255_242_89/0.18)]"}`}>
          <p className={`font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.1em] ${dark ? "text-[var(--color-lemon)]" : "text-ink"}`}>{c.label}</p>
          <p className={`mt-2 text-[17px] leading-relaxed ${dark ? "text-white" : "text-ink"}`}>{c.text}</p>
        </div>
      ))}
    </div>
  );
}

export function SectionHead({ h, dark, center: centerProp, noLinks, lead, split, noTop, intro: introMode, calloutSide }: { /** lg+: callouts (Quick answer) in a column beside the heading and intro (owner 2026-12-03). */ calloutSide?: boolean; /** Intro display (page config, owner 2026-12-03): "sentence" = first sentence visible, the rest behind Read more; "clamp" = 3 lines + Read more. All words stay in the HTML. */ intro?: "sentence" | "clamp"; h: Head; dark?: boolean; center?: boolean; noLinks?: boolean; /** First intro paragraph as a 20px lead. */ lead?: boolean; /** lg+: eyebrow + H2 left, intro right (card-grid sections). */ split?: boolean; /** Eyebrow and H2 shown elsewhere (accordion summary): left out here. */ noTop?: boolean }) {
  // Section intros are left-aligned (DESIGN-LOCK site-wide rule, owner 2026-12-03); centred only when asked for.
  const center = centerProp ?? false;
  const isLead = Boolean(lead && !(introMode && h.introHtml.length));
  const pCls = (i: number) => `prose-live ${split ? "lg:mt-0" : ""} mt-4 max-w-[66ch] leading-relaxed ${center ? "mx-auto" : ""} [&_a]:underline [&_a]:underline-offset-4 ${
    isLead && i === 0 ? `text-[19px] lg:text-[21px] ${dark ? "text-white" : "text-ink"}` : `text-[18px] ${dark ? "text-white/80" : "text-ink-2"}`
  } ${dark ? "[&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "[&_strong]:text-ink"}`;
  const sentenceSplit = (() => {
    if (introMode !== "sentence" || !h.introHtml.length) return null;
    const m = h.introHtml[0].match(/^([\s\S]*?[.!?])\s+(?=[A-Z<])([\s\S]*)$/);
    return m ? { first: m[1], rest: [m[2], ...h.introHtml.slice(1)] } : { first: h.introHtml[0], rest: h.introHtml.slice(1) };
  })();
  const introAlt =
    introMode === "clamp" ? (
      <ClampText lines={3} lineHeight={29.25} dark={dark} className="mt-4">
        {h.introHtml.map((p, i) => (
          <p key={i} className={`${pCls(1)} ${i === 0 ? "!mt-0" : ""}`} dangerouslySetInnerHTML={{ __html: p }} />
        ))}
      </ClampText>
    ) : sentenceSplit ? (
      <>
        <p className={pCls(1)} dangerouslySetInnerHTML={{ __html: sentenceSplit.first }} />
        {sentenceSplit.rest.length > 0 && (
          <details className="group/rm mt-1">
            <summary className={`inline-flex min-h-11 cursor-pointer list-none items-center font-[family-name:var(--font-display)] text-[15px] font-bold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden ${dark ? "text-[var(--color-lemon)]" : "text-ink"}`}>
              <span className="group-open/rm:hidden">Read more</span>
              <span className="hidden group-open/rm:inline">Show less</span>
            </summary>
            {sentenceSplit.rest.map((p, i) => (
              <p key={i} className={`${pCls(1)} ${i === 0 ? "!mt-1" : ""}`} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </details>
        )}
      </>
    ) : null;
  const intro = introAlt ?? h.introHtml.map((p, i) => (
    <p
      key={i}
      className={`prose-live ${split ? "lg:mt-0" : ""} mt-4 max-w-[66ch] leading-relaxed ${center ? "mx-auto" : ""} [&_a]:underline [&_a]:underline-offset-4 ${
        lead && i === 0 ? `text-[19px] lg:text-[21px] ${dark ? "text-white" : "text-ink"}` : `text-[18px] ${dark ? "text-white/80" : "text-ink-2"}`
      } ${dark ? "[&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "[&_strong]:text-ink"}`}
      dangerouslySetInnerHTML={{ __html: p }}
    />
  ));
  const top = noTop ? null : (
    <>
      {h.eyebrow && <p data-head-eyebrow className={`${EYEBROW} ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{h.eyebrow}</p>}
      <h2
        data-head-h2
        className={`${H2} mt-2 ${center ? "mx-auto" : ""} ${dark ? "text-white [&_span]:text-[var(--color-lemon)]" : "[&_span]:text-pink"}`}
        dangerouslySetInnerHTML={{ __html: h.h2Html }}
      />
    </>
  );
  return (
    <div className={center ? "mx-auto text-center" : ""}>
      {calloutSide && h.callouts.length ? (
        <div className="grid gap-x-16 gap-y-2 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-end">
          <div>
            {top}
            {intro}
          </div>
          <div className="[&>div]:mt-6 lg:[&>div]:mt-0 [&>div>div]:border [&>div>div]:border-l-4 [&>div>div]:border-white/15 [&>div>div]:!border-l-[var(--color-lemon)] [&>div>div]:backdrop-blur-xl">
            <Callouts items={h.callouts} dark={dark} />
          </div>
        </div>
      ) : split ? (
        <div className="grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>{top}</div>
          <div>{intro}</div>
        </div>
      ) : (
        <>
          {top}
          {intro}
        </>
      )}
      {!(calloutSide && h.callouts.length) && <Callouts items={h.callouts} dark={dark} />}
      {!noLinks && h.links.length > 0 && (
        <p className={`mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center ${center ? "justify-center" : ""}`}>
          {h.links.map((l, i) => (
            <a
              key={`${l.href}${l.text}${i}`}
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

export function Links({ links, dark }: { links: { href: string; text: string }[]; dark?: boolean }) {
  if (!links.length) return null;
  return (
    <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
      {links.map((l, i) => (
        <a key={`${l.href}${l.text}${i}`} href={l.href} className={`inline-flex min-h-11 items-center font-[family-name:var(--font-display)] font-bold underline underline-offset-4 ${dark ? "text-white hover:text-[var(--color-lemon)]" : "text-ink hover:text-pink-ink"}`}>
          {l.text}
        </a>
      ))}
    </p>
  );
}

/** Raw fallback: the live section as imported, in template spacing. Never loses text. */
export function Raw({ html, dark, label }: { html: string; dark?: boolean; label: string }) {
  return (
    <section data-block="live" data-live={label} className={dark ? "stage" : "bg-white"}>
      <div className={`${SECTION} cs-live svc-raw ${dark ? "svc-raw-dark" : ""}`} dangerouslySetInnerHTML={{ __html: ytFacade(responsiveLive(fixHeadingOrder(liveHtml(html)), "(min-width: 1140px) 1100px, calc(100vw - 32px)")) }} />
    </section>
  );
}

/** Generic live block: heading, optional stats/table, cards, stand-alone links. */
export function ContentSection({ noSide, stepsGrid, featuresRow, intro, calloutSide, b, tone, label, cardsCols = 3, hideHead, mobileInitial, scroller, carousel, flushTop, packageTiming, compact, noTop, teaser = 4, glass }: { /** Side panel (stats, steps, timeline) stacked under the text instead of beside it (blog posts, owner 2026-12-03). */ noSide?: boolean; /** Render b.steps as a full-width 3-column card grid instead of a narrow sidebar. */ stepsGrid?: boolean; /** Short feature list as a full-width row of glass cards with icons (owner 2026-12-03). */ featuresRow?: IconName[]; /** Quick answer beside the head (SectionHead). */ calloutSide?: boolean; /** Intro display mode (SectionHead). */ intro?: "sentence" | "clamp"; b: Block; /** Carousel card lines before "Read more". */ teaser?: number; /** Frosted cards over soft lemon/pink glows (owner 2026-12-02). */ glass?: boolean; /** Heading shown in an accordion summary. */ noTop?: boolean; /** Long reads clamped (page config). */ compact?: boolean; tone: "white" | "panel" | "ink"; label: string; cardsCols?: 1 | 2 | 3; hideHead?: boolean; /** Cards shown under md before "Show more". */ mobileInitial?: number; /** Cards as a horizontal scroller under sm (live project cards). */ scroller?: boolean; /** Cards as a carousel at every width (arrows on desktop, swipe on mobile). */ carousel?: boolean; /** Follows another white section: no double top padding. */ flushTop?: boolean; /** Package card title -> delivery chip text where live has none (page config). */ packageTiming?: Record<string, string> }) {
  const pieces = blockPieces(b);
  const words = (h: string) => h.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  // Short feature lists (≤5 items, ≤40 words each) sit in a sticky ink aside beside the prose, like the SaaS formula card.
  const featureAside = !featuresRow && b.features.length > 0 && b.features.length <= 5 && b.features.every((f) => words(f.textHtml) <= 40) && !b.steps
    // The same figures read twice (corporate page: the stat tiles also parsed as features) show once, as the stats.
    && !b.features.every((f) => b.stats.some((st) => st.value === f.title.trim()));
  const side = b.stats.length > 0 || (!!b.steps && !stepsGrid) || !!b.timeline || featureAside;
  const dark = tone === "ink";
  // Short tick items (≤6 words) read as pills, not a list.
  const pillTicks = b.ticks.length > 0 && b.ticks.length <= 5 && b.ticks.every((t) => words(t) <= 6);
  // Live review cards (a quote paragraph, a star row, a date and a project line per reviewer) are not generic
  // content: rendering them here would drop the date and the project line, which the owner's 2026-11-23 rule keeps
  // on every confirmed review. They stay raw until the review branch handles their shape.
  // A section that is only the live CTA ticker renders as one button, even where the generic parse now covers it
  // (it printed the link twice, as a chip and as a link: 2D page, owner 2026-12-01).
  const ctaOnly = !b.head ? parseCtaOnly(b.source) : null;
  if (ctaOnly)
    return (
      <section data-block="live" data-live={label} className={dark ? "stage" : "bg-white"}>
        <div className={`${WRAP} flex justify-center py-10 lg:py-12`}>
          <a href={ctaOnly.href} className={`inline-flex min-h-14 items-center justify-center rounded-full px-9 font-[family-name:var(--font-display)] text-[17px] font-bold transition ${dark ? "bg-[var(--color-lemon)] text-ink hover:brightness-95" : "bg-ink text-white hover:bg-ink-2"}`}>
            {ctaOnly.text}
          </a>
        </div>
      </section>
    );
  // Live service packages: inclusions and a quote button, in the pricing-card language.
  const packs = parsePackageCards(b.source);
  if (packs)
    return (
      <section data-block="live" data-live={label} className={dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white"}>
        <div className={SECTION}>
          <SectionHead noTop={noTop} intro={intro} calloutSide={calloutSide} h={packs.head} dark={dark} />
          <PackageCards cards={packs.cards} dark={dark} timingFor={packageTiming} />
          <Extras items={packs.extraHtml} dark={dark} />
        </div>
      </section>
    );
  // Live icon cards (an emoji, a title, a paragraph, sometimes chips) are their own shape: the generic parse finds
  // no cards in them, so they rendered as raw markup or as a column of paragraphs (owner, 2026-11-25).
  const icons = parseIconCards(b.source);
  if (icons)
    return (
      <section data-block="live" data-live={label} className={dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white"}>
        <div className={SECTION}>
          <SectionHead noTop={noTop} intro={intro} calloutSide={calloutSide} h={icons.head} dark={dark} />
          {/* Five or more cards go in the carousel the process uses, so a long list does not become a wall. */}
          <FeatureCards items={icons.cards} dark={dark} cols={icons.cards.length === 4 ? 2 : 3} carousel={icons.cards.length >= 5} />
          {icons.quote && <QuoteCard q={icons.quote} dark={dark} />}
          <Extras items={icons.extraHtml} dark={dark} />
        </div>
      </section>
    );
  // Two live options side by side, each with its own list and call to action.
  const panels = parseComparePanels(b.source);
  if (panels)
    return (
      <section data-block="live" data-live={label} className={dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white"}>
        <div className={SECTION}>
          <SectionHead noTop={noTop} intro={intro} calloutSide={calloutSide} h={panels.head} dark={dark} />
          <CompareCards panels={panels.panels} dark={dark} />
          <Extras items={panels.extraHtml} dark={dark} />
        </div>
      </section>
    );
  // A comparison written as a grid of divs rather than a table.
  const grid = parseCompareGrid(b.source);
  if (grid)
    return (
      <section data-block="live" data-live={label} className={dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white"}>
        <div className={SECTION}>
          <SectionHead noTop={noTop} intro={intro} calloutSide={calloutSide} h={grid.head} dark={dark} />
          <CompareTable grid={grid} dark={dark} />
          <Extras items={grid.extraHtml} dark={dark} />
        </div>
      </section>
    );
  // Prose, a second heading with guide links, a quick answer and a checklist, all in one live section.
  const guide = parseGuideSection(b.source);
  if (guide)
    return (
      <section data-block="live" data-live={label} className={dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white"}>
        <div className={SECTION}>
          <SectionHead noTop={noTop} intro={intro} calloutSide={calloutSide} h={guide.head} dark={dark} />
          <GuideBlock g={guide} dark={dark} more={!!intro} />
          <Extras items={guide.extraHtml} dark={dark} />
        </div>
      </section>
    );
  // The city pages' buyer's guide (tabs over question panels) and "Areas We Serve" (label + place-name rows):
  // rollout batch B, owner 2026-12-01. Both are null unless every word is accounted for.
  const buyer = parseBuyerGuide(b.source);
  if (buyer)
    return (
      <section data-block="live" data-live={label} className={dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white"}>
        <div className={SECTION}>
          <SectionHead noTop={noTop} intro={intro} calloutSide={calloutSide} h={buyer.head} dark={dark} />
          <BuyerGuideBlock g={buyer} dark={dark} />
          <Extras items={buyer.extraHtml} dark={dark} />
        </div>
      </section>
    );
  // About-us founder block (design tracker row 4).
  const founder = parseFounder(b.source);
  if (founder) return <FounderBlock f={founder} label={label} tone={tone === "panel" ? "panel" : "white"} />;
  // Before/after comparison in the locked "What changes" design (design tracker row 3).
  const ba = parseBeforeAfter(b.source);
  if (ba) {
    const m = ba.head.h2Html.match(/^([\s\S]*?)\s*<span>([\s\S]*?)<\/span>\s*$/);
    const txt = (h: string) => h.replace(/<[^>]+>/g, "").trim();
    return (
      <div data-block="live" data-live={label}>
        <CompareChanges c={{ eyebrow: ba.head.eyebrow ?? "", h2: m ? { before: txt(m[1]), accent: txt(m[2]) } : { before: txt(ba.head.h2Html), accent: "" }, intro: ba.head.introHtml, before: ba.before, after: ba.after }} />
      </div>
    );
  }
  // A numbered guide chapter (pricing page cost guide 01 to 06): design tracker row 3.
  const chapter = parseChapter(b.source);
  if (chapter) return <ChapterBlock c={chapter} label={label} tone={tone === "panel" ? "panel" : "white"} />;
  const plans = parseLivePlans(b.source);
  if (plans)
    return (
      <section data-block="live" data-live={label} className="bg-white">
        <div className={SECTION}>
          <SectionHead noTop={noTop} intro={intro} calloutSide={calloutSide} h={plans.head} />
          <LivePlansBlock p={plans} label={label} />
          <Extras items={plans.extraHtml} />
        </div>
      </section>
    );
  const area = parseAreaChips(b.source);
  if (area)
    return (
      <section data-block="live" data-live={label} className={dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white"}>
        <div className={SECTION}>
          <SectionHead noTop={noTop} intro={intro} calloutSide={calloutSide} h={area.head} dark={dark} />
          {/* The place-name rows first, then the closing paragraph of links, as on the live page. */}
          <TileCardsBlock t={{ ...area, proseHtml: [] }} dark={dark} />
          <Prose items={area.proseHtml} dark={dark} className="mt-10" />
          <Extras items={area.extraHtml} dark={dark} />
        </div>
      </section>
    );
  // Only where the generic parse cannot cover the section: a card grid with H3s must stay a card grid.
  const long = covers(b.source, pieces) || parseGuideSection(b.source) ? null : parseLongForm(b.source);
  if (long)
    return (
      <section data-block="live" data-live={label} className={dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white"}>
        <div className={SECTION}>
          <SectionHead noTop={noTop} intro={intro} calloutSide={calloutSide} h={long.head} dark={dark} />
          <LongFormBlock f={long} dark={dark} compact={compact} rows={!!intro} />
        </div>
      </section>
    );
  const stack = parseTableStack(b.source);
  if (stack)
    return (
      <section data-block="live" data-live={label} className={dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white"}>
        <div className={SECTION}>
          <SectionHead noTop={noTop} intro={intro} calloutSide={calloutSide} h={stack.head} dark={dark} />
          <TableStackBlock t={stack} dark={dark} cols={cardsCols === 1 ? 1 : undefined} />
          <Extras items={stack.extraHtml} dark={dark} />
        </div>
      </section>
    );
  const article = parseArticleAside(b.source);
  if (article)
    return (
      <section data-block="live" data-live={label} className={dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white"}>
        <div className={SECTION}>
          <SectionHead noTop={noTop} intro={intro} calloutSide={calloutSide} h={article.head} dark={dark} />
          <ArticleAsideBlock a={article} dark={dark} more={!!intro} />
          <Extras items={article.extraHtml} dark={dark} />
        </div>
      </section>
    );
  // Repeated short tiles (timeline, figures, team): only where the generic render has nothing but leftover lines.
  // Also on the way to the raw fallback, whatever the generic parse found (SF / DC heritage, rollout batch B).
  const tileFirst = !b.features.length && !b.tableHtml ? parseTileCards(b.source) : null;
  const tileRaw = !tileFirst ? parseTileCards(b.source) : null;
  // Only the titled-group shape takes the raw-bound path; other pages keep their current render.
  // A titled group (heritage milestones) always takes the tile design, covered by the generic parse or not
  // (owner's browser review 2026-12-01: LA rendered it as plain lines).
  const tileParse = tileFirst ?? (tileRaw?.groups.some((g) => g.title) ? tileRaw : null);
  // Also when the only "cards" the generic parse found are the tile section's own H3 link cards (real-estate page).
  const tiles = tileParse && ((!b.cards.length && !b.stats.length) || (tileParse.linkCards.length === b.cards.length && tileParse.groups.length > 0) || tileParse.groups.some((g) => g.title)) ? tileParse : null;
  if (tiles)
    return (
      <section data-block="live" data-live={label} className={dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white"}>
        <div className={SECTION}>
          <SectionHead noTop={noTop} intro={intro} calloutSide={calloutSide} h={tiles.head} dark={dark} />
          <TileCardsBlock t={tiles} dark={dark} carousel={carousel} more={!!intro} />
          <Extras items={tiles.extraHtml} dark={dark} />
        </div>
      </section>
    );
  // Paragraphs that open with a quote mark read as review cards, unless each sits in an H3 card of its own: a song
  // title in quotes opening a case-study paragraph is not a review (anime MV page, rollout batch C).
  const quoteParas = (b.source.match(/<p>\s*(?:[“"]|&[lr]dquo;|&quot;)/g) ?? []).length;
  const reviewCards = quoteParas >= 2 && b.cards.length < quoteParas;
  // A block with no <h2> at all is still a block: 139 live sections (numbered use cases, logo rows, stat strips)
  // carry their content under H3s and nothing else, and bailing on the missing head sent every one of them to raw
  // markup (owner's design review, 2026-11-24). `covers()` still has to account for every word.
  if (reviewCards || !covers(b.source, pieces)) {
    // The trust mosaic has no heading at all, so the parse above can never cover it. It has its own parser, and it
    // is only tried here, on the way to the raw fallback, so no section that already renders through a component
    // can change (owner's design review, 2026-11-24).
    const mosaic = parseStatsMosaic(b.source);
    if (mosaic) return <StatsMosaic m={mosaic} dark={dark} label={label} />;
    // A section that is nothing but the live CTA ticker: one link, in the site's own button.
    const cta = parseCtaOnly(b.source);
    if (cta)
      return (
        <section data-block="live" data-live={label} className={dark ? "stage" : "bg-white"}>
          <div className={`${WRAP} flex justify-center py-10 lg:py-12`}>
            <a href={cta.href} className={`inline-flex min-h-14 items-center justify-center rounded-full px-9 font-[family-name:var(--font-display)] text-[17px] font-bold transition ${dark ? "bg-[var(--color-lemon)] text-ink hover:brightness-95" : "bg-ink text-white hover:bg-ink-2"}`}>
              {cta.text}
            </a>
          </div>
        </section>
      );
    return <Raw html={b.source} dark={dark} label={label} />;
  }
  const bg = dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white";
  return (
    <section data-block="live" data-live={label} className={bg}>
      <div className={hideHead ? `${WRAP} pb-14 lg:pb-20` : flushTop ? `${WRAP} pb-14 pt-2 lg:pb-20 lg:pt-4` : SECTION}>
        <div className={side ? (noSide ? "flex flex-col gap-10" : "grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16") : ""}>
          <div>
            {!hideHead && b.head && <SectionHead noTop={noTop} intro={intro} calloutSide={calloutSide} h={b.head} dark={dark} lead={side && !noSide} />}
            {/* A live call-to-action button (the old site's quote modal) becomes this site's quote button, with its
                own label. Owner's design review 2026-11-24: these labels were the only word of the closing blocks
                that nothing accounted for, so 12 sections fell back to raw markup. */}
            {/* Live images the pieces above do not place. Raw markup used to show them, so dropping them here would
                lose them from the page (seo:parity "image-missing", 52 of them on the city pages). */}
            {b.looseImages.length > 0 && (
              <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {b.looseImages.map((img) => (
                  <li key={img} className="overflow-hidden rounded-[14px] [&_img]:aspect-video [&_img]:w-full [&_img]:object-cover" dangerouslySetInnerHTML={{ __html: responsiveLive(img, "(min-width: 1024px) 260px, 45vw") }} />
                ))}
              </ul>
            )}
            {b.defs && (
              <dl className="mt-6 grid gap-4 md:grid-cols-3">
                {b.defs.map((d) => (
                  <div key={d.term} className={`rounded-[20px] border-2 p-5 ${dark ? "border-white/20 bg-white/[0.04]" : "border-line-2 bg-white"}`}>
                    <dt className="flex flex-wrap items-center gap-2">
                      {d.href ? (
                        <a href={d.href} className={`font-[family-name:var(--font-display)] text-[17px] font-bold underline underline-offset-4 ${dark ? "text-white" : "text-ink hover:text-pink-ink"}`}>{d.term}</a>
                      ) : (
                        <span className={`font-[family-name:var(--font-display)] text-[17px] font-bold ${dark ? "text-white" : "text-ink"}`}>{d.term}</span>
                      )}
                      <span className="rounded-full bg-[var(--color-lemon)] px-2.5 py-0.5 text-[12px] font-bold text-ink">{d.tag}</span>
                    </dt>
                    <dd className={`mt-2 text-[15px] leading-relaxed ${dark ? "text-white/75" : "text-ink-2"}`}>{d.text}</dd>
                  </div>
                ))}
              </dl>
            )}
            {b.facts && (
              <dl className={`mt-8 grid max-w-[560px] grid-cols-1 divide-y rounded-[20px] border-2 px-5 sm:grid-cols-1 ${dark ? "divide-white/10 border-white/20" : "divide-line border-line-2"}`}>
                {b.facts.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className={`text-[14px] font-semibold uppercase tracking-[0.06em] ${dark ? "text-white/60" : "text-ink-2"}`}>{f.label}</dt>
                    <dd className={`text-right font-[family-name:var(--font-display)] text-[17px] font-bold ${dark ? "text-white" : "text-ink"}`}>{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {b.buttons.length > 0 && (
              <p className="mt-7 flex flex-wrap gap-4" data-block="added">
                {b.buttons.map((t) => (
                  <EstimateButton key={t} location={`service-${label}`} className={`inline-flex min-h-12 items-center justify-center rounded-full px-7 font-[family-name:var(--font-display)] font-bold ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-white hover:bg-ink-2"}`}>
                    {t}
                  </EstimateButton>
                ))}
              </p>
            )}
            {featureAside && <Extras items={b.extraHtml} dark={dark} className="mt-4" more={!!intro} />}
            {pillTicks && (
              <ul className="mt-7 flex flex-wrap gap-2">
                {b.ticks.map((t) => (
                  <li key={t} className={`flex items-center gap-2 rounded-full px-4 py-2 font-[family-name:var(--font-display)] text-[15px] font-bold ${dark ? "bg-white/10 text-white" : "bg-[rgb(255_242_89/0.35)] text-ink"}`}>
                    <span aria-hidden className="flex size-5 items-center justify-center rounded-full bg-ink text-[11px] text-[var(--color-lemon)]">✓</span>
                    <span dangerouslySetInnerHTML={{ __html: t }} />
                  </li>
                ))}
              </ul>
            )}
            {!pillTicks && b.ticks.length > 0 && (
              <ul className="mt-7 flex flex-col gap-3">
                {b.ticks.map((t) => (
                  <li key={t} className={`flex gap-3 text-[16px] leading-snug [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/85 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2"}`}>
                    <span aria-hidden className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-[var(--color-lemon)]"}`}>✓</span>
                    <span dangerouslySetInnerHTML={{ __html: t }} />
                  </li>
                ))}
              </ul>
            )}
            {b.badges.length > 0 && (
              <ul className="mt-7 flex flex-wrap gap-2">
                {b.badges.map((x) => (
                  <li key={x} className={`rounded-full px-4 py-2 font-[family-name:var(--font-display)] text-[14px] font-bold ${dark ? "bg-white/10 text-white" : "bg-panel text-ink"}`}>{x}</li>
                ))}
              </ul>
            )}
          </div>
          {side && (
            <div className="flex flex-col gap-6 lg:sticky lg:top-28">
              {b.statsTitle && <p className={`${EYEBROW} -mb-3 ${dark ? "text-white/70" : "text-ink-2"}`}>{b.statsTitle}</p>}
              <dl className={`grid grid-cols-2 gap-3 ${b.stats.length ? "" : "hidden"}`}>
                {b.stats.map((s) => (
                  <div key={s.value + s.label} className={`flex flex-col-reverse rounded-[20px] p-5 ${dark ? "bg-stage-2" : "bg-panel"}`}>
                    <dt className={`mt-2 text-[14px] leading-snug ${dark ? "text-white/75" : "text-ink-2"}`}>
                      {s.label}
                      {s.sourceHtml && <span className={`mt-2 block text-[12px] [&_a]:underline ${dark ? "text-white/60" : "text-ink-2"}`} dangerouslySetInnerHTML={{ __html: s.sourceHtml }} />}
                    </dt>
                    <dd className={/\p{L}{10,}/u.test(s.value) ? "break-words font-[family-name:var(--font-display)] text-[22px] font-black leading-tight tracking-[-0.03em]" : "font-[family-name:var(--font-display)] text-[34px] font-black leading-none tracking-[-0.03em]"}>{s.value}</dd>
                  </div>
                ))}
              </dl>
              {featureAside && (
                <div className="rounded-[28px] bg-ink p-7 text-white lg:p-8">
                  {b.featuresTitle && <p className={`${EYEBROW} text-[var(--color-lemon)]`}>{b.featuresTitle}</p>}
                  <ul className="mt-5 flex flex-col divide-y divide-white/15">
                    {b.features.map((x) => (
                      <li key={x.title} className="py-4 first:pt-0 last:pb-0">
                        <span className="block font-[family-name:var(--font-display)] text-[18px] font-bold leading-snug text-white">{x.title}</span>
                        <span className="prose-live mt-1 block text-[15px] leading-snug text-white/75 [&_a]:text-[var(--color-lemon)] [&_a]:underline" dangerouslySetInnerHTML={{ __html: x.textHtml }} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {b.steps && !stepsGrid && (
                // Numbered list (e.g. "The SaaS Explainer Video Formula"): ink card, lemon step numbers joined by a line.
                <div className="rounded-[28px] bg-ink p-7 text-white lg:p-8">
                  {b.steps.title && <p className={`${EYEBROW} text-[var(--color-lemon)]`}>{b.steps.title}</p>}
                  <ol className="mt-6 flex flex-col">
                    {b.steps.items.map((x, i) => (
                      <li key={x.n} className="relative flex gap-4 pb-6 last:pb-0">
                        {i < b.steps!.items.length - 1 && <span aria-hidden className="absolute bottom-0 left-[17px] top-10 w-px bg-white/20" />}
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] font-[family-name:var(--font-display)] text-[16px] font-black text-ink">{x.n}</span>
                        <span className="pt-1">
                          <span className="block font-[family-name:var(--font-display)] text-[18px] font-bold leading-snug text-white">{x.title}</span>
                          <span className="mt-1 block text-[15px] leading-snug text-white/75">{x.text}</span>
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
        {b.steps && stepsGrid ? (
          <div className="mt-10">
            {b.steps.title && <p className={`${EYEBROW} mb-5 ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{b.steps.title}</p>}
            <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {b.steps.items.map((x) => (
                <li key={x.n} className={`flex flex-col rounded-[24px] border p-7 ${dark ? "border-white/15 bg-stage-2 text-white" : "border-line bg-white text-ink"}`}>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] font-[family-name:var(--font-display)] text-[17px] font-black text-ink">{x.n}</span>
                  <span className={`mt-4 block font-[family-name:var(--font-display)] text-[20px] font-bold leading-snug ${dark ? "text-white" : "text-ink"}`}>{x.title}</span>
                  <span className={`mt-2 block text-[16px] leading-relaxed ${dark ? "text-white/80" : "text-ink-2"}`}>{x.text}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          b.features.length > 0 && featuresRow && <Extras items={b.extraHtml} dark={dark} className="mt-4" more={!!intro} />
        )}
        {b.features.length > 0 && featuresRow && (
          <div className="mt-12">
            {b.featuresTitle && <p className={`${EYEBROW} mb-5 ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{b.featuresTitle}</p>}
            <ul className={`grid auto-rows-fr gap-5 sm:grid-cols-2 ${b.features.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {b.features.map((x, i) => {
                const Icon = featuresRow[i] ? ICONS[featuresRow[i]] : null;
                return (
                  <li key={x.title} className={`flex flex-col rounded-[24px] border p-6 backdrop-blur-xl lg:p-7 ${dark ? "border-white/15 bg-white/[0.06]" : "border-white/80 bg-white/55 shadow-[0_8px_32px_rgb(13_13_30/0.08)]"}`}>
                    {Icon && (
                      <span aria-hidden className={`flex size-11 items-center justify-center rounded-[14px] ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-[var(--color-lemon)]"}`}>
                        <Icon className="size-5" strokeWidth={2} />
                      </span>
                    )}
                    <h3 className={`mt-5 font-[family-name:var(--font-display)] !text-[20px] !font-black !leading-tight ${dark ? "text-white" : "text-ink"}`}>{x.title}</h3>
                    <p className={`prose-live mt-2 text-[16px] leading-relaxed ${dark ? "text-white/75" : "text-ink-2"}`} dangerouslySetInnerHTML={{ __html: x.textHtml }} />
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        {b.features.length > 0 && !featureAside && !featuresRow && (
          // Longer feature lists: the reason-card style (as the SaaS "Why choose" cards).
          <div className="mt-12">
            {b.featuresTitle && <p className={`${EYEBROW} mb-4 ${dark ? "text-[var(--color-lemon)]" : "text-ink"}`}>{b.featuresTitle}</p>}
            <MobileMore initial={3} more="Show 3 more" less="Show fewer" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" itemClassName={`group flex flex-col rounded-[24px] p-8 transition duration-200 motion-reduce:transition-none ${dark ? "bg-stage-2" : "border border-line bg-white hover:-translate-y-1 hover:border-ink motion-reduce:hover:translate-y-0"}`} buttonClassName={dark ? "border-white/70 text-white" : ""}>
              {b.features.map((x) => (
                <div key={x.title} className="contents">
                  <p className={`font-[family-name:var(--font-display)] text-[22px] font-black leading-[1.2] tracking-[-0.015em] lg:text-[24px] ${dark ? "text-white" : "text-ink"}`}>{x.title}</p>
                  <ClampText lines={6} lineHeight={27.2} className="mt-3" dark={dark}>
                    <p className={`prose-live text-[17px] leading-[1.6] [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/75 [&_a]:text-[var(--color-lemon)]" : "text-ink-2 [&_a]:text-ink"}`} dangerouslySetInnerHTML={{ __html: x.textHtml }} />
                  </ClampText>
                </div>
              ))}
            </MobileMore>
          </div>
        )}
        {b.tableHtml && (() => {
          // A yes/no comparison table renders in the approved compare-table design; any other table stays a table.
          const tg = tableGrid(b.tableHtml);
          if (tg && b.head) return <CompareTable grid={{ head: b.head, columns: tg.columns, rows: tg.rows, extraHtml: [] }} corner={tg.corner} highlight={tg.highlight} dark={dark} />;
          return <div className="mt-10"><SwipeTable><div className="svc-table" dangerouslySetInnerHTML={{ __html: b.tableHtml }} /></SwipeTable></div>;
        })()}
        {/* Card-grid subheading from the live label line (owner 2026-11-20: template subheading, not a stray line). */}
        {b.cards.length > 0 && b.cardsTitle && <p className={`${EYEBROW} -mb-6 mt-12 ${dark ? "text-[var(--color-lemon)]" : "text-ink-2"}`}>{b.cardsTitle}</p>}
        {b.cards.length > 0 && (() => {
          // Light cards: hairline border, hover lift (as the reason cards). Ink cards keep the raised stage surface.
          const cardCls = dark
            ? "flex h-full flex-col rounded-[24px] bg-stage-2 p-6 lg:p-8"
            : glass
              ? "group flex h-full flex-col rounded-[24px] border border-white/80 bg-white/50 p-6 shadow-[0_8px_32px_rgb(13_13_30/0.08)] backdrop-blur-xl transition duration-200 hover:-translate-y-1 hover:bg-white/75 motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:p-8"
              : `group flex h-full flex-col rounded-[24px] border border-line p-6 transition duration-200 hover:-translate-y-1 hover:border-ink motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:p-8 ${tone === "panel" ? "bg-white" : "bg-white"}`;
          const grid = `${glass ? "relative" : ""} ${hideHead ? "" : "mt-12"} grid gap-6 sm:grid-cols-2 ${cardsCols === 3 ? "lg:grid-cols-3" : ""}`;
          // "Use Case 01: Highest ROI" → number + lemon tag (same words; the colon stays for screen readers).
          const label = (l: string) => {
            // An emoji label is decoration: drawn as the site's line icon in a tile (owner 2026-11-25, no emoji icons).
            if (hasIcon(l))
              return (
                <span aria-hidden className={`flex size-11 items-center justify-center rounded-[14px] ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-[var(--color-lemon)]"}`}>
                  <EmojiIcon glyph={l} className="size-5" />
                </span>
              );
            const m = l.match(/^(.*?\d+)\s*:\s*(.+)$/);
            if (!m || dark) return <p className={`${EYEBROW} text-[13px] ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{l}</p>;
            return (
              <p className="flex flex-wrap items-center gap-2.5">
                <span className="font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.1em] text-ink-2">{m[1]}</span>
                <span className="sr-only">: </span>
                <span className="rounded-full bg-[var(--color-lemon)] px-3 py-1 font-[family-name:var(--font-display)] text-[13px] font-bold text-ink">{m[2]}</span>
              </p>
            );
          };
          const body = (c: (typeof b.cards)[number]) => (
            <>
                {(c.num || c.label || c.mark) && (
                  <div className="flex items-center gap-3">
                    {c.num && <span className="font-serif text-[24px] leading-none text-pink">{c.num}</span>}
                    {c.mark && <span className={`flex size-10 items-center justify-center rounded-[12px] font-[family-name:var(--font-display)] text-[14px] font-black ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-white"}`}>{c.mark}</span>}
                    {c.label && label(c.label)}
                  </div>
                )}
                <h3 className={`mt-4 font-[family-name:var(--font-display)] !text-[22px] !font-black !leading-[1.2] !tracking-[-0.015em] lg:!text-[24px] ${dark ? "text-white" : "text-ink"}`}>{c.h3}</h3>
                {(() => {
                  const paras = c.bodyHtml.map((p, i) => (
                    <p key={i} className={`prose-live mt-3 text-[16px] leading-relaxed lg:text-[17px] [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/75 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2"}`} dangerouslySetInnerHTML={{ __html: p }} />
                  ));
                  // Carousel cards: about four lines, then "Read more", so the row scans (owner 2026-12-01). Every word stays in the HTML.
                  // A short teaser (page config `teaser`) uses the reference page's CSS-only pattern (docs/DESIGN-LOCK.md, types):
                  // no measuring script, so a page with many cards does not pay a layout pass per card on load.
                  if (carousel && teaser <= 2)
                    return (
                      <details className={`group/rm mt-3 text-[16px] leading-relaxed lg:text-[17px] ${dark ? "text-white/75" : "text-ink-2"}`}>
                        <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                          <span className="line-clamp-2 group-open/rm:line-clamp-none">
                            {c.bodyHtml.map((p, i) => (
                              <span key={i} className={`prose-live block [&_a]:underline [&_a]:underline-offset-4 ${i ? "mt-3" : ""} ${dark ? "[&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : ""}`} dangerouslySetInnerHTML={{ __html: p }} />
                            ))}
                          </span>
                          <span className={`mt-1 inline-flex min-h-11 items-center text-[14px] font-semibold underline underline-offset-4 group-open/rm:hidden ${dark ? "text-white" : "text-ink"}`}>Read more</span>
                        </summary>
                        {/* Notes and chips open with the text, so a teaser card stays short (hide-text spec, owner 2026-12-01). */}
                        {c.notes.map((n) => (
                          <span key={n.label + n.text} className={`mt-4 block rounded-[14px] p-4 text-[15px] leading-snug ${dark ? "bg-white/5 text-white/80" : "bg-panel text-ink-2"}`}>
                            <span className={`block font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.08em] ${dark ? "text-[var(--color-lemon)]" : "text-ink"}`}>{n.label}</span>
                            {n.text}
                          </span>
                        ))}
                        {c.tags.length > 0 && (
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {c.tags.map((t) => (
                              <li key={t} className={`rounded-full px-3 py-1 text-[13px] font-medium ${dark ? "bg-white/10 text-white" : "border border-line-3 text-ink-2"}`}>{t}</li>
                            ))}
                          </ul>
                        )}
                      </details>
                    );
                  return carousel ? <ClampText lines={teaser} lineHeight={28} dark={dark}>{paras}</ClampText> : paras;
                })()}
                {c.list && (
                  <ul className="mt-4 flex flex-col gap-2">
                    {c.list.map((x) => (
                      <li key={x.text} className={`flex gap-2.5 text-[15px] leading-snug ${x.missing ? (dark ? "text-white/45" : "text-faint") : dark ? "text-white/85" : "text-ink"}`}>
                        <span aria-hidden className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${x.missing ? (dark ? "border border-white/30" : "border border-line-3") : dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-[var(--color-lemon)]"}`}>{x.missing ? "✕" : "✓"}</span>
                        {x.missing && <span className="sr-only">Not included: </span>}
                        <span className={x.missing ? "line-through decoration-1" : ""}>{x.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {!(carousel && teaser <= 2) && c.notes.map((n) => (
                  <p key={n.label + n.text} className={`mt-4 rounded-[14px] p-4 text-[15px] leading-snug ${dark ? "bg-white/5 text-white/80" : "bg-panel text-ink-2"}`}>
                    <span className={`block font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.08em] ${dark ? "text-[var(--color-lemon)]" : "text-ink"}`}>{n.label}</span>
                    {n.text}
                  </p>
                ))}
                {c.links.map((l, i) => (
                  <a key={`${l.href}${l.text}${i}`} href={l.href} className={`mt-4 inline-flex min-h-11 items-center self-start font-[family-name:var(--font-display)] text-[15px] font-bold underline underline-offset-4 ${dark ? "text-[var(--color-lemon)]" : "text-ink hover:text-pink-ink"}`}>
                    {l.text}
                  </a>
                ))}
                {c.tags.length > 0 && !(carousel && teaser <= 2) && (
                  <div className="mt-auto pt-6">
                    <ul className={`flex flex-wrap gap-2 ${dark ? "" : "border-t border-line pt-5"}`}>
                      {c.tags.map((t) => (
                        <li key={t} className={`rounded-full px-3 py-1 text-[13px] font-medium ${dark ? "bg-white/10 text-white" : "border border-line-3 text-ink-2"}`}>{t}</li>
                      ))}
                    </ul>
                  </div>
                )}
            </>
          );
          if (carousel)
            return (
              // contain:paint keeps the card row from widening the page at 390 (a scroller outside a clipped stack card did).
              <div className={`${hideHead ? "" : "mt-10"} [&_ul]:[contain:paint]`}>
                <Scroller label={b.head?.h2Html.replace(/<[^>]+>/g, "").trim() || "Cards"}>
                  {b.cards.map((c) => (
                    <li key={c.h3} className={`${cardCls} !h-auto w-[84vw] max-w-[460px] shrink-0 snap-start self-stretch sm:w-[440px] lg:w-[calc((100%-40px)/3)] lg:max-w-none`}>
                      {body(c)}
                    </li>
                  ))}
                </Scroller>
              </div>
            );
          if (mobileInitial !== undefined)
            return (
              <MobileMore initial={mobileInitial} more="Show more" className={grid} itemClassName={cardCls} buttonClassName={dark ? "border-white/70 text-white" : ""}>
                {b.cards.map((c) => (
                  <div key={c.h3} className="contents">{body(c)}</div>
                ))}
              </MobileMore>
            );
          return (
            <ul className={`${grid} ${scroller ? "max-sm:-mx-4 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:px-4 max-sm:pb-2" : ""}`}>
              {b.cards.map((c) => (
                <li key={c.h3} className={`${cardCls} ${scroller ? "max-sm:w-[78vw] max-sm:shrink-0 max-sm:snap-start" : ""}`}>
                  {body(c)}
                </li>
              ))}
            </ul>
          );
        })()}
        {!featureAside && !(featuresRow && b.features.length > 0) && <Extras items={b.extraHtml} dark={dark} more={!!intro} />}
        <Links links={b.links} dark={dark} />
      </div>
    </section>
  );
}


/**
 * A long section as one accordion row (owner 2026-12-01, corporate page): eyebrow and the real H2 in the summary,
 * the section's own design inside. The inner copy of the heading is hidden so it shows once; every word stays in
 * the page. Rows stack like the FAQ, so a page with many long sections scans like the explainer page.
 */
export function Collapse({ h, label, children }: { h: Head | null; label: string; children: React.ReactNode }) {
  if (!h) return <>{children}</>;
  return (
    <section data-block="live" data-live={`${label}-collapse`} className="bg-white">
      <div className={`${WRAP}`}>
        <details className="group border-t-2 border-line py-2 [&[open]]:pb-6">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <span>
              {h.eyebrow && <span className={`${EYEBROW} block text-pink-ink`}>{h.eyebrow}</span>}
              <h2 className="mt-1 font-[family-name:var(--font-display)] !text-[clamp(22px,2.4vw,30px)] !font-black !leading-[1.2] !tracking-[-0.02em] text-ink [&_span]:text-pink" dangerouslySetInnerHTML={{ __html: h.h2Html }} />
            </span>
            <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-ink text-[22px] leading-none transition-transform group-open:rotate-45">+</span>
          </summary>
          <div className="[&_section]:!bg-transparent [&_section>div]:!px-0 [&_section>div]:!py-2">{children}</div>
        </details>
      </div>
    </section>
  );
}
