import type { HeroVideoData } from "@/components/service/HeroVideo";
import type { WallTile } from "@/components/service/WorkWall";
import type { ProcessStep } from "@/components/service/ProcessSteps";
import "server-only";
import { existsSync, readFileSync } from "node:fs";
import { founding } from "@/lib/founding";
import { join } from "node:path";
import pricing from "@/content/pricing.json";
import { pricingFaq } from "@/lib/pricingPage";
import { fillPrices, planViews } from "@/lib/pricing";
import { isAuPage, planWording, planWordingDeep } from "@/lib/planWording";
import { parseFaq } from "@/lib/liveSections";
import { headingSpace } from "@/lib/content";
import { autoLayout } from "@/lib/serviceLayout";
import site from "@/content/site.json";

type Accent = { before: string; accent: string };
type Card = { title: string; body: string; href?: string; tag?: string; cta?: string };
export type ServiceData = {
  path: string;
  /** Page-specific labels for template text that defaults to the explainer wording (product demo page, 2026-12-10). */
  labels?: { eyebrow?: string; priceLine?: string; deliveryLine?: string; schemaName?: string; serviceType?: string; styles?: string };
  /** Direct answer block directly under the hero (AI service pages). */
  aiAnswer?: {
    id: string;
    eyebrow?: string;
    h2: string;
    text: string;
    links?: { label: string; href: string; prefix?: string }[];
  };
  /** Samples showcase section (AI service pages: real AI video + services covered, or placeholder). */
  aiSamples?: {
    eyebrow: string;
    h2: Accent;
    intro: string;
    video?: {
      src: string;
      poster: string;
      title: string;
      badge: string;
      duration: string;
      caption: string;
    };
    services?: {
      tag: string;
      title: string;
      body: string;
    }[];
    emptyTitle?: string;
    emptyBody?: string;
    note?: string;
  };
  pricingCategory: string;
  preselect: string;
  breadcrumb: string;
  hero: { eyebrow?: string; /** Hero grows past one screen when its copy needs it (explainer page, owner 2026-12-22). */ grow?: boolean; h1: Accent & { /** Words per fixed line (display:block spans); the accent then takes its own line. */ lines?: number[] }; sub: string; subHtml?: string; proof: string[]; video?: HeroVideoData; microcopy: string; wall: WallTile[] };
  inShort: string;
  trust: { label: string; heading: Accent; summary: string; /** Main page only; heading/summary stay what the live pages share (owner 2026-12-22). */ pageHeading?: Accent; pageSummary?: string; /** Main page only (owner 2026-12-27). */ pageSummaryLink?: { lead: string; label: string; href: string }; stats: { value: string; label: string; count?: boolean }[] };
  featured: { work?: string; label: string; headline: string; story: string; facts: { value: string; label: string }[]; video: HeroVideoData; more: { label: string; href: string } };
  work: { industryLinks: { label: string; links: { label: string; href: string }[] }; eyebrow: string; h2: Accent; intro: string; filters: { id: string; label: string }[]; items: { work: string; chip: string; industry?: string; row: { headline: string; story: string; stats?: { value: string; label: string }[]; bullets?: string[] }; featured?: { label: string; headline: string; story: string; fact: { value: string; label: string } }; local?: { title: string; summary: string; video: HeroVideoData } }[]; more: { label: string; href: string } };
  pricing: { eyebrow: string; h2: Accent; intro: string; short: string; /** Main page only (owner 2026-12-27). */ shortLink?: { before: string; label: string; href: string; after: string }; points: string[]; planTitles: Record<string, string>; more: { label: string; href: string } };
  types: { eyebrow: string; h2: Accent; intro: string; items: Card[] };
  why: {
    eyebrow: string;
    h2: Accent;
    paragraphs: string[];
    benefits: Card[];
    visible?: number[];
    numbers: {
      eyebrow: string;
      h2: Accent;
      intro: string;
      stats: { value: string; label: string; source: string }[];
      outperforms: { h3: string; paragraphs: string[] };
      does: { h3: string; items: Card[] };
    };
  };
  process: { h2: Accent; sub: string; steps: (ProcessStep & { scene: number })[] };
  reviews: { h2: Accent; videos: { youtube: string; title: string }[] };
  band: { text: string; cta: string };
  /** Render this page's compare block as a table (main page only; live pages share compare as a list). */ compareTable?: boolean;
  compare: { eyebrow: string; h2: Accent; before: { title: string; subhead: string; items: string[] }; after: { title: string; subhead: string; items: string[] } };
  faq: { eyebrow: string; h2: Accent; introHtml: string; top: number[]; items: { q: string; a: string }[] };
  articles: string[];
  book: { eyebrow: string; h2: Accent; sub: string; stats: string[] };
};

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

