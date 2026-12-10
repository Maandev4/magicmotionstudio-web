import type { Doc } from "@/lib/content";
import "server-only";
import * as cheerio from "cheerio";
import blocked from "@/content/blocked-media.json";
import mediaFixes from "@/content/media-fixes.json";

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
const ON_HOLD: Record<string, string> = (blocked as { onHold?: { youtube?: Record<string, string> } }).onHold?.youtube ?? {};
const norm1 = (t: string) => t.replace(/\s+/g, " ").trim();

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

/**
 * Heading order (Lighthouse accessibility, 2026-11-24, owner-approved): live markup skips levels, so a section can go
 * h2 to h4 and a hero can go h1 to h3. Levels only: the tag changes and nothing else. When a level changes, the tag
 * keeps an `as-h{original}` class so the heading still looks exactly as it did (CSS in app/globals.css).
 *
 * Headings never nest, so open and close tags pair up in order. Each heading's depth comes from the stack of levels
 * above it; the shallowest heading in the fragment anchors the rest. `base` caps that anchor: 2 for a block that sits
 * directly under the page H1, 0 (the default) to leave the fragment's own top level alone.
 */
export function fixHeadingOrder(html: string, base = 0): string {
  type Tok = { i: number; len: number; close: boolean; lvl: number; attrs: string };
  const toks: Tok[] = [];
  const re = /<(\/?)h([1-6])\b([^>]*)>/gi;
  for (let m = re.exec(html); m; m = re.exec(html)) toks.push({ i: m.index, len: m[0].length, close: m[1] === "/", lvl: +m[2], attrs: m[3] });
  const opens = toks.filter((t) => !t.close);
  if (!opens.length) return html;
  const root = base ? Math.min(Math.min(...opens.map((t) => t.lvl)), base) : Math.min(...opens.map((t) => t.lvl));
  const stack: number[] = [];
  const level = new Map<Tok, number>();
  for (const t of opens) {
    while (stack.length && stack[stack.length - 1] >= t.lvl) stack.pop();
    stack.push(t.lvl);
    level.set(t, Math.min(root + stack.length - 1, 6));
  }
  // Rewritten from the end so the earlier offsets stay valid. A close tag takes the level of the open tag before it.
  let out = html;
  for (let k = toks.length - 1; k >= 0; k--) {
    const t = toks[k];
    const n = t.close ? (level.get(toks.slice(0, k).reverse().find((x) => !x.close) as Tok) ?? t.lvl) : level.get(t)!;
    if (n === t.lvl) continue;
    if (t.close) {
      out = `${out.slice(0, t.i)}</h${n}>${out.slice(t.i + t.len)}`;
      continue;
    }
    const cls = `as-h${t.lvl}`;
    const attrs = /\bclass="/.test(t.attrs) ? t.attrs.replace(/\bclass="/, `class="${cls} `) : `${t.attrs} class="${cls}"`;
    out = `${out.slice(0, t.i)}<h${n}${attrs}>${out.slice(t.i + t.len)}`;
  }
  return out;
}

/** Widths Next's image route accepts (images.deviceSizes), smallest first. */
const IMG_W = [640, 828, 1080, 1920];
/** The optimised URL for one width. seo:parity reads `url=` back, so the recorded src is unchanged. */
const opt = (src: string, w: number) => `/_next/image/?url=${encodeURIComponent(src)}&w=${w}&q=75`;

/** srcset for one local image through Next's image route: the same file, as AVIF or WebP, at the width asked for. */
export const imgSet = (src: string, widths: number[] = IMG_W) => widths.map((w) => `${opt(src, w)} ${w}w`).join(", ");

/**
 * The widths worth offering for a file of this intrinsic width: every width up to its own, plus the first one above
 * it, so the layout always has something to pick (and at least the smallest, for a file narrower than every width).
 */
export const setWidths = (w: number) => (w ? IMG_W.filter((x, i) => x <= w || i === 0 || IMG_W[i - 1] < w) : IMG_W);

/** Can this src go through the image route at all: a local file the optimiser can read, and not a vector. */
export const optimisable = (src: string) => src.startsWith("/") && !src.startsWith("/_next/") && !/\.(svg|gif)$/i.test(src);

/**
 * Responsive live images (Lighthouse LCP and image-delivery, 2026-11-24): live copy carries the original WordPress
 * uploads at full size with no srcset (the widest is 3271px / 635 KB), so a phone downloads around ten times the
 * pixels it shows and that download competes with the LCP image for bandwidth. The same files now go through Next's
 * image route, which serves AVIF or WebP at the width the layout asks for.
 *
 * `src`, `alt`, `title`, `width` and `height` stay exactly as live, so seo:parity and the live-content check see no
 * change; only the bytes the browser downloads change. SVG, GIF, remote files and anything already carrying a srcset
 * are left alone.
 */
