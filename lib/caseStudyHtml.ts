import "server-only";
import * as cheerio from "cheerio";
import type { AnyNode, Element } from "domhandler";

const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu;

export type CaseStudySection = {
  kind: "snapshot" | "showcase" | "cards" | "editorial" | "cta";
  eyebrow?: string;
  h2Html?: string;
  h2Text?: string;
  bodyHtml: string;
};

const norm = (s: string) => s.replace(/\s+/g, " ").trim();

function stripEmojis($: cheerio.CheerioAPI) {
  $("div, span, p, h2, h3, h4, strong").each((_, el) => {
    const node = $(el);
    if (node.children().length) return;
    const raw = node.text();
    if (!EMOJI_RE.test(raw)) return;
    const cleaned = norm(raw.replace(EMOJI_RE, ""));
    if (!cleaned) node.remove();
    else node.text(cleaned);
  });
}

function transformBlocks($: cheerio.CheerioAPI) {
  // 1. Space before <br> in headings so words never glue together.
  $("h1 br, h2 br, h3 br").each((_, br) => {
    $(br).before(" ");
  });

  // 2. Remove decorative empty SVGs outside buttons/links.
  $("svg").each((_, s) => {
    if (!$(s).closest("a, button").length) $(s).remove();
  });

  // 3. Transform numbered step cards: div > [div "01", div > [div title, div body]]
  const isNumStep = (el: Element) => {
    const k = $(el).children();
    if (k.length !== 2) return false;
    return (
      k.eq(0).is("div, span") &&
      !k.eq(0).children().length &&
      /^\d{1,2}$/.test(norm(k.eq(0).text())) &&
      k.eq(1).is("div") &&
      k.eq(1).children().length >= 2
    );
  };

  $("div").each((_, parent) => {
    const kids = $(parent).children().toArray();
    if (kids.length < 2 || !kids.every((k) => k.type === "tag" && isNumStep(k as Element))) return;
    const items = kids
      .map((k) => {
        const c = $(k).children();
        const num = norm(c.eq(0).text()).padStart(2, "0");
        const b = c.eq(1).children();
        const title = b.eq(0).html() ?? "";
        const rest = b
          .slice(1)
          .toArray()
          .map((x) => `<p>${$(x).html() ?? ""}</p>`)
          .join("");
        return `<li class="cs-card"><span class="cs-card-badge">${num}</span><strong class="cs-card-title">${title}</strong><div class="cs-card-body">${rest}</div></li>`;
      })
      .join("");
    $(parent).replaceWith(`<ul class="cs-cards">${items}</ul>`);
  });

  // 4. Transform scene/episode/approach cards:
  //    - 4-child: [div badge ("Scene 01"/"Episode 01"), div emoji (already removed or present), div title, p body]
  //    - 3-child: [div badge/emoji, div title, p body]
  //    - 2-child (after emoji removal): [div title, p body] where parent has 3+ identical siblings
  const parseFeatureCard = (el: Element): { badge?: string; title: string; isH3: boolean; body: string } | null => {
    const k = $(el).children().toArray().filter((c) => c.type === "tag") as Element[];
    if (k.length < 2 || k.length > 5) return null;
    const pIdx = k.findIndex((c) => $(c).is("p"));
    if (pIdx < 1) return null;
    const before = k.slice(0, pIdx).map((x) => $(x));
    if (!before.every((x) => x.is("div, span, h3") && !x.find("p, img, iframe, ul, ol").length)) return null;
    const items = before.map((x) => ({ text: norm(x.text().replace(EMOJI_RE, "")), isH3: x.is("h3") })).filter((x) => x.text);
    if (items.length === 0 || items.length > 2) return null;
    const lastItem = items[items.length - 1];
    if (lastItem.text.length > 90) return null;
    const badge = items.length === 2 ? items[0].text : undefined;
    const body = k
      .slice(pIdx)
      .map((x) => $(x).html() ?? "")
      .join(" ");
    return { badge, title: lastItem.text, isH3: lastItem.isH3, body };
  };

  $("div").each((_, parent) => {
    const kids = $(parent).children().toArray().filter((c) => c.type === "tag") as Element[];
    if (kids.length < 3) return;
    const parsed = kids.map(parseFeatureCard);
    if (!parsed.every(Boolean)) return;
    const items = (parsed as { badge?: string; title: string; isH3: boolean; body: string }[])
      .map((c, idx) => {
        const num = c.badge ?? String(idx + 1).padStart(2, "0");
        const tag = c.isH3 ? "h3" : "strong";
        return `<li class="cs-card"><span class="cs-card-badge">${num}</span><${tag} class="cs-card-title">${c.title}</${tag}><p class="cs-card-body">${c.body}</p></li>`;
      })
      .join("");
    $(parent).replaceWith(`<ul class="cs-cards">${items}</ul>`);
  });

  // 5. Strip any leftover decorative emojis now that cards have been matched.
  stripEmojis($);

  // 6. Transform spec/meta grids: div > [div > [div label, div value], ...]
  const isSpecPair = (el: Element) => {
    const k = $(el).children();
    if (k.length !== 2) return false;
    if (!k.eq(0).is("div, span") || !k.eq(1).is("div, span")) return false;
    if (k.eq(0).children().length || k.eq(1).children().length) return false;
    const a = norm(k.eq(0).text());
    const b = norm(k.eq(1).text());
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

  // 7. Transform run-together pill/tag strips: div/p > [span, span, ...] with no own text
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
    const texts = kids.map((k) => norm($(k).text()));
    if (!texts.every((t) => t.length > 0 && t.length <= 50)) return;
    const cls = kids.length >= 8 ? "cs-pills cs-pills-subtle" : "cs-pills";
    const items = kids.map((k) => `<li class="cs-pill">${$(k).html()}</li>`).join("");
    node.replaceWith(`<ul class="${cls}">${items}</ul>`);
  });

  // 8. Prune empty leaf divs left behind after removing decorative shapes/emojis.
  for (let pass = 0; pass < 3; pass++) {
    $("div").each((_, el) => {
      const node = $(el);
      if (!node.children().length && !norm(node.text())) node.remove();
    });
  }
}

