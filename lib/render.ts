import type { Doc } from "@/lib/content";
import "server-only";
import * as cheerio from "cheerio";
import blocked from "@/content/blocked-media.json";

/** C1 (SEO-AUDIT §8): carousels render cloned slides. Drop any element that is an exact copy of an earlier sibling. */
export function dedupeClones(html: string): { html: string; removed: number } {
  const $ = cheerio.load(html, null, false);
  let removed = 0;
  $("*").each((_, el) => {
    const seen = new Set<string>();
    $(el)
      .children()
      .each((_, c) => {
        const key = $.html(c);
        if (key.length < 40) return;
        if (seen.has(key)) {
          $(c).remove();
          removed++;
        } else seen.add(key);
      });
  });
  return { html: $.html(), removed };
}

/** The live H1 is rendered by the template; drop the placeholder the importer left in the hero. */
export const stripH1Marker = (html: string) => html.replace(/<div data-h1=""><\/div>/g, "");


const BLOCK = new RegExp(blocked.patterns.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "i");
export const isBlocked = (src: string) => BLOCK.test(src);

/** Owner exclusions: remove media that references a blocked file, plus any wrapper left with no text. */
export function stripBlocked(html: string): string {
  if (!BLOCK.test(html)) return html;
  const $ = cheerio.load(html, null, false);
  $("video, img, iframe, source, a").each((_, el) => {
    const $el = $(el);
    const ref = [$el.attr("src"), $el.attr("poster"), $el.attr("href"), $el.attr("data-src")].filter(Boolean).join(" ");
    if (!BLOCK.test(ref)) return;
    let target = el.tagName === "source" ? $el.parent() : $el;
    while (target.parent().length && !target.parent().text().trim() && target.parent().find("video, img, iframe").length <= 1) target = target.parent();
    target.remove();
  });
  return $.html();
}

/** Live FAQ widgets are <button>Question</button><div>Answer</div> pairs (JS accordions).
 *  Turn each pair into native <details>/<summary> so every answer stays in the DOM without JS. */
export function faqToDetails(html: string): string {
  if (!/<button/i.test(html)) return html;
  const $ = cheerio.load(html, null, false);
  $("button").each((_, b) => {
    const $b = $(b);
    const q = $b.text().replace(/\s+/g, " ").trim();
    const $a = $b.next();
    if (!q.endsWith("?") || !$a.length || !$a.text().trim()) return;
    $b.replaceWith(`<details class="faq"><summary><h3>${$b.find("span").first().html() ?? q}</h3></summary><div>${$a.html()}</div></details>`);
    $a.remove();
  });
  return $.html();
}

/** Full render pipeline for imported live copy inside a template. */
export const liveHtml = (html: string) => statTiles(stripHeldClaims(faqToDetails(stripPopups(dedupeClones(stripBlocked(stripH1Marker(html))).html))));

/** Live form shells also carry their hidden success/error messages. Keep only the heading and its intro line. */
export function formHead(html: string): string {
  const $ = cheerio.load(html, null, false);
  $("[data-form]").each((_, f) => {
    const $f = $(f);
    const h = $f.find("h2, h3").first();
    const keep = h.length ? [h, h.next("p")] : [];
    $f.empty();
    keep.forEach((k) => k.length && $f.append(k));
  });
  return $.html();
}

// Owner-held claims (2026-11-02, SEO-AUDIT C5): drop any sentence that makes them until the owner confirms.
const HELD = [/one of the only US/i, /only ever 5-star/i, /1,?000\+ brands/i, /96% of people/i, /3-minute watch time/i];