export function responsiveLive(html: string, sizes = "(min-width: 860px) 780px, calc(100vw - 32px)"): string {
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (!src || !optimisable(src)) return tag;
    if (/\ssrcset=/i.test(tag)) return tag;
    const set = setWidths(Number(tag.match(/\swidth="(\d+)"/)?.[1] ?? 0));
    // Raw HTML, not a React prop, so the query separators are escaped here (React does it itself in imgSet callers).
    const srcset = set.map((x) => `${opt(src, x).replace(/&/g, "&amp;")} ${x}w`).join(", ");
    return tag.replace(/\s*\/?>$/, ` srcset="${srcset}" sizes="${sizes}">`);
  });
}

/**
 * Self-hosted video in live copy (Lighthouse LCP, 2026-11-24): the case-study pages carry live `<video>` elements with
 * no preload hint, so a phone downloads 1.1 MB of animatic and film before the hero image has painted and the LCP
 * image waits behind them for bandwidth. `preload="none"` leaves the element, its sources and its controls exactly as
 * they are; the file now downloads when the visitor presses play.
 */
export function deferVideo(html: string): string {
  return html.replace(/<video\b[^>]*>/g, (tag) => (/\spreload=|\sautoplay\b/i.test(tag) ? tag : tag.replace(/\s*\/?>$/, ' preload="none">')));
}

/**
 * Live copy carries a few absolute `https://magicmotionstudio.com/wp-content/uploads/...` media URLs, which fetch from
 * WordPress today. After the domain switch the host is the new site itself, so the same file is served from `public/`:
 * root-relative is the same bytes with one fewer origin to resolve, and it is what the other 558 upload tags already
 * do. Nothing else about the element changes (Batch B-FIX, 2026-11-24).
 */
export const localUploads = (html: string) => html.split("https://magicmotionstudio.com/wp-content/uploads/").join("/wp-content/uploads/");

/**
 * An `<iframe>` whose src is an uploaded video file, not a YouTube embed: the browser loads its own media player for a
 * file that will not exist after the switch. The same video is on YouTube (content/media-fixes.json), so the src is
 * repointed at the embed URL and `ytFacade` below turns it into the site's click-to-play facade. Same element, same
 * place, same video (Batch B-FIX, 2026-11-24).
 */
export function uploadEmbeds(html: string): string {
  return Object.entries(mediaFixes.uploadToYouTube).reduce(
    (acc, [file, id]) =>
      acc.replace(new RegExp(`(<iframe\\b[^>]*\\ssrc=")[^"]*${file.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^"]*")`, "g"), `$1https://www.youtube.com/embed/${id}$2`),
    html,
  );
}

/**
 * YouTube embeds in live copy (Lighthouse TBT and byte weight, 2026-11-24): a raw live section can hold a real
 * `<iframe src="youtube.com/embed/...">`, which downloads the YouTube player on load (1.6 MB of script, 0.5 MB of
 * CSS and about 200 ms of blocking time) even when nobody presses play. This is the same facade the rest of the site
 * uses, with no JavaScript of ours: `srcdoc` holds the poster and a play link, and a browser ignores `src` while
 * `srcdoc` is set, so the player loads on the first click instead. Same element, same place, same title, same video.
 */
