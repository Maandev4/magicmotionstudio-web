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
