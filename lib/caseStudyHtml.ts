import "server-only";
import * as cheerio from "cheerio";
import type { Element } from "domhandler";

const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu;

/**
 * Normalizes imported WordPress case-study HTML into structured, agency-grade markup
 * while keeping 100% of live words, headings, internal links, and images intact for SEO parity.
 */
export function formatCaseStudyHtml(html: string): string {
  const $ = cheerio.load(html, null, false);

  // 1. Ensure a space around <br> inside headings so words never glue together.
  $("h1 br, h2 br, h3 br").each((_, br) => {
    $(br).before(" ");
  });

  // 2. Replace standalone decorative emoji nodes with a clean studio dot, and strip leading emojis from labels.
  $("div, span, p, h2, h3, h4, strong").each((_, el) => {
    const node = $(el);
    if (node.children().length) return;
    const raw = node.text();
    if (!EMOJI_RE.test(raw)) return;
    const cleaned = raw.replace(EMOJI_RE, "").replace(/\s+/g, " ").trim();
    if (!cleaned) {
      node.replaceWith('<span class="cs-dot" aria-hidden="true"></span>');
    } else {
      node.text(cleaned);
    }
  });

  // 3. Transform numbered scene/step cards: div > [div "01", div > [div title, div body]]
  const isStepCard = (el: Element) => {
    const k = $(el).children();
    if (k.length !== 2) return false;
    const num = k.eq(0);
    const body = k.eq(1);
    return (
      num.is("div, span") &&
      !num.children().length &&
      /^\d{1,2}$/.test(num.text().trim()) &&
      body.is("div") &&
      body.children().length >= 2 &&
      body.children().eq(0).is("div, h3, h4, strong")
    );
  };

  $("div").each((_, parent) => {
    const kids = $(parent).children().toArray();
    if (kids.length < 2 || !kids.every((k) => k.type === "tag" && isStepCard(k as Element))) return;
    const items = kids
      .map((k) => {
        const c = $(k).children();
        const num = c.eq(0).text().trim().padStart(2, "0");
        const b = c.eq(1).children();
        const title = b.eq(0).html() ?? "";
        const rest = b
          .slice(1)
          .toArray()
          .map((x) => `<p>${$(x).html() ?? ""}</p>`)
          .join("");
        return `<li class="cs-step"><span class="cs-step-num">${num}</span><div class="cs-step-body"><strong class="cs-step-title">${title}</strong>${rest}</div></li>`;
      })
      .join("");
    $(parent).replaceWith(`<ol class="cs-steps">${items}</ol>`);
  });

  // 4. Transform spec/meta grids: div > [div > [div label, div value], ...]
  const isSpecPair = (el: Element) => {
    const k = $(el).children();
    if (k.length !== 2) return false;
    if (!k.eq(0).is("div, span") || !k.eq(1).is("div, span")) return false;
    if (k.eq(0).children().length || k.eq(1).children().length) return false;
    const a = k.eq(0).text().trim();
    const b = k.eq(1).text().trim();
    return a.length > 0 && a.length <= 28 && b.length > 0 && b.length <= 70;
  };

  $("div").each((_, parent) => {
    const kids = $(parent).children().toArray();
    if (kids.length < 2 || kids.length > 8 || !kids.every((k) => k.type === "tag" && isSpecPair(k as Element))) return;
    const items = kids
      .map((k) => {
        const c = $(k).children();
        return `<div class="cs-spec"><dt>${c.eq(0).html()}</dt><dd>${c.eq(1).html()}</dd></div>`;
      })
      .join("");
    $(parent).replaceWith(`<dl class="cs-specs">${items}</dl>`);
  });

  // 5. Transform run-together pill/tag strips: div > [span, span, ...] with no own text
  $("div, p").each((_, el) => {
    const node = $(el);
    const kids = node.children().toArray();
    if (kids.length < 2) return;
    if (!kids.every((k) => k.type === "tag" && ["span", "a"].includes((k as Element).tagName))) return;
    const ownText = node
      .contents()
      .toArray()
      .filter((n) => n.type === "text" && $(n).text().trim().length > 0);
    if (ownText.length) return;
    const texts = kids.map((k) => $(k).text().trim());
    if (!texts.every((t) => t.length > 0 && t.length <= 45)) return;
    const items = kids.map((k) => `<li class="cs-pill">${$(k).html()}</li>`).join("");
    node.replaceWith(`<ul class="cs-pills">${items}</ul>`);
  });

  // 6. Remove empty SVG wave/divider noise while keeping images and iframes.
  $("svg").each((_, s) => {
    if (!$(s).closest("a, button").length) $(s).remove();
  });

  return $.html();
}
