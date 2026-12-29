/**
 * Postbuild plan consistency check (owner 2026-12-12: "pricing must be identical across the whole website").
 *
 * Crawls every built page (.next/server/app, HTML plus /pricing.md and /llms.txt) and lists every place that shows a
 * plan name, a price, a revision count, a delivery time or "source files", with the page URL. Each one is checked
 * against content/pricing.json. The build fails on any mismatch.
 *
 * Not checked (listed as skipped): the AU pages (they keep their AUD plans until the AU phase) and general market
 * ranges ("studios charge $5,000 to $15,000", "most freelancers include 2 revisions").
 *
 * Report: .next/plan-mentions.md (every mention with its verdict). `--out <file>` writes it elsewhere too.
 */
import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import pricing from "../content/pricing.json";
import { isAiPath } from "../lib/aiLaunch";

type Id = "launch" | "growth" | "premium";
type AiId = "spot" | "commercial" | "film" | "hybrid";
type Verdict = "ok" | "FAIL" | "market" | "info";
type Mention = { page: string; kind: string; text: string; verdict: Verdict; why?: string };

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const base = pricing.baseSeconds;
const tiers = pricing.tiers as { id: Id; name: string; price: number; revisions: number; delivery: string }[];
const aiTiers = pricing.ai.tiers as { id: AiId; name: string; length: string; seconds: number; price: number; turnaround: string; badge?: string }[];
const aiMonthly = pricing.ai.monthly;
const aiExtra = pricing.ai.extraLength.price;
const aiAllowedPrices = new Set<number>([
  ...aiTiers.flatMap((t) => [t.price, Math.round(t.price * (1 - pricing.upfrontDiscount)), t.price + aiExtra, t.price + 2 * aiExtra]),
  aiMonthly.price,
  aiExtra,
]);
const AI_NAME_RE = new RegExp(`\\b(${[...aiTiers.map((t) => t.name), aiMonthly.name].map((n) => n.replace(/[+]/g, "\\+").replace(/ /g, "\\s+")).join("|")})\\b`, "g");
const TWO_D_STRICT_RE = new RegExp(`\\b(${tiers.map((t) => t.name.replace(/ /g, "\\s+")).join("|")})\\b(?!\\s+(?:marketing|teams?|stage|strategy|quality|studios?|agenc|brands?))`, "g");
// Plan names from content/pricing.json, plus "Launch" (the first plan's old name, owner renamed it 2026-12-12) so a
// leftover use of the old name is caught below.
const OLD_FIRST = "Launch";
const ALT = [...tiers.map((t) => t.name), OLD_FIRST].map((n) => n.replace(/ /g, "\\s+")).join("|");
const reOf = (src: string, flags = "") => new RegExp(src.replace(/NAMES/g, ALT), flags);
const byName = Object.fromEntries(tiers.map((t) => [t.name, t])) as Record<string, (typeof tiers)[number]>;
const motionDelta = pricing.styleModifiers.find((m) => m.id === "motion")!.delta;
const up = (n: number) => Math.round(n * (1 - pricing.upfrontDiscount));
const at = (price: number, s: number) => {
  const extra = s - base;
  return price + (extra <= pricing.extraLength.freeSeconds ? 0 : Math.round((extra / pricing.extraLength.perSeconds) * pricing.extraLength.price));
};

// Every amount a page may show as one of our prices: each plan at each listed length, both styles, 50/50 or upfront,
// plus the +$500 extra-length step and the motion graphics saving.
const planAmounts = (t: (typeof tiers)[number], lengths: boolean, style: "any" | "motion") => {
  const secs = lengths ? pricing.lengths.map((l) => l.seconds) : [base];
  const deltas = style === "motion" ? [motionDelta] : [0, motionDelta];
  return new Set(secs.flatMap((s) => deltas.flatMap((d) => [at(t.price + d, s), up(at(t.price + d, s))])));
};
const anyPlan = new Set(tiers.flatMap((t) => [...planAmounts(t, true, "any")]));
/** Anime is a custom quote; the owner's "starting from" figures (pricing.json animeFrom, 2026-12-29) are ours only in a sentence about anime. */
const ANIME_FROM = new Set([pricing.animeFrom.rigged, pricing.animeFrom.frameByFrame]);
const ANIME_RE = /\b(anime|frame[- ]by[- ]frame|Moho|Toon Boom|rigged|puppet)\b/i;
anyPlan.add(pricing.extraLength.price);
anyPlan.add(-motionDelta);
// Per-minute guide on the pricing page ("$1,833–$5,500 per finished minute").
anyPlan.add(pricing.costPerMinute.min);
anyPlan.add(pricing.costPerMinute.max);
// "…and $2,000 per minute at 3 minutes": each plan's price per finished minute at each listed length.
for (const t of tiers) for (const l of pricing.lengths) for (const d of [0, motionDelta]) anyPlan.add(Math.round(at(t.price + d, l.seconds) / (l.seconds / 60)));

