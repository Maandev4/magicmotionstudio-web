import "server-only";
import * as cheerio from "cheerio";
import type { AnyNode } from "domhandler";

const norm = (s: string) => s.replace(/\s+/g, " ").trim();
const leaf = ($: cheerio.CheerioAPI, e: AnyNode) =>
  $(e).is("div") &&
  $(e)
    .children()
    .filter((_, c) => !$(c).is("a, b, strong, em, i, span, br, sup, sub, small")).length === 0 &&
  !!norm($(e).text());
const statValue = (t: string) => t.length <= 14 && /^[~≈<>+$¥€£#]?\d/.test(t);

export type VideoExampleItem = {
  id: string;
  headingHtml: string;
  title: string;
  org?: string;
  youtubeId?: string;
  watchHref?: string;
  watchLabel?: string;
  tags: string[];
  whyHtml: string;
  extraBulletsHtml: string[];
};

export type ProseSegment =
  | { kind: "html"; html: string }
  | { kind: "videos"; items: VideoExampleItem[] };

/**
 * Fix residual unparsed markdown (**bold** wrapping nested <em> or plain text) inside HTML fragments,
 * skipping <pre><code> blocks and protecting censored words like "F***ing".
 */
function fixInlineMarkdown(html: string): string {
  const codeBlocks: string[] = [];
  let safe = html.replace(/<pre\b[\s\S]*?<\/pre>|<code\b[\s\S]*?<\/code>/gi, (m) => {
    const idx = codeBlocks.length;
    codeBlocks.push(m);
    return `\u0000PRE${idx}\u0000`;
  });
  // First catch nested bold+italic like **Magic Motion Studio *(Our studio)*** or **Growth *(Best value)***
  safe = safe.replace(/(?<![\w*])\*\*([^*\n<]+?)\s*\*([^*\n<]+?)\*\*\*/g, "<strong>$1 <em>$2</em></strong>");
  // Handle **...<em>...</em>...** or **plain** where opening ** is not preceded by a letter (keeps F***ing intact).
  safe = safe.replace(/(?<![\w*])\*\*((?:(?!\*\*).)+?)\*\*(?![\w*])/g, (_m, inner: string) => {
    const cleaned = inner.replace(/\*+(?=<\/?em\b)/g, "").replace(/(?<=<\/em>)\*+/g, "");
    return `<strong>${cleaned}</strong>`;
  });
  // Also catch **Text <em>(Tag)</em>** where trailing *** became ** + </em>*
  safe = safe.replace(/(?<![\w*])\*\*((?:(?!\*\*).)+?<\/em>)\*+/g, "<strong>$1</strong>");
  return safe.replace(/\u0000PRE(\d+)\u0000/g, (_m, i: string) => codeBlocks[Number(i)]);
}

/** Extract YouTube video ID from youtube.com/watch?v=... or youtu.be/... URLs. */
export function youtubeIdFromUrl(url: string): string | undefined {
  const m = url.match(/(?:youtube\.com\/watch\?[^"']*v=|youtu\.be\/|youtube(?:-nocookie)?\.com\/embed\/)([A-Za-z0-9_-]{11})/);
  return m?.[1];
}

/**
 * Detect runs of 2+ consecutive `<h3>...</h3><ul>...</ul>` video example breakdowns (with "Watch:" / YouTube links)
 * so PostTemplate can render them as a responsive 2-column VideoExampleGrid with lite-YouTube facades while
 * preserving every H3 heading, link, and word for SEO.
 */
export function splitVideoExampleCards(html: string): ProseSegment[] {
  const $ = cheerio.load(html, null, false);
  // Find the container holding h3 + ul pairs
  let root = $.root() as unknown as cheerio.Cheerio<AnyNode>;
  if (root.children().length === 1 && root.children().first().is("div")) {
    root = root.children().first();
  }
  const nodes = root.contents().toArray();
  const segments: ProseSegment[] = [];
  let htmlBuf: string[] = [];
  let videoBuf: VideoExampleItem[] = [];

  const flushHtml = () => {
    const joined = htmlBuf.join("").trim();
    if (joined) segments.push({ kind: "html", html: `<div>${joined}</div>` });
    htmlBuf = [];
  };
  const flushVideos = () => {
    if (videoBuf.length >= 2) {
      segments.push({ kind: "videos", items: videoBuf });
    } else if (videoBuf.length === 1) {
      // Single match: keep as regular HTML instead of a 1-card orphan grid
      // (unlikely, handled below by restoring original nodes)
    }
    videoBuf = [];
  };

  let i = 0;
  const rawVideoNodes: string[] = [];
  while (i < nodes.length) {
    const cur = nodes[i];
    // Skip whitespace-only text between an h3 and its ul
    if ($(cur).is("h3")) {
      let j = i + 1;
      while (j < nodes.length && nodes[j].type === "text" && !norm((nodes[j] as unknown as { data: string }).data)) j++;
      const next = nodes[j];
      if (next && $(next).is("ul")) {
        const lis = $(next).children("li").toArray();
        const watchLi = lis.find((li) => /watch/i.test($(li).text()) && $(li).find("a[href]").length > 0);
        const anyYt = lis.find((li) => $(li).find("a[href]").toArray().some((a) => !!youtubeIdFromUrl($(a).attr("href") || "")));
        if (watchLi || anyYt) {
          const targetLi = watchLi ?? anyYt!;
          const a = $(targetLi).find("a[href]").first();
          const watchHref = a.attr("href") || undefined;
          const watchLabel = norm(a.text()) || "Watch video";
          const youtubeId = watchHref ? youtubeIdFromUrl(watchHref) : undefined;
          const headingHtml = $(cur).html() || "";
          const headingText = norm($(cur).text());
          // Split optional "1. Org Name: Video Title"
          const cleanedTitle = headingText.replace(/^\d+\.\s*/, "");
          const colonIdx = cleanedTitle.indexOf(":");
          const org = colonIdx > 0 && colonIdx < 42 ? cleanedTitle.slice(0, colonIdx).trim() : undefined;
          const title = colonIdx > 0 && colonIdx < 42 ? cleanedTitle.slice(colonIdx + 1).trim() : cleanedTitle;

          const tags: string[] = [];
          const whyParts: string[] = [];
          const extraBulletsHtml: string[] = [];
          for (const li of lis) {
            if (li === targetLi) continue;
            const txt = norm($(li).text());
            const innerHtml = $(li).html() || "";
            if (/^(?:style|format|category|length|duration|best for)\s*:/i.test(txt)) {
              const val = txt.replace(/^[^:]+:\s*/, "").trim();
              if (val && val.length <= 68) tags.push(val);
              else extraBulletsHtml.push(innerHtml);
            } else if (/^(?:why it works|hook|takeaway|what works|lesson)/i.test(txt)) {
              whyParts.push(innerHtml.replace(/^<strong>[^<]*<\/strong>\s*/i, ""));
            } else {
              extraBulletsHtml.push(innerHtml);
            }
          }

          if (!videoBuf.length) flushHtml();
          videoBuf.push({
            id: `vid-${videoBuf.length}-${i}`,
            headingHtml,
            title,
            org,
            youtubeId,
            watchHref,
            watchLabel,
            tags,
            whyHtml: whyParts.join(" "),
            extraBulletsHtml,
          });
          rawVideoNodes.push($.html(cur) + $.html(next));
          i = j + 1;
          continue;
        }
      }
    }

    // Ignore pure whitespace text nodes while collecting consecutive video cards
    if (videoBuf.length && cur.type === "text" && !norm((cur as unknown as { data: string }).data)) {
      i++;
      continue;
    }

    if (videoBuf.length) {
      if (videoBuf.length === 1) {
        htmlBuf.push(rawVideoNodes[0]);
      } else {
        flushVideos();
      }
      videoBuf = [];
      rawVideoNodes.length = 0;
    }
    htmlBuf.push($.html(cur));
    i++;
  }

  if (videoBuf.length === 1) {
    htmlBuf.push(rawVideoNodes[0]);
    videoBuf = [];
  } else if (videoBuf.length >= 2) {
    flushVideos();
  }
  flushHtml();

  return segments.length ? segments : [{ kind: "html", html }];
}

/**
 * Blog prose enhancer: fixes residual inline markdown, strips forced <br> inside headings,
 * upgrades wide tables + price cells + mobile swipe wrappers, and adds semantic classes for
 * stats, definitions, chips, Quick Answer / Key Takeaways, and Note/Tip callouts.
 * No SEO words, headings, or links are removed.
 */
export function enhanceProse(html: string): string {
  const cleaned = fixInlineMarkdown(html);
  const $ = cheerio.load(cleaned, null, false);

  // Strip forced <br> tags inside headings so headings wrap naturally with text-wrap: balance.
  $("h2, h3, h4").each((_, h) => {
    $(h)
      .find("br")
      .replaceWith(" ");
  });

  // Wrap every table in .swipe (and mark 4+ column tables with .swipe-wide so they can break out cleanly on desktop).
  $("table").each((_, tbl) => {
    const colCount = $(tbl).find("thead tr").first().find("th, td").length || $(tbl).find("tr").first().find("th, td").length;
    const cls = colCount >= 4 ? "swipe swipe-wide" : "swipe";
    $(tbl).wrap(`<div class="${cls}"></div>`);
    // Mark compact price cells so currency figures never break awkwardly across lines.
    $(tbl)
      .find("td")
      .each((__, td) => {
        const t = norm($(td).text());
        if (/^(?:AU)?\$[\d,]+(?:\s*(?:–|-|to)\s*(?:AU)?\$[\d,]+\+?)?(?:\s*\([^)]{1,22}\))?$/.test(t) || /^\$[\d,]+(?:\s*\/\s*\$[\d,]+)+$/.test(t)) {
          $(td).addClass("pp-price");
        }
      });
  });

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

  // "Quick Answer" / "At a glance" / "Key takeaways" label + following block as one callout card.
  $("div, p, span")
    .filter((_, e) => /^(?:quick answer|at a glance|key takeaways|tl;dr):?$/i.test(norm($(e).text())) && !$(e).children().not("svg").length)
    .each((_, e) => {
      const label = $(e);
      const body = label.next("p, div, ul");
      if (!body.length || label.closest(".pp-qa").length) return;
      label.addClass("pp-qa-label");
      body.addClass("pp-qa-body");
      label.add(body).wrapAll('<div class="pp-qa"></div>');
    });

  // Paragraphs starting with "Note:", "Tip:", "Pro tip:" or "Important:" get a crisp callout style.
  $("p").each((_, p) => {
    if ($(p).closest(".pp-qa, blockquote, td, li").length) return;
    const txt = norm($(p).text());
    if (/^(?:Note|Tip|Pro tip|Important)\s*:/i.test(txt)) {
      $(p).addClass("pp-note");
    }
  });

  // Remaining leaf divs: short ones are labels ("Quick Answer", "Phase 01"), longer ones read as paragraphs.
  $("div").each((_, e) => {
    if (!leaf($, e) || $(e).is("[class]") || $(e).closest(".pp-stats, .pp-defs, .pp-qa").length) return;
    $(e).addClass(norm($(e).text()).split(" ").length <= 6 ? "pp-label" : "pp-text");
  });

  return $.html();
}