// Owner-approved wording (2026-11-03): location line and views claim (sources: content/claims-sources.md).
const REWRITE: [RegExp, string][] = [
  [/We are not based in New York and we do not pretend to be\./g, "We are a New York-based distributed studio."],
  [/\bBased in NYC since 2014\b/g, "New York-based distributed studio since 2014"],
  [/\bBased in NYC\b/g, "New York-based distributed studio"],
  [/\bBased in New York, we\b/g, "As a New York-based distributed studio, we"],
  [/\bis a New York-based animation production company\b/g, "is a New York-based distributed studio"],
  [/\bis based in New York but\b/g, "is a New York-based distributed studio, and"],
  [/\bBased in New York\./g, "New York-based distributed studio."],
  [/2M\+/g, "3M+"],
  [/views on client platforms/gi, "views across client videos"],
];
const STATUS = /^(You['’]re all set!|Got it\b|Something went wrong)/i;

export function stripHeldClaims(input: string): string {
  // Claims split across inline markup ("2M<span>+</span>", "Views on client<br>platforms").
  const html = input.replace(/2M(\s*<span>)?\s*\+/g, "3M$1+").replace(/Views on client(\s*<br\s*\/?>\s*)platforms/gi, "Views across$1client videos");
  const $ = cheerio.load(html, null, false);
  $("*")
    .contents()
    .each((_, n) => {
      if (n.type !== "text") return;
      const node = n as unknown as { data: string };
      for (const [re, to] of REWRITE) node.data = node.data.replace(re, to);
    });
  $("*")
    .contents()
    .each((_, n) => {
      if (n.type !== "text") return;
      const t = (n as unknown as { data: string }).data;
      if (!HELD.some((r) => r.test(t))) return;
      (n as unknown as { data: string }).data = t
        .split(/(?<=[.!?])\s+/)
        .filter((s) => !HELD.some((r) => r.test(s)))
        .join(" ");
    });
  // Sentences split across inline tags: remove the smallest block that still contains a held claim.
  $("p, li").each((_, el) => {
    if (HELD.some((r) => r.test($(el).text()))) $(el).remove();
  });
  // Stat tiles ("2M+" / "Views on client platforms") are short blocks, not sentences.
  $("div").each((_, el) => {
    const t = $(el).text().trim();
    if (t.length < 90 && HELD.some((r) => r.test(t)) && !$(el).find("div").filter((_, c) => HELD.some((r) => r.test($(c).text()))).length) $(el).remove();
  });
  // Hidden form success/error states from the old site.
  $("div, p, span").each((_, el) => {
    if (STATUS.test($(el).text().trim()) && $(el).text().length < 400) $(el).remove();
  });
  return $.html();
}

/** Old popup/lightbox markup: close glyphs, empty players, src-less iframes. */
export function stripPopups(html: string): string {
  const $ = cheerio.load(html, null, false);
  $("iframe:not([src]), iframe[src=''], video:not([src]):not(:has(source))").remove();
  $("*").each((_, el) => {
    const $el = $(el);
    if (/^[✕×✖]$/.test($el.text().trim())) {
      let t = $el;
      while (t.parent().length && /^[✕×✖]?$/.test(t.parent().text().trim())) t = t.parent();
      t.remove();
    }
  });
  return $.html();
}

/** Rows of short "value / label" items (1,000+ · Videos produced) become stat tiles. */
export function statTiles(html: string): string {
  const $ = cheerio.load(html, null, false);
  $("div, ul").each((_, el) => {
    const kids = $(el).children().toArray();
    if (kids.length < 2 || kids.length > 6) return;
    const ok = kids.every((k) => {
      const t = $(k).text().replace(/\s+/g, " ").trim();
      return t.length > 0 && t.length <= 48 && /^[\d$£€][\d,.]*\s*[+%kKMx★'’]?|^Since\b/.test(t) && !$(k).find("h2, h3, p p, img").length;
    });
    if (ok) {
      $(el).addClass("stat-row");
      kids.forEach((k) => $(k).addClass("stat"));
    }
  });
  return $.html();
}

/** Text-only rendering for pages whose gallery is replaced by the portfolio grid. */
export function textOnly(html: string): string {
  const $ = cheerio.load(html, null, false);
  $("img, video, iframe, picture, figure:not(:has(figcaption))").remove();
  return $.html();
}

/** The same owner-approved wording rules for plain strings (meta descriptions, OG text). */
export const rewriteText = (t: string) => REWRITE.reduce((acc, [re, to]) => acc.replace(re, to), t);

export const readMinutes = (doc: Doc) => {
  const text = cheerio.load(doc.sections.map((s) => liveHtml(s.html)).join(" ")).root().text();
  return Math.max(1, Math.round(text.split(/\s+/).length / 230));
};