// Delivery wording per plan: "About 3 weeks" → [3,3], "About 3–4 weeks" → [3,4].
const weeksOf = (s: string) => {
  const m = s.match(/(\d+)(?:\s*(?:–|-|to)\s*(\d+))?\s*weeks?/i);
  return m ? [Number(m[1]), Number(m[2] ?? m[1])] : null;
};
const planWeeks = Object.fromEntries(tiers.map((t) => [t.name, weeksOf(t.delivery)!])) as Record<string, number[]>;
const sameWeeks = (a: number[], b: number[]) => a[0] === b[0] && a[1] === b[1];
// A delivery time with no plan named: allowed if it is one of the plans' times or the full span ("2 to 4 weeks").
const allWeeks = Object.values(planWeeks);
const span = [Math.min(...allWeeks.map((w) => w[0])), Math.max(...allWeeks.map((w) => w[1]))];

const revs = tiers.map((t) => t.revisions);
const revMin = Math.min(...revs);
const revMax = Math.max(...revs);
const NUM: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, "1": 1, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6 };

// Features: which plans include each (pricing.json features rows). Keyword → feature label.
const featureRows = pricing.features as Record<string, string | null>[];
const has = (label: string) => new Set(tiers.filter((t) => featureRows.find((f) => f.label === label)?.[t.id]).map((t) => t.name));
const FEATURE_WORDS: [RegExp, string][] = [
  [/\b(script written|we write (?:the|your) script|writes? the script|adds? the script|scriptwriting included|script included)\b/i, "Script written for you"],
  [/\bad cutdowns?\b/i, "15- and 30-second ad cutdowns"],
  [/\b(square and vertical|vertical versions?|social versions?|social cuts?|9:16)\b/i, "Square and vertical versions"],
  [/\bsubtitles?\b/i, "Subtitles in 2 languages"],
  [/\b(dedicated project manager)\b/i, "Dedicated project manager"],
  // Growth and Premium only (owner 2026-12-12). The free pre-sale call ("book a free strategy call") names no plan.
  [/\bstrategy calls?\b/i, "Strategy call"],
];

// Market and comparison language: the sentence is about the industry, other studios or a general range, not our plans.
const MARKET =
  /\b(market|industry|typical(?:ly)?|average|freelanc\w*|agenc(?:y|ies)|other studios|most studios|many studios|studios (?:charge|typically|usually|often|offer|include|quote)|competitors?|elsewhere|fiverr|upwork|in-house|range[sd]?|between|budget tier|low-end|high-end|mid-range|enterprise studios?|premium studios?|boutique|DIY|template|benchmark|could cost|can cost|costs? anywhere|expect to pay|vs\.?|compared|AU\$|A\$)\b/i;
const NEGATED = /\b(no|not|never|without|isn't|aren't|don't|doesn't|won't|instead of|rather than)\b/i;

// Phrases from the old plans that must never come back.
const RETIRED: [RegExp, string][] = [
  [reOf(String.raw`Everything in Standard|\bboth (?:production )?plans\b|\b(?:Launch|${tiers[0].name}) (?:and|or) Growth(?:,| plans?\b)(?! and Premium)`, "i"), "old two-plan wording"],
  [/Best for ads/, "old badge"],
  [/Need it in about 2 weeks\?/, "Premium note retired once Premium has its own card"],
  [/\b[Cc]ustom (?:projects?|quotes?) from \$/, "custom-quote banner shows no price"],
  [/\b(?:video packs?|subscription plans?|monthly subscription)\b/i, "packs and subscription removed"],
];

const CUSTOM = new Set<string>();
const AU = new Set<string>();
for (const f of readdirSync("content/services")) {
  const d = JSON.parse(readFileSync(join("content/services", f), "utf8")) as { currency?: string; pricingCategory?: string };
  if (d.currency) AU.add(`/${f.replace(/\.json$/, "")}/`);
  if ((pricing.customQuote as string[]).includes(d.pricingCategory ?? "")) CUSTOM.add(`/${f.replace(/\.json$/, "")}/`);
}

function* files(dir: string): Generator<string> {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) yield* files(p);
    else if (f.endsWith(".html") || /(?:pricing\.md|llms\.txt)\.body$/.test(f)) yield p;
  }
}