type Currency = "AUD" | undefined;
const currencies = pricing.currencies as unknown as Record<string, { symbol: string; note?: string; categories: Record<string, { starter: number; pro: number }> }>;
/** Published prices in another currency (the AU city pages): set per page in content/pricing.json, never converted at render time. */
export function pricesIn(category: string, currency: Currency) {
  const c = currency ? currencies[currency] : undefined;
  const amounts = c?.categories[category];
  return amounts ? { ...amounts, note: c!.note, money: (n: number) => `${c!.symbol}${n.toLocaleString("en-US")}` } : null;
}

/** Shared copy (the trust band summary) carries USD amounts; on a page with its own currency, swap in the published local ones. */
export function localiseMoney(category: string, currency: Currency) {
  const local = pricesIn(category, currency);
  const base = pricing.categories.find((c) => c.id === category);
  if (!local || !base) return (t: string) => t;
  return (t: string) => t.split(usd(base.starter)).join(local.money(local.starter)).split(usd(base.pro)).join(local.money(local.pro));
}

type PlanDef = { name: string; category: string; tier: string; featured?: boolean; badge?: string; who: string; headline: string; summary: string; includes: string[]; note?: string };
/** AU pages keep their old plan copy and revision line until the AU phase (owner 2026-12-12); see currencies.AUD in pricing.json. */
const localCopy = (currency: Currency) => (currency ? (currencies[currency] as unknown as { plans?: PlanDef[]; revisions?: string }) : undefined);

/** Prices, plan names and revision policy for a service, all from content/pricing.json. */
export function servicePricing(category: string, currency?: Currency) {
  if (category === "ai") {
    return { plans: [] as { name: string; category: string; tier: string; featured?: boolean; badge?: string; who: string; headline: string; summary: string; includes: string[]; note?: string; price: number }[], fill: (s: string) => fillPrices(s), usd };
  }
  const local = pricesIn(category, currency);
  const base = pricing.categories.find((c) => c.id === category)!;
  const cat = local ? { ...base, starter: local.starter, pro: local.pro } : base;
  const money = local ? local.money : usd;
  const copy = local ? localCopy(currency) : undefined;
  const tokens: Record<string, string> = { standard: money(cat.starter), pro: money(cat.pro), premium: money(base.premium), revisions: copy?.revisions ?? pricing.revisions };
  const fill = (s: string) => s.replace(/\{\{(\w+)\}\}/g, (m, k: string) => tokens[k] ?? m);
  // USD pages: the three plans exactly as /explainer-video-pricing/ shows them (lib/pricing.ts planViews, owner 2026-12-12).
  // AU pages keep their old Launch/Growth copy (currencies.AUD.plans) until the AU phase.
  const plans = copy?.plans
    ? copy.plans
        .filter((p) => p.category === (copy.plans!.some((x) => x.category === category) ? category : "explainer"))
        .map((p) => ({ ...p, note: p.note ? fill(p.note) : undefined, price: p.tier === "pro" ? cat.pro : cat.starter }))
    : planViews(category).map((v) => ({
        name: v.name,
        category,
        tier: v.id === "launch" ? "starter" : v.id === "growth" ? "pro" : "premium",
        featured: Boolean(v.badge),
        badge: v.badge,
        who: v.subtitle,
        headline: v.pitch,
        summary: v.pitch,
        includes: v.features.filter((f) => f.value).map((f) => f.label),
        note: undefined as string | undefined,
        price: v.price,
      }));
  return { plans, fill, usd: money };
}

