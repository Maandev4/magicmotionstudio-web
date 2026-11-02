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
export const liveHtml = (html: string) => stripHeldClaims(faqToDetails(dedupeClones(stripBlocked(stripH1Marker(html))).html));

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
const HELD = [/one of the only US/i, /only ever 5-star/i, /1,?000\+ brands/i, /96% of people/i, /3-minute watch time/i, /2M\+/];
const STATUS = /^(You['’]re all set!|Got it\b|Something went wrong)/i;

export function stripHeldClaims(html: string): string {
  const $ = cheerio.load(html, null, false);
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