const decode = (s: string) =>
  s
    .replace(/&#x27;|&#39;|&rsquo;|&lsquo;/g, "'")
    .replace(/&quot;|&#x22;|&ldquo;|&rdquo;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&ndash;/g, "–")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

/**
 * Plan cards (components/pricing/PricingClient PlanCards, article[aria-labelledby=plan-*]) are checked as a whole:
 * name, price (50/50), revision rounds and delivery must be that plan's. Then they are taken out of the sentence scan.
 */
let currentPage = "";
function cards(raw: string, file: string) {
  return raw
    .replace(/<article[^>]*aria-labelledby="ai-plan-monthly"[\s\S]*?<\/article>/g, (html) => {
      const text = decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
      const price = usd(aiMonthly.price);
      const want = [aiMonthly.name, price, aiMonthly.minimum];
      const missing = want.filter((w) => !text.includes(w));
      add(currentPage, "ai monthly card", `${aiMonthly.name}: ${price}/mo (${aiMonthly.minimum})`, missing.length ? "FAIL" : "ok", missing.length ? `AI monthly card missing ${missing.join(", ")} (${file})` : undefined);
      return " ";
    })
    .replace(/<article[^>]*aria-labelledby="ai-plan-(spot|commercial|film|hybrid)"[\s\S]*?<\/article>/g, (html, id: AiId) => {
      const t = aiTiers.find((x) => x.id === id)!;
      const text = decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
      const price = usd(t.price);
      const want = [t.name, price, t.length, t.turnaround];
      const missing = want.filter((w) => !text.includes(w));
      add(currentPage, "ai plan card", `${t.name}: ${price}, ${t.length}, ${t.turnaround}`, missing.length ? "FAIL" : "ok", missing.length ? `AI card missing ${missing.join(", ")} (${file})` : undefined);
      return " ";
    })
    .replace(/<article[^>]*aria-labelledby="plan-(launch|growth|premium)"[\s\S]*?<\/article>/g, (html, id: Id) => {
    const t = tiers.find((x) => x.id === id)!;
    const text = decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
    const motion = currentPage === "/motion-graphics-services/";
    const price = usd(t.price + (motion ? motionDelta : 0));
    const want = [`${t.name} `, price, `${t.revisions} revision rounds per stage`, `${t.delivery} for`];
    const missing = want.filter((w) => !text.includes(w));
    if (/Best value/.test(text) !== Boolean((t as { badge?: string }).badge)) missing.push("Best value badge on Growth only");
    add(currentPage, "plan card", `${t.name}: ${price}, ${t.revisions} rounds, ${t.delivery.toLowerCase()}`, missing.length ? "FAIL" : "ok", missing.length ? `card missing ${missing.join(", ")} (${file})` : undefined);
    return " ";
  }).replace(/<ul[^>]*data-plan="(launch|growth|premium)"[\s\S]*?<\/ul>/g, (html, id: Id) => {
    // The calculator's summary list for the chosen plan.
    const t = tiers.find((x) => x.id === id)!;
    const ok = html.includes(`${t.revisions} revision rounds per stage`);
    add(currentPage, "plan card", `calculator summary (${t.name}): ${t.revisions} rounds`, ok ? "ok" : "FAIL", ok ? undefined : `should say ${t.revisions} revision rounds per stage`);
    return " ";
  });
}

/** Visible text + head (title, description, og) + JSON-LD strings, as sentences. */
function textOf(file: string) {
  const raw = readFileSync(file, "utf8");
  // Markdown and text: one line, one sentence.
  if (!file.endsWith(".html")) return raw.replace(/\n+/g, " . ").replace(/[ \t]+/g, " ");
  const head = [...raw.matchAll(/<title>([\s\S]*?)<\/title>|<meta[^>]+(?:name|property)="(?:description|og:description|og:title|twitter:description)"[^>]+content="([^"]*)"/g)]
    .map((m) => m[1] ?? m[2])
    .join(". ");
  const ld = [...raw.matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap((m) => [...m[1].matchAll(/"(name|description|text|caption|headline|abstract)":"((?:[^"\\]|\\.)*)"/g)].map((x) => ({ k: x[1], v: x[2].replace(/\\"/g, '"').replace(/\\u0026/g, "&") })))
    // An Offer's name and description read as one line ("Growth plan: One 60-second explainer, 4 revision rounds…").
    .map((x, i, all) => (x.k === "name" && all[i + 1]?.k === "description" ? `${x.v}: ` : all[i - 1]?.k === "name" && / plan$/.test(all[i - 1].v) && x.k === "description" ? `${x.v.replace(/\. (?=[A-Z])/g, "; ")}. ` : `${x.v}. `))
    .join("");
  const body = cards(raw, file)
    .replace(/<head[\s\S]*?<\/head>/, " ")
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<template[\s\S]*?<\/template>/g, " ")
    // A table row header reads with its cells: "Growth: Everything done for you…".
    .replace(/<tr[\s\S]*?<\/tr>/g, (row) => ` ${row.split(/<\/t[hd]>/).map((c) => c.replace(/<[^>]+>|✓/g, " ").trim()).filter(Boolean).join(": ")}. `)
    // An inline link or emphasis mid-sentence ("all <a>motion graphics</a> and explainer…") does not end the sentence.
    .replace(/<\/(a|span|strong|em|b|i)>(?=\s*[a-z,;:)])/g, " ")
    .replace(/<\/(p|li|h[1-6]|td|div|section|article|button|a|span|figcaption|dt|dd)>/g, "$&. ")
    .replace(/<[^>]+>/g, " ");
  return decode(`${head}. ${ld}. ${body}`).replace(/\s+/g, " ");
}

