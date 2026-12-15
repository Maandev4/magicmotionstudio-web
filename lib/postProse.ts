import "server-only";
import * as cheerio from "cheerio";
import type { AnyNode } from "domhandler";

const norm = (s: string) => s.replace(/\s+/g, " ").trim();
const leaf = ($: cheerio.CheerioAPI, e: AnyNode) => $(e).is("div") && $(e).children().filter((_, c) => !$(c).is("a, b, strong, em, i, span, br, sup, sub, small")).length === 0 && !!norm($(e).text());
const statValue = (t: string) => t.length <= 14 && /^[~≈<>+$¥€£#]?\d/.test(t);

/**
 * Blog prose (Phase 1 step 5): live posts carry small div blocks inside their narrative sections (stat strips, label +
 * description lists, "Quick Answer" labels, loose text blocks). This only adds classes so .post-prose can style them;
 * no word, link or image is added, moved or removed. Tables get a .swipe wrapper for the mobile scroll hint.
 */
export function enhanceProse(html: string): string {
  const $ = cheerio.load(html, null, false);
  $("table").wrap('<div class="swipe"></div>');
  // Stat strips: a div whose 2+ children are each [value leaf, label leaf], values numeric ("80%+", "$9,680", "4").
  $("div").each((_, g) => {
    const kids = $(g).children();
    if (kids.length < 2) return;
    const pairs = kids.toArray().every((k) => {
      const c = $(k).children();
      return $(k).is("div") && c.length >= 2 && c.length <= 3 && c.toArray().every((x) => leaf($, x)) && statValue(norm(c.eq(0).text()));
    });
    if (!pairs) return;
    $(g).addClass("pp-stats");
    kids.each((_, k) => {
      $(k).addClass("pp-stat");
      $(k).children().eq(0).addClass("pp-stat-value");
      $(k).children().slice(1).addClass("pp-stat-label");
    });
  });
  // Label + description lists: 2+ sibling pairs of [short leaf title, longer leaf text] directly in one div.
  $("div").each((_, g) => {
    if ($(g).hasClass("pp-stats")) return;
    const kids = $(g).children().toArray();
    if (kids.length < 4 || kids.length % 2) return;
    let ok = true;
    for (let i = 0; i < kids.length; i += 2) {
      const a = norm($(kids[i]).text());
      const b = norm($(kids[i + 1]).text());
      if (!leaf($, kids[i]) || !leaf($, kids[i + 1]) || a.split(" ").length > 6 || b.split(" ").length < 4) ok = false;
    }
    if (!ok) return;
    $(g).addClass("pp-defs");
    kids.forEach((k, i) => $(k).addClass(i % 2 ? "pp-def-text" : "pp-def-title"));
  });
  // Chip rows: a div holding only 2+ spans and no loose text ("Slack", "Dropbox", … with no separators).
  $("div").each((_, e) => {
    const c = $(e).contents().toArray();
    const spans = c.filter((n) => $(n).is("span") && !!norm($(n).text()));
    if (spans.length >= 2 && c.every((n) => $(n).is("span") || (n.type === "text" && !norm((n as unknown as { data: string }).data)))) $(e).addClass("pp-chips");
  });
  // "Quick Answer" label + the paragraph after it as one callout card (owner 2026-12-03). Wraps, never rewrites.
  $("div, p, span").filter((_, e) => /^quick answer:?$/i.test(norm($(e).text())) && !$(e).children().not("svg").length).each((_, e) => {
    const label = $(e);
    const body = label.next("p, div");
    if (!body.length || label.closest(".pp-qa").length) return;
    label.addClass("pp-qa-label");
    body.addClass("pp-qa-body");
    label.add(body).wrapAll('<div class="pp-qa"></div>');
  });
  // Remaining leaf divs: short ones are labels ("Quick Answer", "Phase 01"), longer ones read as paragraphs.
  $("div").each((_, e) => {
    if (!leaf($, e) || $(e).is("[class]") || $(e).closest(".pp-stats, .pp-defs, .pp-qa").length) return;
    $(e).addClass(norm($(e).text()).split(" ").length <= 6 ? "pp-label" : "pp-text");
  });
  return $.html();
}