export function ytFacade(html: string): string {
  return html.replace(/<iframe\b[^>]*>/g, (tag) => {
    if (/\bsrcdoc=/i.test(tag)) return tag;
    const id = tag.match(/\ssrc="https?:\/\/(?:www\.)?youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/)?.[1];
    if (!id) return tag;
    const label = (tag.match(/\stitle="([^"]*)"/)?.[1] ?? "video").replace(/&quot;/g, "");
    const doc =
      "<style>html,body{margin:0;height:100%;background:#0d0d1e}a{display:block;position:relative;height:100%}" +
      "img{width:100%;height:100%;object-fit:cover;border:0}span{position:absolute;left:50%;top:50%;" +
      "transform:translate(-50%,-50%);display:flex;width:76px;height:76px;align-items:center;justify-content:center;" +
      "border-radius:50%;background:rgba(255,255,255,.95);color:#0d0d1e;font:600 20px/1 system-ui}</style>" +
      `<a href="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&amp;rel=0" aria-label="Play video: ${label}">` +
      `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt=""><span>&#9654;</span></a>`;
    return tag.replace(/\s*\/?>$/, ` srcdoc="${doc.replace(/"/g, "&quot;")}" loading="lazy">`);
  });
}

/** Full render pipeline for imported live copy inside a template. */
export const liveHtml = (html: string) => statTiles(stripHeldClaims(faqToDetails(stripPopups(localUploads(dedupeClones(stripBlocked(stripH1Marker(html))).html)))));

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

// Owner-approved wording (2026-11-03, revised 2026-11-22): location line, views claim and the one site-wide rating
// (sources: content/claims-sources.md). The Woodhaven, Queens studio is a confirmed real location (owner 2026-11-22),
// so the live "Based in NYC" wording now stays as written; only the page that denied it is corrected.
// One founding year everywhere (owner 2026-12-10, SEO_FIXES §8): Magic Motion Studio was founded in 2016. Only the
// studio's own phrasing is matched, so third-party dates ("raised $878,000 on Kickstarter in 2014", "curriculum in
// England since 2014") stay as they are.
export const FOUNDING: [RegExp, string][] = [
  [/\b([Ff]ounded (?:in New York )?in) 2014\b/g, "$1 2016"],
  [/(?<!England )\b([Ss]ince) 2014\b/g, "$1 2016"],
];
const REWRITE: [RegExp, string][] = [
  ...FOUNDING,
  // The timeline tile's year sits alone in its own text node ("2014" / "A decade of animated ... production").
  [/^\s*2014\s*$/, "2016"],
  [/We are not based in New York and we do not pretend to be\./g, "Our New York studio is in Woodhaven, Queens, and we work with teams across the city."],
  [/2M\+/g, "3M+"],
  [/views on client platforms/gi, "views across client videos"],
  // One rating everywhere (owner 2026-11-22): 4.9 from 100+ Google reviews. These run on text nodes, so a whole-node
  // pattern rewrites a stat tile's value or label, and the sentence patterns rewrite rating claims in running copy.
  [/^\s*5\.0\s*(?:\/\s*5(?:\.0)?)?\s*★?\s*$/, "4.9"],
  [/^\s*5 Stars\s*$/, "4.9"],
  [/^\s*\/\s*5\s*$/, ""],
  [/^\s*(?:Flawless Google rating|verified client rating|Average client rating|Average Rating|Client Rating|Client rating|Client Satisfaction Rating|Satisfaction rating)\s*$/, "from 100+ Google reviews"],
  [/\b4\.9 ?\/ ?5 (?:Google Rating|rating)\b/g, "4.9 from 100+ Google reviews"],
  [/\b5\.0 ?\/ ?5\.0 verified client rating\b/g, "4.9 from 100+ Google reviews"],
  [/\b5\.0 ?\/ ?5 verified client rating\b/g, "4.9 from 100+ Google reviews"],
  [/\b5\.0 (?:client rating|stars from verified client reviews|stars from verified reviews)/g, "4.9 from 100+ Google reviews"],
  [/\ba 5\.0 rating across verified reviews\b/g, "a 4.9 rating from 100+ Google reviews"],
  [/\ba 5-star client rating\b/g, "a 4.9 rating from 100+ Google reviews"],
];
// A leading emoji or symbol ("🎬 Got it") is the old form's icon, not copy (owner, 2026-12-01, /2d-animation-studio/).
// "Got it" may run straight into the next line ("Got itYou will hear…"), so it ends at anything but a lowercase letter.
const STATUS = /^(?:[^\p{L}\p{N}\s]+\s*)?(?:[Yy]ou['’]re all set!|[Gg]ot it(?![a-z])|[Ss]omething went wrong|[Tt]hanks!|[Tt]hank you!|THANK YOU!)/u;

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
  // Projects on hold (content/blocked-media.json "onHold", owner 2026-12-01: Sweden Rock Festival): the player and the
  // label block beside it ("Motion Animation" / "Sweden Rock Festival 2025") go, so the tile disappears whole.
  $("iframe").each((_, f) => {
    const id = ($(f).attr("src") ?? "").match(/embed\/([\w-]+)/)?.[1];
    if (!id || !(id in ON_HOLD)) return;
    const player = $(f).parent();
    const tile = player.parent();
    const rest = tile.children().not(player);
    if (tile.children().length === 2 && rest.is("div") && norm1(rest.text()).length < 120) tile.remove();
    else player.remove();
  });
  // Carousel position counters ("01 / 06"): slider chrome from the old site, not copy (owner, 2026-12-01).
  $("div, span").each((_, el) => {
    // Also the buyer's-guide tab counter, "Question 01 of 06" (city pages, rollout batch B, owner 2026-12-01).
    if (!$(el).children().length && /^(?:\d{1,2}\s*\/\s*\d{1,2}|Question \d{1,2} of \d{1,2})$/.test($(el).text().trim())) $(el).remove();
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