export type ExtractedCard = {
  badge: string;
  title: string;
  body: string;
};

/** Extracts structured cards produced by transformBlocks() inside a parsed section's bodyHtml. */
export function extractCards(bodyHtml: string): ExtractedCard[] {
  const $ = cheerio.load(bodyHtml, null, false);
  const out: ExtractedCard[] = [];
  $(".cs-cards > .cs-card").each((_, el) => {
    const badge = norm($(el).find(".cs-card-badge").first().text());
    const title = norm($(el).find(".cs-card-title").first().text());
    const body = norm($(el).find(".cs-card-body").first().text());
    if (title || body) out.push({ badge, title, body });
  });
  return out;
}

/** Extracts top-level prose paragraphs from a section's bodyHtml. */
export function extractParagraphs(bodyHtml: string): string[] {
  const $ = cheerio.load(bodyHtml, null, false);
  return $("p")
    .toArray()
    .filter((p) => !$(p).closest(".cs-cards").length)
    .map((p) => norm($(p).text()))
    .filter(Boolean);
}

/**
 * Splits a case study's imported HTML into clean, standalone agency sections (snapshot, media showcases,
 * structured card grids, 2-column editorial essays, and CTA banners) while preserving 100% of live
 * text, headings, images, and links in the DOM.
 */
export function parseCaseStudySections(html: string): CaseStudySection[] {
  const $ = cheerio.load(html, null, false);
  transformBlocks($);

  const sections: CaseStudySection[] = [];
  const h2s = $("h2").toArray();

  // Helper to collect the eyebrow div directly preceding an H2 (leaf text <= 48 chars).
  const takeEyebrow = (h2El: Element): string | undefined => {
    const prev = $(h2El).prev();
    if (prev.is("div, p, span") && !prev.children().length) {
      const t = norm(prev.text());
      if (t && t.length <= 48 && !/[.!?]$/.test(t)) {
        prev.remove();
        return t;
      }
    }
    return undefined;
  };

  // Mark every H2's owning section container: climb until a parent contains >1 H2 (or root).
  const claimed = new Set<AnyNode>();
  const buckets: { node: Element; h2: Element }[] = [];

  for (const h2 of h2s) {
    let cur: Element = h2;
    while (cur.parent && cur.parent.type === "tag") {
      const parent = cur.parent as Element;
      const parentH2Count = $(parent).find("h2").length;
      if (parentH2Count > 1) break;
      // Don't swallow a sibling that holds the pre-H2 snapshot (hero image + specs)
      const parentImgs = $(parent).find("img, iframe").length;
      const curImgs = $(cur).find("img, iframe").length;
      if (h2 === h2s[0] && parentImgs > curImgs && $(parent).find(".cs-specs").length > $(cur).find(".cs-specs").length) break;
      cur = parent;
    }
    if (!claimed.has(cur)) {
      claimed.add(cur);
      buckets.push({ node: cur, h2 });
    }
  }

  // Extract each H2 section and replace it with a marker so whatever remains is the pre-H2 snapshot (if any).
  const extracted: CaseStudySection[] = [];
  for (const { node, h2 } of buckets) {
    const eyebrow = takeEyebrow(h2);
    const h2Html = $(h2).html() ?? "";
    const h2Text = norm($(h2).text());
    $(h2).remove();

    const bodyHtml = ($(node).html() ?? "").trim();
    const hasCards = $(node).find(".cs-cards").length > 0;
    const imgCount = $(node).find("img").length;
    const iframeCount = $(node).find("iframe").length;
    const pCount = $(node).find("p").length;
    const hasContactCta = $(node).find('a[href="/contact/"]').length > 0 && /^(Need|Have|Ready|Want|Start)/i.test(h2Text);

    let kind: CaseStudySection["kind"] = "editorial";
    if (hasContactCta) kind = "cta";
    else if (hasCards) kind = "cards";
    else if (imgCount > 0 || iframeCount > 0) kind = "showcase";
    else if (pCount === 0 && $(node).find("details.faq").length > 0) kind = "editorial";

    extracted.push({ kind, eyebrow, h2Html, h2Text, bodyHtml });
    $(node).remove();
  }

  // Anything remaining at the top (snapshot: WP hero still, pills, specs, or embedded film)
  for (let pass = 0; pass < 3; pass++) {
    $("div").each((_, el) => {
      if (!$(el).children().length && !norm($(el).text())) $(el).remove();
    });
  }
  const remHtml = ($.root().html() ?? "").trim();
  const remWords = norm($.root().text()).length;
  const remMedia = $("img, iframe").length;
  if (remWords > 5 || remMedia > 0) {
    sections.push({ kind: "snapshot", bodyHtml: remHtml });
  }

  sections.push(...extracted);
  return sections;
}