/** Props for the estimate quiz: category prices, plan inclusions and the booking link. */
export function quizPricingFor(category: string, currency?: Currency) {
  const { plans } = servicePricing(category, currency);
  const local = pricesIn(category, currency);
  return {
    symbol: local && currency ? currencies[currency].symbol : "$",
    categories: local ? pricing.categories.map((c) => (c.id === category ? { ...c, starter: local.starter, pro: local.pro } : c)) : pricing.categories,
    revisions: (local ? localCopy(currency)?.revisions : undefined) ?? pricing.revisions,
    legacy: !!local,
    extra: pricing.extraLength,
    standardIncludes: plans.find((p) => p.tier === "starter")?.includes ?? [],
    proIncludes: plans.find((p) => p.tier === "pro")?.includes ?? [],
    standardNote: plans.find((p) => p.tier === "starter")?.note,
    proNote: plans.find((p) => p.tier === "pro")?.note,
    calendly: site.calendly,
  };
}

const slugOf = (path: string) => path.split("/").filter(Boolean).join("/");

/** Per-page data for the service master template, or null when a page has not been moved to it yet. */
/** Live-content variant: layout from the template, every word from the live page (content/pages). */
export type LiveServiceData = {
  /** "pricing": FAQ items come from lib/pricingPage.ts (prices from content/pricing.json), not the live accordion. */
  faqSource?: "pricing";
  /** Order keys whose blocks the page passes in itself (LiveServiceTemplate `extras`). */
  extraBlocks?: string[];
  /** Trust band stats for this page, when the shared four do not fit (anime is quoted, so it has no week stat). */
  trustStats?: { value: string; label: string; count?: boolean }[];
  /** Drop the live lines above the closing form where they only repeat it (owner 2026-11-25, anime page). */
  closingExtras?: boolean;
  /** Render the live videos section as portfolio rows (the homepage/explainer design) instead of a tile grid. */
  videosAsRows?: boolean;
  /** Live video name -> work slug, so a row can carry that project's summary, metrics and facts. */
  videoWork?: Record<string, string>;
  /** Live video names in the order the owner wants the rows, strongest first. Unlisted videos keep live order after. */
  videoOrder?: string[];
  /** false: drop the live proof chips and the old quote card from the hero (owner 2026-12-01, 2D page). */
  heroExtras?: boolean;
  /** Block key -> later block keys whose cards fold into it (one live card group split across sections). List the later keys in `skip`. */
  mergeCards?: Record<string, string[]>;
  /** Package card title -> delivery chip text, for a card whose live copy has no delivery line. Owner-approved copy only. */
  packageTiming?: Record<string, string>;
  variant: "live";
  pricingCategory: string;
  preselect: string;
  sections: { hero: number; process: number; faq: number; decor: number[] };
  blocks: Record<string, { section: number; tone: "white" | "panel" | "ink"; cols?: 1 | 2 | 3; /** Render b.steps as a full-width 3-column card grid instead of a narrow sidebar. */ stepsGrid?: boolean; /** Render a single CompareSection card full-width instead of 1/3 width. */ wideCard?: boolean; /** "content" opts a block out of the auto layout's compare design into the generic one (a yes/no table whose cells carry text, which CompareSection drops). */ layout?: "compare" | "videos" | "raw" | "content" | "process"; /** Live rows wider than a phone (neighbourhood marquees): the block scrolls sideways instead of the page. */ scrollX?: boolean; accent?: string; mobileInitial?: number; carousel?: boolean; /** Render as an accordion row (H2 in the summary). */ collapse?: boolean; /** Long reads clamped to ~10 lines + Read more. */ compact?: boolean; flushTop?: boolean; /** Carousel card text clamped to this many lines before "Read more" (default 4). */ teaser?: number; /** Dark band with a faint background still (fixed on desktop, like the homepage hero); owner 2026-12-02. */ backdrop?: string; /** Backdrop band text centred (owner 2026-12-02). */ center?: boolean; /** Corporate page section layouts (owner 2026-12-03). */ corp?: { kind: "why" | "types" | "cost" | "explained"; icons?: import("@/components/service/sections/Corporate").IconName[]; drop?: string[]; cols?: 2 | 3 | 4; keep?: { p: number; s: number }[]; keepFull?: number[] }; /** 3D page section layouts (owner 2026-12-02). */ three?: { kind: "dimension" | "perform" | "stack" | "cost"; merge?: string; media?: import("@/components/service/sections/ThreeD").MediaCfg; lowers?: string[]; tail?: boolean; timeline?: boolean }; /** Split section: heading left, image card right, callouts as a comparison (3D page). */ split?: { image: string; alt: string; w: number; h: number; video?: string }; /** Portfolio rows defined in the config (live copy + stills), rendered with the locked portfolio rows. */ rows?: import("@/components/home/WorkRows").WorkRow[]; /** Portfolio rows for these case studies (slugs), in order, from their own copy (2D page, 2027-01-02). */ work?: string[]; /** Frosted glass cards over soft glows (owner 2026-12-02). */ glass?: boolean; /** Stacked card colour (sticky rounded panels sliding over each other; owner 2026-12-02). */ stack?: "ink" | "blue" | "panel"; /** Videos block: the homepage "Work that did a job" rows instead of the live tiles (owner 2026-12-01). */ homeWork?: boolean; /** In-page anchor kept from the live page (e.g. "our-3d-work"). */ id?: string; /** Intro display (owner 2026-12-03): "sentence" = first sentence + Read more, "clamp" = 3 lines + Read more. */ intro?: "sentence" | "clamp"; /** Callouts (Quick answer) beside the head on lg+. */ calloutSide?: boolean; /** City service-area band ("Serving …"): area cards + callout. */ area?: boolean; /** Short feature list as a row of glass cards, one icon each. */ featuresRow?: import("@/components/service/sections/Corporate").IconName[]; /** CompareSection: table rows visible before "Show full comparison". */ compareRows?: number; /** CompareSection: reason cards as a compact icon grid (one icon per card, in order). */ reasonIcons?: import("@/components/service/sections/Corporate").IconName[] }>;
  order: string[];
  processImages: { image: string; alt: string }[];
  /** Hero wall stills (homepage frame rules: our work only, no close-ups, no cut-off text). */
  wall: WallTile[];
  /** Shared work rows (from the explainer page's work items), in this order. */
  workRows: string[];
  /** Standard case studies shown first (lib/work.ts layout "standard"); each may replace one shared row. Hidden until approved. */
  caseRows?: { work: string; replaces?: string }[];
  /** Show the explainer page's industry tabs and "Explainers for:" links line above the work rows. */
  workTabs?: boolean;
  /** Per-project poster overrides for the work rows (e.g. a business-context frame). */
  workPosters?: Record<string, string>;
  /** Owner-approved, page-scoped text edits (claims fixes, held stats). Applied to sections and structured data. */
  edits: { find: string; replace: string; note: string }[];
  /** Render FAQ schema questions that are not visible on the live page, behind "Show more". */
  faqFromSchema?: boolean;
  /** [question kept (visible), duplicate dropped] pairs merged in the FAQ list and the FAQ structured data. */
  faqMerge?: [string, string][];
  /** Work rows shown before "See more work". */
  workInitial?: number;
  /** Block key of the live CTA section merged with the form into the closing section. */
  closing?: string;
  /** Optional structured GEO direct-answer section (rendered when "geo" is in order). */
  geoBlock?: {
    id: string;
    tone?: "white" | "panel";
    eyebrow?: string;
    h2: string;
    answerHtml?: string;
    table?: { caption: string; head: string[]; rows: string[][] };
    subBlock?: { h3: string; bodyHtml: string };
    noteHtml?: string;
    /** Extra HTML note shown only when aiLaunch === true (hidden until launch). */
    aiLaunchNoteHtml?: string;
  };
  /** Optional internal link added to industryLinks only when aiLaunch === true (hidden until launch). */
  aiLaunchLink?: { label: string; href: string };
  /** Extra FAQs appended to the page's visible FAQ and FAQPage schema (tokens filled from pricing.json). */
  faqExtra?: { q: string; a: string }[];
  /** Pricing card heading, pattern "[Topic] explainer video pricing, published." (owner 2026-11-18). */
  pricingHeading?: { before: string; accent: string };
  /** City versions of the H2s the live pages share with the main explainer page (owner 2026-12-22, batch 2). */
  compareHeading?: { before: string; accent: string };
  workHeading?: { before: string; accent: string };
  /** Optional sentence with one internal link after the pricing short copy (owner 2026-12-27). */
  pricingShortLink?: { before: string; label: string; href: string; after: string };
  /** Optional line with one internal link directly under the pricing section, outside it (owner 2026-12-27, /saas-explainer-video/). */
  pricingAfterLink?: { before: string; label: string; href: string; after: string };
  reviewsHeading?: { before: string; accent: string };
  /** "h2": the pricing heading is a real H2 (the pricing page's own question). */
  pricingHeadingTag?: "h2";
  /** Pricing panel glass fill (owner 2026-12-03). */
  pricingGlass?: boolean;
  /** Hero stat row and "What you get" card removed (owner 2026-12-03). */
  cleanHero?: boolean;
  /** "home": full-screen Living Wall centered hero matching the homepage (owner 2026-12-08). */
  heroStyle?: "home";
  /** Target of the pricing card's "See the full cost breakdown" link (the pricing page points at its own guide). */
  pricingMoreHref?: string;
  /** "What changes" block data for this page (built from its own live copy); defaults to the explainer page's. */
  changes?: import("@/components/service/sections/CompareChanges").Changes;
  /** Review sections folded into the first one (their confirmed reviews follow the homepage set); owner 2026-12-01. */
  reviewsMerge?: string[];
  /** FAQ questions shown before "Show more" (default 5). */
  faqVisible?: number;
  /** Process header: first intro sentence + Read more, the live note as a callout (words from the live note; owner 2026-12-03). */
  processCallout?: { title: string; sub?: string; bullets: string[]; last: string };
  /** false hides the live project tiles under the portfolio rows (owner 2026-12-02, motion graphics). */
  workCards?: boolean;
  /** Row copy for portfolio films with no case study, keyed by the live row name (owner 2026-12-02). */
  videoDetails?: Record<string, { headline?: string; story: string; stats?: { value: string; label: string }[]; bullets?: string[] }>;
  /** false hides the live review stats row under the reviews (owner 2026-12-02). */
  reviewStats?: boolean;
  /** Related block heading when it lists guides (cards then say "Read article"). */
  relatedHeading?: string;
  /** false drops the form's "3–4 weeks" tick (repeated-facts limit, owner 2026-12-02). */
  formTimeline?: boolean;
  /** false drops the closing intro paragraph (old proof block, DESIGN-LOCK site-wide rule). */
  closingIntro?: boolean;
  /** JSON-LD node types dropped from this page's structured data (e.g. Article). */
  schemaDrop?: string[];
  /** Fields set on this page's VideoObject (the video it shows: name, duration, uploadDate, thumbnail). */
  videoSchema?: Record<string, string>;
  /** Related services: explicit paths (pricing, hub, related industries). */
  related?: string[];
  /** Plan card title, e.g. "SaaS explainer video cost". */
  pricingTitle?: string;
  /** Trust band statement, e.g. "Explainers for <SaaS teams>, from seed to Series B." */
  /** Trust band eyebrow; "" hides the shared explainer label (3D, motion graphics). */
  trustLabel?: string;
  trustHeading?: { before: string; accent: string; after?: string };
  /** Published prices in another currency (the AU city pages use "AUD"); the amounts live in content/pricing.json. */
  currency?: "AUD";
  /** Adds the Australian pricing line (the pricing page); amounts and the GST note come from content/pricing.json. */
  auLine?: boolean;
  /** Drops the trust band's "3-4 weeks" stat on pages that sell custom-quote formats too (owner 2026-11-23). */
  noTimelineStat?: boolean;
};