const sentences = (t: string) =>
  t
    .split(/(?<=[.!?])\s+(?=[A-Z$"(0-9])|\s\.\s/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);

// A plan name used as a plan, not "Launch your product" or "Premium studios".
const PLAN_RE = reOf(String.raw`(?<!-)\b(NAMES)\b(?!\s+Systems|\s+(?:your(?! script)|a |an |the |in |studios?|agenc|explainer studios?|animation|tier|packages?|brands?|quality|US|plans? for|pricing tier))`, "g");
const PLAN_CTX = reOf(String.raw`plan|\$|revision|week|script|includ|adds?|deliver|cutdown|vertical|subtitle|source|storyboard|NAMES`);
const TWO = reOf(String.raw`\b(NAMES)\b[\s\S]*\b(NAMES)\b`);
const ON = reOf(String.raw`\b(on|with|choose|pick|our)\s+(NAMES)\b`);
const VERB = reOf(String.raw`\b(NAMES)\s+(?:includes?|adds?|gives|delivers|comes with|has)\b`);
const planNames = (s: string) => [...new Set([...s.matchAll(PLAN_RE)].filter((m) => (m.index! <= 12 && s[m.index! + m[1].length] === ":") || /^Magic Motion Studio:\s*$/.test(s.slice(0, m.index!)) || PLAN_CTX.test(s.slice(m.index!, m.index! + 160)) && (/(plan|\$)/i.test(s) || TWO.test(s) || ON.test(s) || VERB.test(s))).map((m) => m[1].replace(/\s+/g, " ")))];

const mentions: Mention[] = [];
const add = (page: string, kind: string, text: string, verdict: Verdict, why?: string) => mentions.push({ page, kind, text: text.length > 220 ? `${text.slice(0, 217)}…` : text, verdict, why });

const root = ".next/server/app";
if (!existsSync(root)) {
  console.error("plan consistency: no build found at .next/server/app");
  process.exit(1);
}
let pagesChecked = 0;
for (const file of files(root)) {
  const rel = file.slice(root.length + 1);
  if (/^_|\/_|^(?:_not-found|_global-error)/.test(rel)) continue;
  const page = rel.endsWith(".body") ? `/${rel.replace(/\.body$/, "")}` : `/${rel.replace(/\.html$/, "").replace(/^index$/, "")}/`.replace(/\/+$/, "/");
  pagesChecked++;
  currentPage = page;
  const text = textOf(file);
  if (AU.has(page)) {
    if (/\$|revision|weeks?\b|source files|\b(Launch|Growth|Premium)\b/.test(text)) add(page, "page", "AU page: AUD plans kept until the AU phase", "info", "skipped (AU)");
    continue;
  }
  if (isAiPath(page)) {
    const seenAi = new Set<string>();
    for (const s of sentences(text)) {
      if (seenAi.has(s)) continue;
      seenAi.add(s);
      // 2D plan names must never appear on AI pages.
      for (const m of s.matchAll(TWO_D_STRICT_RE)) {
        add(page, "2d-on-ai", s, "FAIL", `2D plan name "${m[1]}" must not appear on an AI page`);
      }
      const market = MARKET.test(s.replace(/Magic Motion Studio/g, ""));
      // Validate AI prices against pricing.ai.tiers.
      for (const m of s.matchAll(/(?<![A-Z])\$(\d{1,3}(?:,\d{3})+|\d+)(?:\s*(?:k|K)\b)?/g)) {
        const n = Number(m[1].replace(/,/g, ""));
        const after = s.slice(m.index! + m[0].length, m.index! + m[0].length + 8);
        const before = s.slice(Math.max(0, m.index! - 8), m.index!);
        const ranged = /^\s*(?:to|–|-)\s*\$/.test(after) || /(?:to|–|-)\s*$/.test(before);
        if (/^[.\d]*\s*(?:million|billion|[MBK]\b)|^\.\d/i.test(s.slice(m.index! + m[0].length))) continue;
        if (market || ranged || n >= 10000 || /budget/i.test(s.slice(Math.max(0, m.index! - 30), m.index!)) || /^(?:Under \$|\$[\d,]+-\$|\$10,000\+)/.test(s.slice(m.index! - 6))) {
          add(page, "ai price", s, market || ranged || n >= 10000 ? "market" : "info");
          continue;
        }
        const ok = aiAllowedPrices.has(n);
        add(page, "ai price", s, ok ? "ok" : "FAIL", ok ? undefined : `${usd(n)} is not a published AI package price`);
      }
      // Validate package turnaround if a single AI package name is paired with a day/week figure.
      const aiNames = [...new Set([...s.matchAll(AI_NAME_RE)].map((m) => m[1].replace(/\s+/g, " ")))];
      if (aiNames.length === 1 && !market) {
        const pkg = aiTiers.find((t) => t.name === aiNames[0]);
        if (pkg) {
          const turns = [...s.matchAll(/\b(\d+\s+business\s+days?|\d+\s+weeks?)\b/gi)]
            .map((m) => m[1].toLowerCase())
            .filter((x) => x !== "1 business day");
          if (turns.length) {
            const ok = turns.includes(pkg.turnaround.toLowerCase());
            add(page, "ai turnaround", s, ok ? "ok" : "FAIL", ok ? undefined : `${pkg.name} turnaround is ${pkg.turnaround}`);
          }
        }
      }
    }
    continue;
  }
  // On non-AI HTML pages, AI package names must never appear inside a 2D price table.
  if (file.endsWith(".html")) {
    const rawHtml = readFileSync(file, "utf8");
    for (const tbl of rawHtml.matchAll(/<table\b[\s\S]*?<\/table>/gi)) {
      const tblText = decode(tbl[0].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
      if (TWO_D_STRICT_RE.test(tblText)) {
        TWO_D_STRICT_RE.lastIndex = 0;
        const aiHit = tblText.match(AI_NAME_RE);
        AI_NAME_RE.lastIndex = 0;
        if (aiHit) add(page, "ai-in-2d-table", tblText.slice(0, 180), "FAIL", `AI package "${aiHit[0]}" appears inside a 2D price table`);
      }
    }
  }
  const motionPage = page === "/motion-graphics-services/";
  const seen = new Set<string>();
  let carried: string[] = [];
  for (const s of sentences(text)) {
    if (seen.has(s)) continue;
    seen.add(s);
    const own = planNames(s);
    // "Growth is $4,000 … You get 4 revision rounds": a sentence with no plan name continues the one before it.
    const plans = own.length ? own : /^(You|It|This plan|That plan|The plan)\b/.test(s) ? carried : [];
    carried = own.length ? own : carried;
    if (own.includes(OLD_FIRST)) add(page, "plan name", s, "FAIL", `old plan name "${OLD_FIRST}": the plan is now "${tiers[0].name}"`);
    const market = MARKET.test(s.replace(/Magic Motion Studio/g, ""));

    for (const [re, why] of RETIRED) if (re.test(s) && !NEGATED.test(s)) add(page, "retired", s, "FAIL", why);

    // Prices.
    for (const m of s.matchAll(/(?<![A-Z])\$(\d{1,3}(?:,\d{3})+|\d+)(?:\s*(?:k|K)\b)?/g)) {
      const n = Number(m[1].replace(/,/g, ""));
      const after = s.slice(m.index! + m[0].length, m.index! + m[0].length + 8);
      const before = s.slice(Math.max(0, m.index! - 8), m.index!);
      const ranged = /^\s*(?:to|–|-)\s*\$/.test(after) || /(?:to|–|-)\s*$/.test(before);
      const ours =
        plans.length > 0 ||
        /\b(our|we|Magic Motion|with your script|with ours|explainers? from|plans? (?:start|from)|per extra|upfront|50\/50)\b/i.test(s.slice(Math.max(0, m.index! - 90), m.index! + 60));
      if (/^[.\d]*\s*(?:million|billion|[MBK]\b)|^\.\d/i.test(s.slice(m.index! + m[0].length))) continue;
      if (!ours || (market && plans.length === 0) || ranged || n >= 10000 || /budget/i.test(s.slice(Math.max(0, m.index! - 30), m.index!)) || /^(?:Under \$|\$[\d,]+-\$|\$10,000\+)/.test(s.slice(m.index! - 6))) {
        add(page, "price", s, market || ranged || n >= 10000 ? "market" : "info", ranged ? "range" : undefined);
        continue;
      }
      // A length is named, or the line is a by-length table row ("Launch (your script): $3,500: $4,000: …").
      const lengths = /\b(90|120|180)[- ]?sec|\b[23][- ]min|minute|extra/i.test(s) || (s.match(/\$\d/g) ?? []).length >= 3;
      let ok: boolean;
      if (plans.length === 1) {
        // The amount right after the plan name, or the sentence's only amount, belongs to that plan.
        ok = planAmounts(byName[plans[0]], lengths, motionPage ? "motion" : "any").has(n) || anyPlan.has(n);
        const direct = s.match(new RegExp(`\\b${plans[0]}\\b(?: plan)?(?: is| at| costs?| for| starts at| from)*:?\\s*\\(?\\$([\\d,]+)`));
        if (direct) ok = planAmounts(byName[plans[0]], lengths, motionPage ? "motion" : "any").has(Number(direct[1].replace(/,/g, "")));
      } else ok = anyPlan.has(n);
      if (!ok && ANIME_FROM.has(n) && ANIME_RE.test(s)) ok = true;
      add(page, "price", s, ok ? "ok" : "FAIL", ok ? undefined : `${usd(n)} is not a published plan price`);
    }

    // Statements about our own explainer plans (not other formats, other studios or a general guide).
    const aboutUs =
      plans.length > 0 ||
      (/\b(we|our|us|Magic Motion|included|includes|every project|every production|every video|as standard|per stage)\b/i.test(s) &&
        !/\b(studios?|freelancers?|agenc(?:y|ies)|most|typical|professional standard|assume|anime|3D|VTuber|manga|frame-by-frame|trailer|pilot|series|emotes?)\b/i.test(s.replace(/Magic Motion Studio/g, "")));

    // Revision counts.
    for (const m of s.matchAll(/\b(unlimited|one|two|three|four|five|six|\d)(?:\s*(?:to|–|-)\s*(three|four|five|six|\d))?\s+(?:included\s+)?(?:rounds? of revisions?|revision rounds?|revisions?)\b/gi)) {
      const lo = NUM[m[1].toLowerCase()];
      const hi = m[2] ? NUM[m[2].toLowerCase()] : lo;
      if (/unlimited/i.test(m[1])) {
        const claim = /\b(we (?:offer|include|give)|our plans? (?:include|offer)|includes? unlimited|unlimited revisions (?:are )?included|with unlimited)\b/i.test(s) && !NEGATED.test(s) && !market;
        add(page, "revisions", s, claim ? "FAIL" : "market", claim ? "we never promise unlimited revisions" : undefined);
        continue;
      }
      if ((market && plans.length === 0) || !aboutUs) {
        add(page, "revisions", s, market ? "market" : "info");
        continue;
      }
      let ok: boolean;
      if (plans.length === 1) ok = lo === hi && lo === byName[plans[0]].revisions;
      else if (plans.length > 1) ok = revs.includes(lo) && revs.includes(hi);
      else ok = lo === revMin && hi === revMax;
      add(page, "revisions", s, ok ? "ok" : "FAIL", ok ? undefined : plans.length === 1 ? `${plans[0]} has ${byName[plans[0]].revisions} rounds` : `say ${revMin} to ${revMax} rounds (by plan)`);
    }
    if (/\brevision rounds? per stage|\brounds per stage/i.test(s) && !/\d|three|four|five/i.test(s)) add(page, "revisions", s, "info");

    // Delivery times.
    for (const m of s.matchAll(/\b(\d+)(?:\s*(?:–|-|to)\s*(\d+))?[- ]weeks?\b/gi)) {
      const w = [Number(m[1]), Number(m[2] ?? m[1])];
      const ctx = s.slice(Math.max(0, m.index! - 120), m.index! + 60);
      if (!/\b(deliver|turnaround|brief to final|timeline|fixed|in about|about|weeks?, brief|ready in|takes?)\b/i.test(ctx) || market || !aboutUs) {
        add(page, "delivery", s, market ? "market" : "info");
        continue;
      }
      let ok: boolean;
      if (plans.length === 1) ok = sameWeeks(w, planWeeks[plans[0]]);
      else ok = allWeeks.some((x) => sameWeeks(w, x)) || sameWeeks(w, span) || (w[0] >= span[0] && w[1] <= span[1]);
      add(page, "delivery", s, ok ? "ok" : "FAIL", ok ? undefined : plans.length === 1 ? `${plans[0]} is ${byName[plans[0]].delivery.toLowerCase()}` : `not a plan delivery time`);
    }

    // Source files: included on every plan.
    if (/source files/i.test(s)) {
      const extra = /\b((?<!per )extra|additional fee|add-on|billed|upgrade|not included|charged|costs? more|\+\$)\b/i.test(s) && !/\bno (?:additional|extra)\b|\bat no\b|\bnot (?:billed|charged)\b/i.test(s) && (plans.length > 0 || /\b(our|we|Magic Motion)\b/.test(s));
      // Plan names are masked first: "Animate Only" is a name, not "only some plans".
      const unnamed = s.replace(reOf(String.raw`\b(NAMES)\b`, "g"), "PLAN");
      const onlySome = /\bsource files\b[^.]*\bonly\b|\bonly\b[^.]*\bsource files\b/i.test(unnamed) && plans.length > 0;
      add(page, "source files", s, market ? "market" : extra || onlySome ? (market ? "market" : "FAIL") : "ok", extra || onlySome ? "source files are included on every plan" : undefined);
    }

    // What each plan includes.
    if (plans.length) {
      for (const [re, label] of FEATURE_WORDS) {
        if (!re.test(s) || NEGATED.test(s) || market) continue;
        const on = has(label);
        const bad = plans.length === 1 && !on.has(plans[0]) && !/\b(your own|you bring|bring your|from your)\b/i.test(s);
        add(page, "includes", s, bad ? "FAIL" : "ok", bad ? `${plans[0]} does not include "${label}"` : undefined);
      }
      if (/Best value/.test(s)) {
        const near = s.slice(Math.max(0, s.indexOf("Best value") - 80), s.indexOf("Best value") + 40);
        const names = [...near.matchAll(reOf(String.raw`\b(NAMES)\b`, "g"))].map((m) => m[1].replace(/\s+/g, " "));
        add(page, "badge", s, names.includes("Growth") || names.length === 0 ? "ok" : "FAIL", names.includes("Growth") ? undefined : "Best value belongs to Growth only");
      }
      if (!mentions.some((x) => x.page === page && x.text === s)) add(page, "plan name", s, "info");
    }
    // "every plan / all plans" claims must hold for all three.
    const every = s.match(/\b(every plan|all plans|each plan|all three plans|on every video)\b/i);
    if (every && !market) {
      for (const [re, label] of FEATURE_WORDS) {
        if (re.test(s) && !NEGATED.test(s) && has(label).size < tiers.length) add(page, "includes", s, "FAIL", `"${label}" is not on every plan`);
      }
    }
    // No plan includes a dedicated project manager (owner 2026-12-12). Market and advice copy ("a professional studio
    // assigns a dedicated project manager") is fine; a claim about our plans is not.
    if (/dedicated project manager/i.test(s) && !market && (plans.length > 0 || /\b(we|our|us|Magic Motion|every plan|all plans)\b/i.test(s.replace(/Magic Motion Studio's? (?:assigns|offers)/g, "")))) add(page, "includes", s, "FAIL", "no plan includes a dedicated project manager");
    // Growth and Premium extras (social versions, ad cutdowns, square and vertical versions) said to be included with no
    // plan named: "Social versions included." reads as every plan, which Launch is not (owner 2026-12-12).
    // Questions and buyer advice ("are social cuts included?", "should be included", "confirm the package includes") are not
    // our claims; custom-quote pages (anime, 3D) have no plans.
    // A past project's scope ("Project: 4-video series… social cuts included") describes that client's order, not a plan.
    const advice = /\?\s*$|\b(should|confirm|ask|check whether|make sure)\b/i.test(s) || /^Project:/.test(s);
    if (!plans.length && !market && !advice && !CUSTOM.has(page) && !NEGATED.test(s) && !/\b(Growth|Premium)\b/.test(s)) {
      const included = /\b(includ(?:ed|es|ing)?|come with|comes with|with us|as standard|at no extra|free)\b/i;
      for (const [re, label] of FEATURE_WORDS.filter(([, l]) => l === "15- and 30-second ad cutdowns" || l === "Square and vertical versions")) {
        if (re.test(s) && included.test(s) && (aboutUs || /\bwith us\b/i.test(s))) add(page, "includes", s, "FAIL", `"${label}" shown as included without naming Growth and Premium`);
      }
    }
  }
}

// The price file agrees with itself.
for (const c of pricing.categories) {
  const want = c.id === "motion" ? tiers.map((t) => t.price + motionDelta) : tiers.map((t) => t.price);
  if (want.join() !== [c.starter, c.pro, c.premium].join()) add("content/pricing.json", "price file", `category ${c.id}`, "FAIL", `should be ${want.join("/")}`);
}
for (let i = 1; i < aiTiers.length; i++) {
  if (!(aiTiers[i - 1].price < aiTiers[i].price)) add("content/pricing.json", "ai price file", `${aiTiers[i - 1].name} / ${aiTiers[i].name}`, "FAIL", "AI tier prices must rise");
}

const fails = mentions.filter((m) => m.verdict === "FAIL");
const counts = (v: Verdict) => mentions.filter((m) => m.verdict === v).length;
const esc = (s: string) => s.replace(/\|/g, "\\|");
const report = [
  `# Plan mentions in the built site`,
  ``,
  `Generated by scripts/check-plan-consistency.ts from content/pricing.json: ${tiers[0].name} ${usd(tiers[0].price)}, Growth ${usd(tiers[1].price)}, Premium ${usd(tiers[2].price)} (motion graphics ${usd(-motionDelta)} less), revisions ${revs.join("/")}, delivery ${tiers.map((t) => t.delivery.toLowerCase()).join(" / ")}.`,
  ``,
  `${pagesChecked} pages. ${counts("ok")} match, ${fails.length} mismatches, ${counts("market")} market ranges or other studios (not checked), ${counts("info")} other mentions (no plan claim). AU pages skipped: ${[...AU].join(", ")}.`,
  ``,
  `| Page | Kind | Verdict | Text |`,
  `|---|---|---|---|`,
  ...mentions.sort((a, b) => a.page.localeCompare(b.page)).map((m) => `| ${m.page} | ${m.kind} | ${m.verdict}${m.why ? ` (${esc(m.why)})` : ""} | ${esc(m.text)} |`),
  ``,
].join("\n");
writeFileSync(".next/plan-mentions.md", report);
const outAt = process.argv.indexOf("--out");
if (outAt > 0) writeFileSync(process.argv[outAt + 1], report);

console.log(`plan consistency: ${pagesChecked} pages, ${counts("ok")} match, ${fails.length} mismatches, ${counts("market")} market, ${counts("info")} other (report: .next/plan-mentions.md)`);
for (const f of fails) console.log(`  ${f.page} [${f.kind}] ${f.why}: ${f.text}`);
process.exit(fails.length ? 1 : 0);