const normQ = (q: string) => q.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\b(the|a|an|their|my|our|your)\b/g, "").replace(/s\b/g, "").replace(/\s+/g, " ").trim();

/**
 * One FAQ list for a live-content page: the live accordion first, then structured-data questions not already shown,
 * with exact/near-duplicate questions and the configured merges collapsed. The page and its FAQPage schema both use it.
 */
export function liveFaq(doc: { sections: { html: string }[]; schemaLive: unknown }, data: LiveServiceData) {
  // Pages with no live FAQ section (about us) set faq: -1 and never place "faq" in the order.
  if (data.sections.faq < 0) return { head: undefined, items: [] as { q: string; a: string }[] };
  const live = parseFaq(doc.sections[data.sections.faq].html);
  // The pricing page's questions and answers are built from content/pricing.json (owner 2026-12-12); the live heading stays.
  if (data.faqSource === "pricing") return { head: live.head, items: pricingFaq() };
  const drop = new Set((data.faqMerge ?? []).map(([, d]) => normQ(d)));
  const seen = new Set(live.items.map((x) => normQ(x.q)));
  const fromSchema = data.faqFromSchema
    ? (doc.schemaLive as unknown[])
        .flat(4)
        .flatMap((b) => ((b as { "@graph"?: unknown[] })["@graph"] ?? [b]) as { "@type"?: string; mainEntity?: { name: string; acceptedAnswer: { text: string } }[] }[])
        .filter((n) => n["@type"] === "FAQPage")
        .flatMap((n) => n.mainEntity ?? [])
        .filter((q) => {
          const k = normQ(q.name);
          if (seen.has(k) || drop.has(k)) return false;
          seen.add(k);
          return true;
        })
        .map((q) => ({ q: q.name, a: q.acceptedAnswer.text }))
    : [];
  const extra = (data.faqExtra ?? []).filter((x) => {
    const k = normQ(x.q);
    if (seen.has(k) || drop.has(k)) return false;
    seen.add(k);
    return true;
  });
  return { head: live.head, items: [...live.items, ...fromSchema, ...extra] };
}

/** Replace every FAQPage node in a page graph with one FAQPage that matches the visible list exactly. */
export function withOneFaq<T extends { "@graph"?: unknown[] } | null>(schema: T, url: string, items: { q: string; a: string }[]): T {
  if (!schema?.["@graph"] || !items.length) return schema;
  const plainText = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  const graph = (schema["@graph"] as { "@type"?: string }[]).filter((n) => n["@type"] !== "FAQPage");
  graph.push({
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: plainText(x.a) } })),
  } as never);
  return { ...schema, "@graph": graph };
}

/** Apply page-scoped edits to the live sections and structured data. Throws if an edit no longer matches (copy drifted). */
export function applyEdits<T extends { sections: { html: string }[]; schemaLive: unknown }>(doc: T, edits: LiveServiceData["edits"]): T {
  const hits = new Map<string, number>();
  // House style (owner 2026-11-18): no em dashes. "A — B" becomes "A, B"; punctuation only, no words change.
  // Only text that had an em dash changes (fixed 2026-11-20: the old clean-up also removed real commas next to tags).
  // Text between tags only (fixed 2026-11-21: attribute values such as image alt text stay exactly as live).
  const noEmDash = (t: string) => {
    const parts = t.split(/(<[^>]*>)/);
    return parts
      .map((p, i) => {
        if (i % 2 === 1 || !p.includes("\u2014")) return p;
        let x = p;
        x = x.replace(/^\s*\u2014\s*/, ""); // at the start of the string or right after a tag
        if ((parts[i + 1] ?? "").startsWith("</")) x = x.replace(/\s*\u2014\s*$/, ""); // right before a closing tag
        return x.replace(/\s*\u2014\s*(?=[.,;:!?])/g, "").replace(/\s*\u2014\s*/g, ", ");
      })
      .join("");
  };
  const run = (s: string) =>
    noEmDash(
      edits.reduce((acc, e) => {
        // Headings carry a space before <br> / between adjacent spans (lib/content.ts headingSpace); edits written
        // against the raw live markup match through the same normalisation.
        const [find, replace] = acc.includes(e.find) ? [e.find, e.replace] : [headingSpace(e.find), headingSpace(e.replace)];
        if (!acc.includes(find)) return acc;
        hits.set(e.find, (hits.get(e.find) ?? 0) + 1);
        return acc.split(find).join(replace);
      }, s),
    );
  const walk = (n: unknown): unknown =>
    typeof n === "string" ? run(n) : Array.isArray(n) ? n.map(walk) : n && typeof n === "object" ? Object.fromEntries(Object.entries(n).map(([k, v]) => [k, walk(v)])) : n;
  // Plan wording (lib/planWording.ts) again after the page's own edits, which may bring old plan copy back in.
  const path = (doc as { path?: string }).path;
  const words = (t: string) => (path && isAuPage(path) ? t : planWording(t));
  const out = { ...doc, sections: doc.sections.map((x) => ({ ...x, html: words(run(x.html)) })), schemaLive: path && isAuPage(path) ? walk(doc.schemaLive) : planWordingDeep(walk(doc.schemaLive)) };
  const stale = edits.filter((e) => !hits.has(e.find));
  if (stale.length) throw new Error(`Live edits no longer match: ${stale.map((e) => e.find.slice(0, 60)).join(" | ")}`);
  return out;
}

/**
 * Live-content page config, with the layout (sections, blocks, order, closing) filled in by the automatic section mapping
 * (lib/serviceLayout.ts). Config fields override the automatic ones; `blocks` merge per key.
 */
export function getLiveService(path: string, sections?: { html: string }[]): LiveServiceData | null {
  const file = join(process.cwd(), "content/services", `${slugOf(path)}.json`);
  if (!existsSync(file)) return null;
  const text = fillPrices(founding(readFileSync(file, "utf8")));
  const raw = JSON.parse(isAuPage(path) ? text : planWording(text, false));
  if (raw.variant !== "live") return null;
  if (!sections) return raw as LiveServiceData;
  const auto = autoLayout(sections);
  const blocks = { ...auto.blocks };
  for (const [k, v] of Object.entries((raw.blocks ?? {}) as Record<string, object>)) blocks[k] = { ...blocks[k], ...v } as (typeof blocks)[string];
  const out = { ...raw, sections: raw.sections ?? auto.sections, order: raw.order ?? auto.order, closing: raw.closing ?? auto.closing, blocks } as LiveServiceData;
  // Guard (2026-11-20): an explicit order must place every live block, so a section can never drop out silently when the
  // automatic mapping changes. Blocks may instead be the closing, decoration, or listed in `skip` (e.g. a duplicate section).
  if (raw.order) {
    const placed = new Set<string>([...out.order, ...(out.closing ? [out.closing] : []), ...((raw.skip as string[] | undefined) ?? []), ...((raw.reviewsMerge as string[] | undefined) ?? [])]);
    const lost = Object.entries(out.blocks).filter(([k, b]) => !placed.has(k) && !out.sections.decor.includes(b.section)).map(([k, b]) => `${k} (s${b.section})`);
    if (lost.length) throw new Error(`${path}: live sections missing from the config order: ${lost.join(", ")}`);
    // A live process section must be placed too: it is not a block, so the check above cannot see it (step 6 pilot).
    if (out.sections.process >= 0 && !out.order.includes("process")) throw new Error(`${path}: live process section (s${out.sections.process}) missing from the config order`);
    const known = new Set(["hero", "trust", "work", "pricing", "process", "faq", "reviews", "auLine", "changes", "band", "videoBox", "geo", ...((raw.extraBlocks as string[] | undefined) ?? []), ...Object.keys(out.blocks)]);
    const stale = out.order.filter((k) => !known.has(k));
    if (stale.length) throw new Error(`${path}: config order names sections that no longer exist: ${stale.join(", ")}`);
  }
  return out;
}

export function getService(path: string): ServiceData | null {
  const file = join(process.cwd(), "content/services", `${slugOf(path)}.json`);
  if (!existsSync(file)) return null;
  const raw = JSON.parse(founding(readFileSync(file, "utf8"))) as ServiceData;
  if ((raw as unknown as { variant?: string }).variant === "live") return null;
  if (raw.pricingCategory === "ai") {
    return JSON.parse(fillPrices(JSON.stringify(raw))) as ServiceData;
  }
  const { fill } = servicePricing(raw.pricingCategory);
  return JSON.parse(planWording(fillPrices(fill(JSON.stringify(raw))))) as ServiceData;
}
