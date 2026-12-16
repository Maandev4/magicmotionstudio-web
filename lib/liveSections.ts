import "server-only";
import * as cheerio from "cheerio";
import type { AnyNode } from "domhandler";
import { isBlocked, liveHtml, rewriteText, stripHeldClaims } from "@/lib/render";

/**
 * Live-content variant of the service template (rollout 2026-11-18).
 * Live sections are parsed into template-shaped pieces WITHOUT rewording. Every parser is checked by `covers()`:
 * if the pieces do not contain every word of the live section, the caller falls back to rendering the section raw.
 */

const norm = (s: string) => s.replace(/\s+/g, " ").trim();
/**
 * Words of an HTML fragment; tags count as word breaks so adjacent blocks never merge. An inline tag *inside* a word
 * is the exception: live stat values are written "$12<span>B</span>" and "6,151<span>+</span>", so breaking there
 * would count "12" and "b" in the source against "12b" in the parsed piece and the section would fall back to raw
 * markup over nothing (owner's design review, 2026-11-24).
 */
export const words = (html: string) =>
  cheerio
    .load(html.replace(/(\w)<\/?(?:span|b|strong|em|i|sup|sub|u|small)\b[^>]*>(?=\w)/g, "$1").replace(/<[^>]+>/g, " "), null, false)
    .root()
    .text()
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) ?? [];

/** Words of `sourceHtml` (as a multiset) that `pieces` do not contain. */
export function missing(sourceHtml: string, pieces: string[]): string[] {
  const have = new Map<string, number>();
  for (const w of words(pieces.join(" "))) have.set(w, (have.get(w) ?? 0) + 1);
  const out: string[] = [];
  for (const w of words(sourceHtml)) {
    const n = have.get(w) ?? 0;
    if (!n) out.push(w);
    else have.set(w, n - 1);
  }
  return out;
}

/** True when every word of `source` (as a multiset) appears in `pieces`. */
export function covers(sourceHtml: string, pieces: string[]): boolean {
  return missing(sourceHtml, pieces).length === 0;
}

const inner = ($: cheerio.CheerioAPI, el: cheerio.Cheerio<AnyNode>) => norm($.html(el.contents()) ?? "");
const leafDivText = ($: cheerio.CheerioAPI, el: cheerio.Cheerio<AnyNode>) =>
  el.length && el.is("div, p, span") && el.children().length === 0 ? norm(el.text()) : el.length && el.is("div") && el.children("span").length === el.children().length ? norm(el.text()) : "";
/** A div holding only inline text (b, strong, span, em), e.g. a rating line "5.0 from 8 verified client reviews". */
const inlineOnly = ($: cheerio.CheerioAPI, el: cheerio.Cheerio<AnyNode>) => el.is("div") && el.children().length > 0 && el.children().filter((_, c) => !$(c).is("b, strong, span, em, svg")).length === 0 && el.children().filter((_, c) => !$(c).is("svg")).length > 0;

export type Head = { eyebrow?: string; h2Html: string; introHtml: string[]; links: { href: string; text: string }[]; callouts: { label: string; text: string }[] };
export type Card = { label?: string; num?: string; /** Logo initials badge ("TB" for Toon Boom Harmony). */ mark?: string; /** Inclusions under the card (budget tiers); `missing` items are not included on the live page. */ list?: { text: string; missing?: boolean }[]; h3: string; bodyHtml: string[]; tags: string[]; notes: { label: string; text: string; /** A figure from the card's figure row (not a classifying note). */ fig?: boolean }[]; links: { href: string; text: string }[] };
export type Stat = { value: string; label: string; sourceHtml?: string };
export type Steps = { title?: string; items: { n: string; title: string; text: string }[] };
export type Timeline = { title?: string; items: { when: string; text: string }[] };
export type Feature = { title: string; textHtml: string };
export type Block = { head: Head | null; cards: Card[]; /** Label line right before the card grid ("What we bring to every project"). */ cardsTitle?: string; features: Feature[]; featuresTitle?: string; tableHtml?: string; stats: Stat[]; statsTitle?: string; links: { href: string; text: string }[]; ticks: string[]; badges: string[]; /** Live images the structured pieces do not already place. */ looseImages: string[]; /** Live <button> labels, e.g. the closing section's "Get your free quote". */ buttons: string[]; steps: Steps | null; timeline: Timeline | null; /** Label/value fact rows ("Countries Served" · "30+", about-us founder card). */ facts?: { label: string; value: string }[]; /** Glossary rows: term (optionally a link), tag, definition. */ defs?: { term: string; href?: string; tag: string; text: string }[]; extraHtml: string[]; source: string };

// Emoji are decoration, not copy: a line is covered when its words are (anime tool rows, rollout batch C).
const textKey = (h: string) => cheerio.load(h.replace(/<[^>]+>/g, " "), null, false).root().text().toLowerCase().replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "").replace(/[\s|]+/g, "");

/**
 * Leftover live text (safety net): text blocks the structured pieces do not already contain, in document order.
 * Rendered as plain template text so a section never falls back to raw markup and no word is lost.
 */
export function leftovers(source: string, pieces: string[]): string[] {
  const $ = cheerio.load(source, null, false);
  const covered = textKey(pieces.join(" | "));
  const out: string[] = [];
  const INLINE = "a, b, strong, em, i, span, br, svg, sup, sub, small, u";
  $("p, li, h4, h5, div, span").each((_, e) => {
    const el = $(e);
    if (el.closest("table").length || !norm(el.text())) return;
    if (el.children().filter((_, c) => !$(c).is(INLINE)).length) return; // not a leaf text block
    if (el.parents().filter((_, a) => out.includes(norm($.html($(a).contents()) ?? ""))).length) return;
    const key = textKey($.html(el) ?? "");
    if (!key || covered.includes(key) || !/[\p{L}\p{N}]/u.test(key)) return; // covered, or decorative symbols only
    if (el.is("span") && el.parent().children().filter((_, c) => !$(c).is(INLINE)).length === 0 && norm(el.parent().text()) !== norm(el.text())) return; // part of a larger leaf
    out.push(norm($.html(el.contents()) ?? ""));
  });
  return out;
}

/** Section heading block: eyebrow (leaf div before the H2), H2, the paragraphs and links that follow it. */
function head($: cheerio.CheerioAPI): Head | null {
  const h2 = $("h2").first();
  if (!h2.length) return null;
  const prev = h2.prev();
  const eyebrow = leafDivText($, prev) || undefined;
  const introHtml: string[] = [];
  const links: Head["links"] = [];
  const callouts: Head["callouts"] = [];
  h2.nextAll().each((_, e) => {
    const n = $(e);
    const k = n.children();
    if (n.is("div") && k.length === 2 && k.filter((_, c) => $(c).is("div") && !$(c).children().length).length === 2 && n.siblings().filter((_, x) => $(x).children().length === 2).length < 2) {
      // Callout box, e.g. "Quick Answer" + its text.
      callouts.push({ label: norm(k.eq(0).text()), text: norm(k.eq(1).text()) });
      return;
    }
    // The same box written as a label div over a plain paragraph ("Definition", corporate page, owner 2026-12-01).
    if (n.is("div") && k.length === 2 && k.eq(0).is("div") && !k.eq(0).children().length && norm(k.eq(0).text()).split(" ").length <= 3 && k.eq(1).is("p") && !k.eq(1).children().length && norm(k.eq(1).text()).split(" ").length >= 12) {
      callouts.push({ label: norm(k.eq(0).text()), text: norm(k.eq(1).text()) });
      return;
    }
    if (n.is("p")) introHtml.push(inner($, n));
    else if (inlineOnly($, n)) introHtml.push(inner($, n));
    else if (n.is("a")) links.push({ href: n.attr("href") ?? "#", text: norm(n.text()) });
    else if (n.is("div") && n.children("a").length && n.children().length === n.children("a").length)
      n.children("a").each((_, a) => void links.push({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) }));
  });
  // Split header (2D page): [eyebrow + H2] on one side, the intro as a text-only div on the other.
  if (!introHtml.length && !h2.nextAll().length) {
    const side = h2.parent().next();
    if (side.is("div") && !side.children().filter((_, c) => !$(c).is("a, b, strong, span, em")).length && norm(side.text()).split(" ").length >= 12) introHtml.push(inner($, side));
  }
  $("div").each((_, e) => {
    const d = $(e);
    const k = d.children();
    if (d.closest("table").length || d.parent().find("h3").length || k.length !== 2) return;
    if (k.filter((_, c) => $(c).is("div") && !$(c).children().length).length !== 2) return;
    const label = norm(k.eq(0).text());
    const text = norm(k.eq(1).text());
    // Up to six words: "Choose 3D explainer video when" (3D page, rollout batch C).
    if (label.split(" ").length > 6 || text.split(" ").length < 12 || callouts.some((c) => c.text === text)) return;
    if (d.siblings().filter((_, x) => $(x).children().length === 2).length >= 2) return; // part of a feature group
    callouts.push({ label, text });
  });
  return { eyebrow, h2Html: inner($, h2), introHtml, links, callouts };
}

/** Cards: each H3 with its label (leaf div before it), paragraphs and tag chips. */
/** The leaf label right before the card grid, when every card sits in that one grid. */
function cardsTitle($: cheerio.CheerioAPI): string | undefined {
  const grids = new Set($("h3").map((_, h) => $(h).parent().parent().get(0)).get());
  if (grids.size !== 1 || $("h3").length < 2) return undefined;
  const prev = $([...grids][0] as AnyNode).prev();
  // Only a short label div/span (never the section's intro paragraph).
  const t = prev.is("div, span") && !prev.children().length ? norm(prev.text()) : "";
  return t && t.split(" ").length <= 8 ? t : undefined;
}

/** Format cards with no H3 (anime trailer types): [div [title div, chip span], p…], 3+ siblings. */
function formatCards($: cheerio.CheerioAPI): Card[] {
  const isCard = (e: cheerio.Cheerio<AnyNode>) => {
    const k = e.children();
    const d = k.first();
    const dk = d.children();
    return k.length >= 2 && d.is("div") && dk.length === 2 && dk.eq(0).is("div") && !dk.eq(0).children().length && dk.eq(1).is("span") && !dk.eq(1).children().length && k.eq(1).is("p") && !e.find("h3").length;
  };
  const found = $("div").filter((_, e) => isCard($(e)));
  if (found.length < 3) return [];
  return found
    .map((_, e) => {
      const d = $(e).children().first();
      // Chips: the duration span, then a following row of "best for" spans.
      const chips = $(e).children("div").filter((_, x) => $(x).children().length > 0 && $(x).children().toArray().every((c) => $(c).is("span") && !$(c).children().length)).find("span").map((_, x) => norm($(x).text())).get();
      return { h3: norm(d.children().eq(0).text()), bodyHtml: $(e).children("p").map((_, p) => inner($, $(p))).get(), tags: [norm(d.children().eq(1).text()), ...chips], notes: [], links: [] } as Card;
    })
    .get();
}

/**
 * Case-study cards with no H3 (anime "what they prove" sections): [header [ [title, subtitle], tag span ], body div,
 * "Production lesson" label + its text, footer [marker, meta span]], 3+ siblings.
 */
function caseCards($: cheerio.CheerioAPI): Card[] {
  const isCase = (e: cheerio.Cheerio<AnyNode>) => {
    const hd = e.children().first();
    const hk = hd.children();
    return hd.is("div") && hk.length === 2 && hk.eq(0).is("div") && hk.eq(0).children().length === 2 && hk.eq(0).children().toArray().every((c) => $(c).is("div") && !$(c).children().length) && hk.eq(1).is("span") && !hk.eq(1).children().length && !e.find("h3").length;
  };
  const found = $("div").filter((_, e) => isCase($(e)));
  if (found.length < 3) return [];
  return found
    .map((_, e) => {
      const el = $(e);
      const hd = el.children().first().children();
      const rest = el.children().slice(1);
      const notes: Card["notes"] = [];
      const bodyHtml: string[] = [];
      const tags = [norm(hd.eq(1).text())];
      rest.each((i, x) => {
        const c = $(x);
        const t = norm(c.text());
        if (!t) return;
        const prev = rest.eq(i - 1);
        if (c.children().length && c.children().toArray().every((k) => $(k).is("span"))) return void tags.push(norm(c.children().last().text()));
        if (!c.children().length && t.split(" ").length <= 4 && rest.eq(i + 1).length) return; // note label, read with its text
        if (i > 0 && !prev.children().length && norm(prev.text()).split(" ").length <= 4 && norm(prev.text())) return void notes.push({ label: norm(prev.text()), text: t });
        bodyHtml.push(inner($, c));
      });
      // Number beside the card (opening page: [marker div, "03", card]).
      const num = norm(el.prev("div").text());
      return { label: norm(hd.eq(0).children().eq(1).text()), ...( /^\d{1,2}$/.test(num) ? { num } : {}), h3: norm(hd.eq(0).children().eq(0).text()), bodyHtml, tags, notes, links: [] } as Card;
    })
    .get();
}

function cards($: cheerio.CheerioAPI): Card[] {
  const fmt = formatCards($);
  if (fmt.length) return fmt;
  const cases = caseCards($);
  if (cases.length) return cases;
  return $("h3")
    .map((_, e) => {
      const h3 = $(e);
      // Article cards (2D software stack): header [number, initials badge, [H3, role]], then body [p…, note].
      const art = h3.closest("article");
      const hd = h3.parent().parent();
      if (art.length && hd.parent().is(art) && hd.is(art.children().first())) {
        const hk = hd.children();
        const numT = norm(hk.filter((_, c) => $(c).is("div") && !$(c).children().length && /^\d{1,2}$/.test(norm($(c).text()))).first().text());
        const markT = norm(hk.filter((_, c) => $(c).children().length === 1 && $(c).children().first().is("span") && norm($(c).text()).length <= 3).first().text());
        const bodyBox = art.children().slice(1);
        const notes: Card["notes"] = [];
        bodyBox.find("div").each((_, d) => {
          const st = $(d).children("strong");
          if ($(d).children().length === 1 && st.length) notes.push({ label: norm(st.text()), text: norm($(d).clone().children().remove().end().text()) });
        });
        const bodyHtml = [...h3.nextAll("p").map((_, p) => inner($, $(p))).get(), ...bodyBox.find("p").map((_, p) => inner($, $(p))).get()];
        return { num: numT || undefined, mark: markT || undefined, h3: norm(h3.text()), bodyHtml, tags: [], notes, links: art.find("a").filter((_, a) => !$(a).closest("p, h3").length).map((_, a) => ({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) })).get() } as Card;
      }
      const label = leafDivText($, h3.prev()) || undefined;
      // Credit line between the title and the paragraph (anime case cards: "Folium / Daisuke Chiba · 2025 · …") leads the body.
      const meta = h3.nextUntil("p").filter((_, x) => $(x).is("div") && !$(x).children().length && !!norm($(x).text())).map((_, x) => inner($, $(x))).get();
      // The paragraph may follow the card's header row ([H3, tag span]) rather than the H3 itself (corporate cost cards).
      const header = h3.parent();
      const paras = h3.nextAll("p").length ? h3.nextAll("p") : header.is("div") && header.children().length <= 2 && !header.children("p").length ? header.nextAll("p") : h3.nextAll("p");
      const bodyHtml = [...meta, ...paras.map((_, p) => inner($, $(p))).get()];
      // A badge may lead with an empty dot span ("<span><span></span>Most popular style</span>", 2D page).
      const spanTags = h3.parent().find("span").filter((_, s) => $(s).children().filter((_, c) => !$(c).is("span") || !!norm($(c).text())).length === 0 && !$(s).closest("h3, p").length && !!norm($(s).text())).map((_, s) => norm($(s).text())).get();
      // A short capability list inside the card (3D page: <ul><li>Character and creature animation</li>…) shows as its chips.
      const listTags = h3.nextAll("ul").find("li").filter((_, li) => $(li).children().length === 0 && norm($(li).text()).split(" ").length <= 7).map((_, li) => norm($(li).text())).get();
      // Card footer lines after the paragraph: "<span></span>Track A: Motion Manga PV" → chip; "↗ $878,000+ raised…" → text.
      const after = h3.nextAll("p").length ? h3.nextAll("p").last().nextAll("div") : h3.nextAll("div").slice(0, 0);
      const footTags = after.filter((_, x) => { const k = $(x).children(); return k.length === 1 && k.first().is("span") && !norm(k.first().text()) && !!norm($(x).text()); }).map((_, x) => norm($(x).text())).get();
      const results = after.filter((_, x) => { const k = $(x).children(); return k.length === 2 && k.eq(0).is("span") && /^[↗→✓]$/.test(norm(k.eq(0).text())) && k.eq(1).is("span"); }).map((_, x) => `${norm($(x).children().eq(0).text())} ${inner($, $(x).children().eq(1))}`).get();
      bodyHtml.push(...results);
      // A dot-led line between the title and the paragraph ("<span></span>Fastest · Most on-brand", corporate page).
      const dotTags = h3.nextUntil("p").filter((_, x) => $(x).is("div") && $(x).children().length > 0 && $(x).children().toArray().every((c) => $(c).is("span") && !norm($(c).text())) && !!norm($(x).text())).map((_, x) => norm($(x).text())).get();
      const tags = [...dotTags, ...(spanTags.length ? spanTags : listTags), ...footTags];
      // A list that did not become the card's chips is its inclusions.
      const list = spanTags.length ? h3.nextAll("ul").find("li").filter((_, li) => $(li).children().length === 0 && !!norm($(li).text())).map((_, li) => ({ text: norm($(li).text()), ...($(li).is("[data-missing]") ? { missing: true } : {}) })).get() : [];
      // Card number in a leaf div before the H3's wrapper ("01"), and label/text note pairs after it ("What it replaces").
      const wrap = h3.parent();
      const numEl = wrap.prev();
      const num = numEl.is("div") && !numEl.children().length && /^\d{1,2}$/.test(norm(numEl.text())) ? norm(numEl.text()) : undefined;
      const notes = wrap
        .nextAll("div")
        .add(h3.nextAll("div"))
        // A figure row after the paragraph (anime MV case cards): each value/label pair is a note.
        .add(h3.nextAll("p").last().nextAll("div").children("div"))
        .filter((_, d) => $(d).children().length === 2 && $(d).children().filter((_, c) => $(c).is("div") && !$(c).children().length).length === 2)
        .map((_, d) => ({ label: norm($(d).children().eq(0).text()), text: norm($(d).children().eq(1).text()), ...($(d).parent().prevAll("p").length && $(d).parent().siblings("h3").length === 1 ? { fig: true } : {}) }))
        .get();
      // Card call-to-action links (not inside the body text).
      const links = wrap
        .find("a")
        .add(wrap.nextAll("a"))
        .filter((_, a) => !$(a).closest("p, h3").length)
        .map((_, a) => ({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) }))
        .get();
      return { label, num, h3: norm(h3.text()), bodyHtml, tags, notes, links, ...(list.length ? { list } : {}) };
    })
    .get();
}

/** Stat tiles: a div whose first child is a number (with an optional <span> unit) and second a label. */
function stats($: cheerio.CheerioAPI): { title?: string; items: Stat[] } {
  const items: Stat[] = [];
  let title: string | undefined;
  const pair = (d: cheerio.Cheerio<AnyNode>) => {
    const kids = d.children();
    // value + label, optionally + a source line ("Source: …", may be a link). Value may hold a unit <span>.
    if ((kids.length !== 2 && kids.length !== 3) || kids.filter((_, k) => !$(k).is("div, span")).length) return null;
    if (kids.eq(1).children().length) return null;
    const cite = norm(kids.eq(2).text());
    // A short attribution as the third line: "Source: …", "… 2024", "Wikipedia / Sakura-Con official" or "UT Austin Gaming Industry data" (anime city pages).
    if (kids.length === 3 && !/^source\b/i.test(cite) && !(/\b(19|20)\d{2}$/.test(cite) && cite.split(" ").length <= 8) && !((/\s\/\s/.test(cite) || /\b(data|official|report|survey)$/i.test(cite)) && cite.split(" ").length <= 8)) return null;
    if (kids.eq(0).children().filter((_, c) => !$(c).is("span")).length) return null;
    // A value split into spans ("3<span>,4K</span><span>+</span>") is not itself a value/label pair.
    if (!/\p{L}/u.test(norm(kids.eq(1).text()))) return null;
    return { value: norm(kids.eq(0).text()), label: norm(kids.eq(1).text()), sourceHtml: kids.length === 3 ? inner($, kids.eq(2)) : undefined };
  };
  const numeric = (v: string) => /^[~≈<>+$¥€£]?[\d.,]+\s*\S*/.test(v);
  $("div").each((_, e) => {
    const d = $(e);
    const x = pair(d);
    if (!x) return;
    // A figure row inside a case card, after its paragraph (anime MV page: "30M+ · streams in 10 days"): the card's
    // own notes, not the section's stats (rollout batch C).
    if (d.parent().siblings("h3").length === 1 && d.parent().prevAll("p").length) return;
    // A non-numeric pair counts only inside a group with 2+ numeric siblings (e.g. "Published · Pricing. No Surprises.").
    const sibs = d.parent().children().toArray().map((c) => pair($(c))).filter(Boolean) as { value: string }[];
    // Fact rows (case-study cards: "2022 · Netflix premiere", "Studio Mir · Production studio") are 3+ short pairs with a number.
    const factRow = sibs.length >= 3 && sibs.some((y) => numeric(y.value)) && sibs.every((y) => y.value.split(" ").length <= 3);
    if (!numeric(x.value) && sibs.filter((y) => numeric(y.value)).length < 2 && !factRow) return;
    if (x.value.length > 24) return;
    items.push(x);
    // Group label: the leaf div before the group, or (motion graphics page) its first child when that is not a tile.
    const first = d.parent().children().first();
    const t = leafDivText($, d.parent().prev()) || (pair(first) ? "" : leafDivText($, first));
    if (t && !title) title = t;
  });
  return { title, items };
}

/** Numbered list: div > [div "1", div > [div title, div text]], titled by the leaf div before the group. */
function steps($: cheerio.CheerioAPI): Steps | null {
  const items: Steps["items"] = [];
  let title: string | undefined;
  $("div").each((_, e) => {
    const k = $(e).children();
    if (k.length !== 2 || !/^\d+$/.test(norm(k.eq(0).text())) || k.eq(0).children().length) return;
    const t = k.eq(1).children();
    if (t.length !== 2 || t.eq(0).children().length || t.eq(1).children().length) return;
    items.push({ n: norm(k.eq(0).text()), title: norm(t.eq(0).text()), text: norm(t.eq(1).text()) });
    title ??= leafDivText($, $(e).parent().prev()) || undefined;
  });
  // List form (anime opening "7-beat" list): <ul><li><span>1</span><span><strong>Title</strong> · text</span></li>…</ul>, titled by the label above.
  if (!items.length)
    $("ul").each((_, u) => {
      const lis = $(u).children("li");
      const ok = lis.length >= 3 && lis.toArray().every((li) => { const k = $(li).children(); return k.length === 2 && k.eq(0).is("span") && /^\d+$/.test(norm(k.eq(0).text())) && k.eq(1).is("span"); });
      if (!ok || items.length) return;
      lis.each((_, li) => {
        const body = $(li).children().eq(1);
        const strong = body.children("strong").first();
        const rest = body.clone();
        rest.children("strong").first().remove();
        items.push({ n: norm($(li).children().eq(0).text()), title: norm(strong.text()), text: norm(rest.text()) });
      });
      title = leafDivText($, $(u).prev()) || undefined;
    });
  return items.length ? { title, items } : null;
}

/** Tick list: <span> items preceded by an empty marker div, or <div><div></div> text</div> items. */
function ticks($: cheerio.CheerioAPI): string[] {
  const spans = $("span")
    .filter((_, e) => {
      const prev = $(e).prev();
      return prev.is("div, span") && !norm(prev.text()) && !prev.children().length;
    })
    .map((_, e) => inner($, $(e)))
    .get();
  const divs = $("div")
    .filter((_, e) => {
      const k = $(e).children();
      // Span markers count only outside cards (a card's "Fastest · Most on-brand" tag line is not a tick).
      if (k.first().is("span") && $(e).parent().children("h3").length) return false;
      // Also an icon set straight into the line, "<svg/> No obligations" (pricing page closing, rollout batch B).
      if (k.length === 1 && k.first().is("svg") && !!norm($(e).text()) && norm($(e).text()).length <= 60) return true;
      return k.length === 1 && k.first().is("div, span") && k.first().children().filter((_, c) => !$(c).is("svg")).length === 0 && !norm(k.first().text()) && !!norm($(e).text());
    })
    .map((_, e) => {
      const c = $(e).clone();
      c.children().first().remove();
      return norm(c.html() ?? "");
    })
    .get();
  return [...spans, ...divs];
}

/** Feature list: 3+ sibling items, each [optional icon] + short title + text (no H3). Groups of 3+ label/text callouts too. */
function features($: cheerio.CheerioAPI): { title?: string; items: Feature[] } {
  let best: { title?: string; items: Feature[] } = { items: [] };
  $("div").each((_, g) => {
    const kids = $(g).children();
    if (kids.length < 3) return;
    const items: Feature[] = [];
    kids.each((_, k) => {
      const parts = $(k).children().filter((_, c) => !$(c).is("svg") && !($(c).is("div") && !norm($(c).text())));
      if (parts.length !== 2) return;
      const [a, b] = [parts.eq(0), parts.eq(1)];
      if (!a.is("div") || a.children().length || !b.is("div")) return;
      if (b.children().filter((_, c) => !$(c).is("a, b, strong, em, span, br")).length) return;
      const t = norm(a.text());
      if (!t || t.split(" ").length > 8 || norm(b.text()).split(" ").length < 6) return;
      items.push({ title: t, textHtml: inner($, b) });
    });
    if (items.length >= 3 && items.length === kids.filter((_, k) => !!norm($(k).text())).length && items.length > best.items.length)
      best = { title: leafDivText($, $(g).prev()) || undefined, items };
    // Tool rows (anime city pages): a label div, then rows of [emoji span, name span, short line span]. The emoji is
    // decoration (no words); the name and line are the feature (rollout batch C).
    const first = kids.eq(0);
    const rows = kids.slice(1);
    const EMO = /^[\p{Extended_Pictographic}\uFE0F\u200D]+$/u;
    if (first.is("div") && !first.children().length && rows.length >= 3 && rows.toArray().every((r) => { const c = $(r).children(); return $(r).is("div") && c.length === 3 && c.toArray().every((x) => $(x).is("span") && !$(x).children().length) && EMO.test(norm(c.eq(0).text())); }) && rows.length > best.items.length)
      best = { title: norm(first.text()), items: rows.toArray().map((r) => ({ title: norm($(r).children().eq(1).text()), textHtml: inner($, $(r).children().eq(2)) })) };
  });
  return best;
}

/** Badges: a div whose 3+ children are all short leaf divs (e.g. "14-day turnaround · 1,000+ videos delivered"). */
function badges($: cheerio.CheerioAPI): string[] {
  const out: string[] = [];
  $("div").each((_, e) => {
    const k = $(e).children();
    if (k.length < 3 || k.filter((_, c) => !$(c).is("div") || $(c).children().length > 0 || norm($(c).text()).length > 60 || !norm($(c).text())).length) return;
    k.each((_, c) => void out.push(norm($(c).text())));
  });
  return out;
}

/** Timeline: div > [div "Week 1", div text], titled by the leaf div before the group. */
function timeline($: cheerio.CheerioAPI): Timeline | null {
  const items: Timeline["items"] = [];
  let title: string | undefined;
  $("div").each((_, e) => {
    const k = $(e).children();
    if (k.length !== 2 || k.eq(0).children().length || k.eq(1).children().length || !/^(week|day|step)\s*\d+/i.test(norm(k.eq(0).text()))) return;
    items.push({ when: norm(k.eq(0).text()), text: norm(k.eq(1).text()) });
    title ??= leafDivText($, $(e).parent().prev()) || undefined;
  });
  return items.length ? { title, items } : null;
}

export function parseBlock(html: string): Block {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const table = $("table").first();
  const h = head($);
  const taken = new Set((h?.links ?? []).map((l) => l.href + l.text));
  // Stand-alone links (not inside a paragraph, table or the heading block), e.g. "See the full portfolio".
  const links = $("a")
    .filter((_, a) => {
      if ($(a).closest("p, table, h2, h3, span").length) return false;
      // Card link: its parent is one card (exactly one H3). A link beside a whole card grid is stand-alone (3D "Start a Project").
      if ($(a).parent().find("h3").length === 1 || ($(a).parent().prevAll().find("h3").length && $(a).parent().parent().find("h3").length === 1)) return false;
      // Inline link inside a sentence (its parent is a text block with more text): rendered with that text, not on its own.
      const par = $(a).parent();
      const inlineParent = par.children().filter((_, c) => !$(c).is("a, b, strong, em, i, span, br, svg")).length === 0;
      return !(inlineParent && norm(par.text()) !== norm($(a).text()));
    })
    .map((_, a) => ({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) }))
    .get()
    .filter((l) => l.text && !taken.has(l.href + l.text) && !/^source\b/i.test(l.text));
  const s = stats($);
  const f = features($);
  const cardList = cards($);
  const chipText = new Set(cardList.flatMap((c) => c.tags));
  // Live call-to-action buttons (they open the old site's quote modal). Their label is the only word of these
  // closing blocks that nothing else accounted for, which is why 12 of them fell back to raw markup.
  const buttons = [
    ...new Set(
      $("button")
        .filter((_, x) => !$(x).closest("table, h2, h3").length && !$(x).children().filter((_, c) => !$(c).is("svg, span, b, strong, em")).length)
        .map((_, x) => norm($(x).text()))
        .get()
        .filter((t) => t && t.length <= 40 && !/^(read more|show more|less|next|previous|close|menu)$/i.test(t)),
    ),
  ];
  const b: Block = { head: h, buttons, looseImages: [], cards: cardList, cardsTitle: cardsTitle($), features: f.items, featuresTitle: f.title, tableHtml: table.length ? $.html(table) : undefined, stats: s.items, statsTitle: s.title, links, ticks: ticks($).filter((t) => !chipText.has(norm(t.replace(/<[^>]+>/g, " ")))), badges: badges($), steps: steps($), timeline: timeline($), extraHtml: [], source };
  // Stat tiles also read as features (value as title, label as text): keep them once, as stats (corporate page).
  if (b.stats.length && b.features.length && b.features.every((f) => b.stats.some((st) => st.value === f.title.trim()))) b.features = [];
  // Fact rows: a div holding exactly a label span and a value span, three or more siblings in a row.
  const facts = $("div")
    .filter((_, d) => {
      const k = $(d).children();
      return k.length === 2 && k.toArray().every((c) => $(c).is("span") && !$(c).children().length && !!norm($(c).text())) && $(d).siblings().length >= 2 && norm(k.eq(0).text()).length <= 30;
    })
    .map((_, d) => ({ label: norm($(d).children().eq(0).text()), value: norm($(d).children().eq(1).text()) }))
    .get();
  if (facts.length >= 3) b.facts = facts;
  // Glossary rows: [ [term (text or one link), tag span], definition div ], three or more in a row (corporate page).
  const defRows = $("div").filter((_, d) => {
    const k = $(d).children();
    if (k.length !== 2 || !k.eq(1).is("div") || k.eq(1).children().length || !norm(k.eq(1).text())) return false;
    const t = k.eq(0);
    const tk = t.children();
    const tag = tk.last();
    return t.is("div") && tag.is("span") && !tag.children().length && tk.length <= 2 && (tk.length === 1 || (tk.first().is("a") && !tk.first().children().length));
  });
  const defGroups = new Set(defRows.map((_, d) => $(d).parent().get(0)).get());
  if (defRows.length >= 3 && defGroups.size === 1)
    b.defs = defRows.map((_, d) => {
      const t = $(d).children().eq(0);
      const a = t.children("a");
      const term = norm(t.clone().children("span").remove().end().text());
      return { term, ...(a.length ? { href: a.attr("href") ?? "#" } : {}), tag: norm(t.children("span").text()), text: norm($(d).children().eq(1).text()) };
    }).get();
  b.extraHtml = leftovers(source, blockPieces(b));
  b.looseImages = looseImagesOf($, b);
  return b;
}

/** Hero: eyebrow span, lead paragraph, CTA links, proof bullets (<strong> lead-ins) and the stat panel. */
export function parseHero(html: string) {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const lead = $("p").first();
  // Eyebrow: a span with text, or (2D page) a short div before the lead whose span is only a coloured dot.
  const dotted = lead.prevAll("div").filter((_, e) => norm($(e).text()).length > 0 && norm($(e).text()).length <= 60 && !$(e).children().filter((_, c) => !!norm($(c).text())).length).first();
  const eyebrow = norm($("span").filter((_, e) => !!norm($(e).text())).first().text()) || norm(dotted.text());
  const ctas = lead.next("div").children("a").map((_, a) => ({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) })).get();
  // Live hero buttons ("Get a free quote", "Get a scoping call"): the hero renders the owner's own CTA instead
  // (locked 2026-11-18), but their labels still have to be accounted for or the whole hero falls back to raw
  // markup, which is what happened on 16 pages (owner's design review, 2026-11-24).
  const buttons = [...new Set($("button").map((_, b) => norm($(b).text())).get().filter((t) => t && t.length <= 40))];
  const bullets = $("div")
    .filter((_, e) => $(e).children("strong").length > 0 && !$(e).closest("p").length)
    .map((_, e) => inner($, $(e)))
    .get();
  const s = stats($);
  // Aside list ("What you get" + subtitle + tick items), and links outside the lead / CTA row (e.g. "View Pricing").
  const items = ticks($).filter((t) => norm(t.replace(/<[^>]+>/g, " ")) !== eyebrow);
  const firstTick = $("div").filter((_, e) => {
    const k = $(e).children();
    return k.length === 1 && k.first().is("div") && k.first().children().filter((_, c) => !$(c).is("svg")).length === 0 && !norm(k.first().text()) && !!norm($(e).text());
  }).first();
  const group = firstTick.parent();
  const titles = group.prev().children().filter((_, c) => $(c).is("div") && !$(c).children().length).map((_, c) => norm($(c).text())).get();
  const ctaRow = lead.next("div");
  const links = $("a")
    .filter((_, a) => !$(a).closest("p").length && !ctaRow.find(a).length && !$(a).closest("h1, h2, h3").length)
    .map((_, a) => ({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) }))
    .get();
  // The old WordPress quote card beside the hero ("Get a quote in 24 hours", a sentence, a note under the form):
  // one H3 whose box holds only short text leaves. Kept as a small panel under the hero CTA (owner, 2026-12-01).
  const cardH3 = $("h3").filter((_, e) => {
    const box = $(e).parent();
    return !box.find("h2, ul, ol, table, img").length && box.find("h3").length === 1 && norm(box.text()).length < 400;
  }).first();
  const card = cardH3.length
    ? { title: norm(cardH3.text()), textHtml: cardH3.parent().find("p, div").filter((_, e) => !$(e).children().filter((_, c) => !$(c).is("a, b, strong, em, i, span, br")).length && !!norm($(e).text())).map((_, e) => inner($, $(e))).get() }
    : undefined;
  // Proof lines written as an icon and a few words ("1,000+ videos delivered"): chips, the closing section's style.
  // Also as spans (pricing page hero, owner's browser review 2026-12-01: they rendered as lines with huge gaps).
  const chips = $("div, span").filter((_, e) => {
    const k = $(e).children();
    return k.length === 1 && k.first().is("svg") && norm($(e).text()).length > 0 && norm($(e).text()).length <= 40 && !cardH3.parent().find(e).length;
  }).map((_, e) => norm($(e).text())).get();
  const out = { eyebrow, leadHtml: lead.length ? inner($, lead) : "", ctas, buttons, bullets, items: firstTick.length ? items : [], itemsTitle: titles[0], itemsSub: titles[1], links, stats: s.items, statsTitle: s.title, chips, card, extraHtml: [] as string[], source };
  out.extraHtml = leftovers(source, [out.eyebrow, out.leadHtml, ...out.ctas.map((c) => c.text), ...out.buttons, ...out.bullets, ...out.items, out.itemsTitle ?? "", out.itemsSub ?? "", ...out.links.map((l) => l.text), out.statsTitle ?? "", ...out.stats.flatMap((x) => [x.value, x.label]), ...chips, ...(card ? [card.title, ...card.textHtml] : [])]);
  return out;
}

/** Process: week label, number, title, paragraph and tag chips per step. */
export function parseProcess(html: string) {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const read = (sel: string) =>
    $("p")
      .filter((_, p) => $(p).prevAll(sel).length >= 2)
      .map((_, p) => {
        const el = $(p);
        const prev = el.prevAll(sel).get().reverse().map((d) => norm($(d).text()));
        const parts = prev.length >= 3 ? prev.slice(-3) : ["", ...prev.slice(-2)];
        let [week, n] = parts;
        const title = parts[2];
        // "01" + phase label ("Pre-production") + title (3D pipeline): the number is the step number, the phase is the chip.
        if (/^\d{1,2}$/.test(week) && n && !/^\d{1,2}$/.test(n)) [week, n] = [n, week];
        // "Day 1 to 2" label + title inside a step whose number sits outside (real estate page): label = week, number from the step.
        if (!week && /^(week|day)\b/i.test(n)) {
          const num = norm(el.parent().prevAll("div").first().text());
          week = n;
          n = /^\d{1,2}$/.test(num) ? num : "";
        }
        const tags = el.next("div").children("span").map((_, s) => norm($(s).text())).get();
        return { week, n, title, bodyHtml: inner($, el), tags };
      })
      .get();
  const ok = (xs: ReturnType<typeof read>) => xs.length > 0 && xs.every((x) => /^\d{1,2}$/.test(x.n) || /^(week|day|step)\b/i.test(x.week));
  // Default: label/number/title divs before each step paragraph. Fallback (corporate page): "Stage 01" label + H3 title.
  let steps = read("div, span");
  if (!ok(steps)) {
    const staged = read("div, span, h3");
    if (staged.length && staged.every((x) => /^stage \d{1,2}$/i.test(x.n))) steps = staged;
  }
  // Fallback (AU city pages after R2 strips day-count spans): 3+ sequential steps with direct children [div "01"|"1", h3, p] inside a process heading.
  if (!ok(steps) && !(steps.length && steps.every((x) => /^stage \d{1,2}$/i.test(x.n))) && !$("table").length && /process|how we work/i.test($("h2").first().text())) {
    const numH3 = $("h3")
      .filter((_, h) => {
        const prev = $(h).prev();
        return prev.is("div") && !prev.children().length && /^\d{1,2}$/.test(norm(prev.text())) && $(h).next("p").length > 0 && $(h).parent().children().length === 3;
      })
      .map((_, h) => ({ week: "", n: norm($(h).prev().text()), title: norm($(h).text()), bodyHtml: inner($, $(h).next("p")), tags: [] as string[] }))
      .get();
    if (numH3.length >= 3 && numH3.every((s, i) => Number(s.n) === i + 1)) steps = numH3;
  }
  // Fallback (motion graphics page): "Phase 1 of 5" label beside a block holding the H3 title and the step paragraph.
  if (!ok(steps) && !(steps.length && steps.every((x) => /^stage \d{1,2}$/i.test(x.n)))) {
    const phased = $("h3")
      .filter((_, h) => $(h).next("p").length > 0)
      .map((_, h) => {
        const label = norm($(h).parent().prevAll("span, div").first().text());
        const m = label.match(/^phase (\d{1,2}) of \d{1,2}$/i);
        return m ? { week: label, n: m[1].padStart(2, "0"), title: norm($(h).text()), bodyHtml: inner($, $(h).next("p")), tags: [] as string[] } : null;
      })
      .get()
      .filter(Boolean) as ReturnType<typeof read>;
    if (phased.length >= 3) steps = phased;
  }
  // Fallback (anime pages): [number div] + H3 title + label lines (Japanese stage term, "Day 1") + paragraph + optional note
  // span. The day label is the chip, other labels become tags, the note follows the paragraph. "Stage 1: …" titles carry the number.
  if (!(steps.length && steps.every((x) => /^stage \d{1,2}$/i.test(x.n) || /^phase /i.test(x.week)))) {
    const anime = $("h3")
      .map((_, e) => {
        const h3 = $(e);
        const inWrap = !h3.nextAll("p").length && h3.parent().next("p").length > 0;
        const body = inWrap ? h3.parent().next("p") : h3.nextAll("p").first();
        if (!body.length) return null;
        const labels = (inWrap ? h3.nextAll("span, div") : h3.nextUntil("p")).filter((_, x) => !$(x).children().length && !!norm($(x).text())).map((_, x) => norm($(x).text())).get();
        const num = norm(h3.prev("div").text());
        const title = norm(h3.text());
        const m = title.match(/^stage (\d{1,2})\b/i);
        const n = /^\d{1,2}$/.test(num) ? num : m ? m[1].padStart(2, "0") : "";
        const noteEl = body.next("span").filter((_, x) => !$(x).children().length);
        // No label before the paragraph, a short timing note after it ("1-2 weeks", "24hr quote", Texas page): the note is the chip.
        const noteChip = !labels.length && noteEl.length && norm(noteEl.text()).split(" ").length <= 4 ? norm(noteEl.text()) : "";
        const day = labels.filter((l) => /^(day|week)s?\b/i.test(l)).pop() ?? labels[labels.length - 1] ?? noteChip;
        const note = noteChip ? noteEl.slice(0, 0) : noteEl;
        const bodyHtml = inner($, body) + (note.length ? `<br><br>${inner($, note)}` : "");
        // Track header ("Track A · Motion Manga PV Pipeline · 60–120 sec | 3–8 weeks") before a group of steps: chips on its first step.
        const card = inWrap ? h3.parent().parent() : h3.parent();
        const hd = card.index() === 0 ? card.parent().prev() : null;
        const group = hd && hd.is("div") && hd.children().length >= 2 && hd.children().toArray().every((c) => $(c).is("div") && !$(c).children().length) ? hd.children().map((_, c) => norm($(c).text())).get() : [];
        return n ? { week: day, n, title, bodyHtml, tags: [...group, ...labels.filter((l) => l !== day)] } : null;
      })
      .get()
      .filter(Boolean) as ReturnType<typeof read>;
    // Only when every step has its day/week label (keeps numbered reason cards, which have none, out).
    if (anime.length >= 3 && anime.every((x) => x.week) && anime.some((x) => /^(day|week)s?\b/i.test(x.week) || /^\d[\d–-]*\s*(days?|weeks?)$/i.test(x.week))) steps = anime;
  }
  const h = head($);
  const st = ok(steps) || (steps.length > 0 && steps.every((x) => /^stage \d{1,2}$/i.test(x.n) || /^phase \d{1,2} of \d{1,2}$/i.test(x.week))) ? steps : [];
  const pieces = [...(h ? [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text])] : []), ...st.flatMap((x) => [x.week, x.n, x.title, x.bodyHtml, ...x.tags])];
  // Live <button> labels ("Get a free quote"): the locked process CTA renders instead, as on the hero (Family 6).
  // The same goes for a closing quote link after the steps ("Get a Free Quote" to /contact/, frame-by-frame page).
  const quoteLinks = $("a[href='/contact/']").filter((_, a) => !$(a).closest("p, h2, h3").length).map((_, a) => norm($(a).text())).get();
  const buttons = [...new Set([...$("button").map((_, b) => norm($(b).text())).get(), ...quoteLinks].filter((t) => t && t.length <= 40))];
  const stepTitles = new Set(st.map((x) => x.title));
  const extraH3 = st.length ? $("h3").map((_, e) => norm($(e).text())).get().filter((t) => t && !stepTitles.has(t)).map((t) => `<h3>${t}</h3>`) : [];
  return { head: h, steps: st, buttons, extraHtml: [...extraH3, ...leftovers(source, [...pieces, ...buttons, ...extraH3])], source };
}

/** FAQ: live accordion buttons (question span) followed by the answer div. */
export function parseFaq(html: string) {
  const raw = cheerio.load(html, null, false);
  // Accordion buttons: the question in the button's first span, or (blog posts) as the button's own text ending in "?",
  // followed by the answer div (a single wrapping div is unwrapped).
  const question = (b: AnyNode) => {
    const span = norm(raw(b).children("span").first().text());
    if (/\p{L}/u.test(span)) return span;
    // Question as the button's own text; icon spans ("+", "›") are not part of it.
    const c = raw(b).clone();
    c.children("span, svg").filter((_, x) => !/\p{L}/u.test(raw(x).text())).remove();
    const own = norm(c.text());
    return own.endsWith("?") ? own : "";
  };
  const answer = (b: AnyNode) => {
    const d = raw(b).next("div");
    const inner1 = d.children().length === 1 && d.children().first().is("div") && !d.contents().filter((_, n) => n.type === "text" && !!norm((n as unknown as { data: string }).data)).length ? d.children().first() : d;
    return stripHeldClaims(norm(raw.html(inner1.contents()) ?? ""));
  };
  const items = raw("button")
    .filter((_, b) => /\p{L}/u.test(norm(raw(b).children("span").first().text())) || norm(raw(b).text()).replace(/[^\p{L}\p{N}?]+$/u, "").endsWith("?"))
    .map((_, b) => ({ q: question(b), a: answer(b) }))
    .get()
    .filter((x) => x.q && x.a);
  // Native accordions (city posts): <details><summary>Question? <span><svg/></span></summary><div>answer</div></details>.
  if (!items.length)
    raw("details").each((_, d) => {
      const s = raw(d).children("summary").first().clone();
      s.children("span, svg").filter((_, x) => !/\p{L}/u.test(raw(x).text())).remove();
      const q = norm(s.text());
      const a = raw(d).children("summary").first().next("div");
      const inner = a.children().length === 1 && a.children().first().is("div") ? a.children().first() : a;
      if (q.endsWith("?") && a.length) items.push({ q, a: stripHeldClaims(norm(raw.html(inner.contents()) ?? "")) });
    });
  const $ = cheerio.load(liveHtml(html), null, false);
  const h = head($);
  // Div accordions (anime pages): <div><span>Question?</span><span><svg/></span></div><div>answer</div>, in a FAQ-marked section.
  if (!items.length && /\b(faqs?|questions?)\b/i.test(`${h?.eyebrow ?? ""} ${raw("h2").first().text()}`)) {
    raw("div").each((_, q) => {
      const kids = raw(q).children();
      const first = kids.first();
      if (!first.is("span") || first.children().length || !norm(first.text()).endsWith("?")) return;
      if (kids.length > 2 || (kids.length === 2 && norm(kids.eq(1).text()))) return;
      const a = raw(q).next("div");
      if (a.length) items.push({ q: norm(first.text()), a: stripHeldClaims(norm(raw.html(a.children().length === 1 && a.children().first().is("div") ? a.children().first().contents() : a.contents()) ?? "")) });
    });
  }
  // Paragraph pairs (blog posts): <div><p>Question?</p><p>Answer</p></div>, or the question as a plain text div
  // (<div><div>Question?</div><p>Answer</p></div>, the question may hold a link) and the answer as an inline-only div, in a FAQ-marked section.
  if (!items.length && /\b(faqs?|questions?)\b/i.test(`${h?.eyebrow ?? ""} ${raw("h2").first().text()}`)) {
    raw("div").each((_, q) => {
      const k = raw(q).children();
      const qEl = k.eq(0).is("p") || (k.eq(0).is("div") && k.eq(0).children().filter((_, c) => !raw(c).is("a, strong, b, em, i, span, br")).length === 0);
      // Answer: a paragraph, or (city posts) a div holding only inline content.
      const aEl = k.eq(1).is("p") || (k.eq(1).is("div") && k.eq(1).children().filter((_, c) => !raw(c).is("a, strong, b, em, i, span, br")).length === 0);
      if (k.length === 2 && qEl && aEl && norm(k.eq(0).text()).endsWith("?")) items.push({ q: norm(k.eq(0).text()), a: stripHeldClaims(norm(raw.html(k.eq(1).contents()) ?? "")) });
    });
  }
  // Question cards (corporate page & Wave 1/2 blog posts): H3 questions ending in "?", each followed by its answer paragraph, in a section
  // whose eyebrow or H2 marks it as the FAQ. Only when there is no accordion.
  if (!items.length && /\b(faqs?|questions?)\b/i.test(`${h?.eyebrow ?? ""} ${raw("h2").first().text()}`)) {
    raw("h3").each((_, q) => {
      const t = norm(raw(q).text());
      const a = raw(q).next("p").length ? raw(q).next("p") : raw(q).parent().next("p");
      if (t.endsWith("?") && a.length) items.push({ q: t, a: stripHeldClaims(norm(raw.html(a.contents()) ?? "")) });
    });
  }
  // When FAQ items live directly as sibling <h3>/<p> elements after <h2>, head() also collects those <p> answers in introHtml.
  // Strip any intro paragraph already represented in an accordion item so answers never duplicate next to the accordion.
  if (h && items.length && h.introHtml.length) {
    const ansKeys = new Set(items.map((x) => textKey(x.a)));
    h.introHtml = h.introHtml.filter((p) => !ansKeys.has(textKey(p)));
  }
  return { head: h, items, source: html };
}


export type Review = { name: string; initials?: string; role?: string; headline?: string; meta: string[]; quoteHtml: string };

/** Testimonials: cards that hold a quoted paragraph (“…”), with name / role / date / project / source lines. */
export function parseTestimonials(html: string) {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  // A quote is a <p> opening with a quotation mark, or (about-us) a text-only div right after a row of star icons.
  const starRow = (x: cheerio.Cheerio<AnyNode>) => x.is("div") && !norm(x.text()) && x.children("svg").length >= 3 && x.children().length === x.children("svg").length;
  const items: Review[] = $("p, div")
    .filter((_, p) => ($(p).is("p") ? /^[“"]/.test(norm($(p).text())) : !$(p).children().filter((_, c) => !$(c).is("span, b, strong, em, br")).length && norm($(p).text()).length > 40 && starRow($(p).prev())))
    .map((_, p) => {
      const card = $(p).parent();
      const quoteEl = p;
      const lines: string[] = [];
      let name = "";
      let role: string | undefined;
      let initials: string | undefined;
      let headline: string | undefined;
      card.children().each((_, c) => {
        const el = $(c);
        if (c === quoteEl || starRow(el)) return;
        // The card's own headline is a <p> before the quote ("Completion rates up from 61% to 94%").
        if (el.is("p")) {
          const t = norm(el.text());
          if (t && !/^[“"]/.test(t) && !headline) headline = t;
          return;
        }
        if (el.is("button")) return;
        const leafs = el.find("div").filter((_, d) => !$(d).children().length && !!norm($(d).text()));
        if (!name && leafs.length >= 1 && el.find("div").length > 1) {
          const ls = leafs.map((_, x) => norm($(x).text())).get();
          // The avatar block repeats the name: "AB" beside "Alex Brown", or "A.B" beside "A.B." on the anime page,
          // where the dot kept it out of the test above and the name became "A.B" with "A.B." as the role. One name
          // per review (owner 2026-11-25); the text itself is untouched.
          const sameName = (a: string, b: string) => a.replace(/[.\s]/g, "").toLowerCase() === b.replace(/[.\s]/g, "").toLowerCase();
          if (ls.length > 1 && (/^[A-Z]{1,3}$/.test(ls[0]) || sameName(ls[0], ls[1]))) initials = ls.shift();
          name = ls[0];
          role = ls[1];
          if (ls.length > 2) lines.push(...ls.slice(2));
          return;
        }
        const t = norm(el.text());
        if (t && /[\p{L}\p{N}]/u.test(t)) lines.push(t); // skip decorative glyph-only lines
      });
      return { name, initials, role, headline, meta: lines, quoteHtml: inner($, $(p)) };
    })
    .get();
  const h = head($);
  const st = stats($);
  const pieces = [...(h ? [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text])] : []), ...items.flatMap((r) => [r.initials ?? "", r.name, r.role ?? "", r.headline ?? "", ...r.meta, r.quoteHtml]), ...st.items.flatMap((x) => [x.value, x.label])];
  return { head: h, items, stats: st.items, extraHtml: leftovers(source, pieces), source };
}


/** Every text piece a ContentSection renders for a block (used by the word-for-word coverage check). */
/** Images of a block that none of its structured pieces carry, so a caller can render them instead of losing them. */
function looseImagesOf($: cheerio.CheerioAPI, b: Block): string[] {
  const placed = new Set<string>();
  const scan = (html: string) => {
    for (const m of html.matchAll(/<img\b[^>]*>/g)) placed.add(m[0]);
  };
  for (const c of b.cards) c.bodyHtml.forEach(scan);
  for (const f of b.features) scan(f.textHtml);
  [b.tableHtml ?? "", ...(b.head ? [b.head.h2Html, ...b.head.introHtml] : []), ...b.extraHtml].forEach(scan);
  return $("img")
    .map((_, e) => $.html(e) ?? "")
    .get()
    .filter((tag) => tag && !placed.has(tag) && !isBlocked(tag));
}

export function blockPieces(b: Block): string[] {
  const h = b.head;
  return [
    ...(h ? [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text])] : []),
    ...(b.facts ?? []).flatMap((f) => [f.label, f.value, f.label + f.value]),
    ...(b.defs ?? []).flatMap((d) => [d.term, d.tag, d.text, d.term + d.tag]),
    ...b.cards.flatMap((c) => [c.label ?? "", c.num ?? "", c.mark ?? "", ...(c.list ?? []).map((x) => x.text), c.h3, ...c.bodyHtml, ...c.tags, ...c.notes.flatMap((n) => [n.label, n.text, n.label + n.text]), ...c.links.map((l) => l.text)]),
    b.featuresTitle ?? "",
    b.cardsTitle ?? "",
    ...b.features.flatMap((x) => [x.title, x.textHtml]),
    b.tableHtml ?? "",
    b.statsTitle ?? "",
    ...b.stats.flatMap((s) => [s.value, s.label, s.sourceHtml ?? ""]),
    ...b.links.map((l) => l.text),
    ...b.buttons,
    ...b.ticks,
    ...b.badges,
    b.steps?.title ?? "",
    ...(b.steps?.items ?? []).flatMap((x) => [x.n, x.title, x.text]),
    b.timeline?.title ?? "",
    ...(b.timeline?.items ?? []).flatMap((x) => [x.when, x.text]),
    ...b.extraHtml,
  ];
}

/** Video section (anime pages): head + YouTube embeds, each with a category and a name line, then closing text and links. */
export function parseVideos(html: string) {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const items = $("iframe")
    .map((_, f) => {
      const id = ($(f).attr("src") ?? "").match(/embed\/([\w-]+)/)?.[1];
      // Category and name: the leaf divs right after the player (a grid of project tiles there is not a label).
      const lab = $(f).parent().next("div");
      const labels = lab.children().length && lab.children().toArray().every((x) => $(x).is("div") && !$(x).children().length) ? lab.children().map((_, x) => norm($(x).text())).get() : [];
      return id ? { youtube: id, title: $(f).attr("title") ?? "", category: labels[0] ?? "", name: labels[1] ?? "", alt: "" } : null;
    })
    .get()
    .filter(Boolean) as { youtube: string; title: string; category: string; name: string; alt?: string }[];
  // Facade showreel image (animation-studio city pages): standalone YouTube thumbnail outside an <a>.
  if (!items.length) {
    $("img").each((_, img) => {
      if ($(img).closest("a").length) return;
      const id = ($(img).attr("src") ?? "").match(/i\.ytimg\.com\/vi\/([\w-]+)/)?.[1];
      if (id) items.push({ youtube: id, title: "Studio Showreel", category: "", name: "", alt: $(img).attr("alt") ?? "" });
    });
  }
  // Project tiles (2D & animation-studio city pages): an <a> to a case study holding a still, its name in the div/p after the link.
  const tiles = $("a")
    .filter((_, a) => $(a).find("img").length === 1 && !norm($(a).text()) && $(a).next("div, p").length === 1 && !$(a).next("div, p").children().length && !!norm($(a).next("div, p").text()))
    .map((_, a) => ({ href: $(a).attr("href") ?? "#", name: norm($(a).next("div, p").text()), image: $(a).find("img").attr("src") ?? "", alt: $(a).find("img").attr("alt") ?? "" }))
    .get();
  const h = head($);
  const links = $("a")
    .filter((_, a) => !$(a).closest("p, h2").length && !tiles.some((t) => t.href === $(a).attr("href") && !norm($(a).text())))
    .map((_, a) => ({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) }))
    .get()
    .filter((l) => l.text && !(h?.links ?? []).some((x) => x.href === l.href && x.text === l.text));
  const buttons = $("button").map((_, b) => norm($(b).text())).get().filter(Boolean);
  const pieces = [...(h ? [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text])] : []), ...items.flatMap((i) => [i.category, i.name]), ...tiles.map((t) => t.name), ...links.map((l) => l.text), ...buttons];
  return { head: h, items, tiles, links, buttons, extraHtml: leftovers(source, pieces), source };
}

export type StatTile = { eyebrow?: string; value: string; label: string; stars?: number };
export type StatsMosaic = { tiles: StatTile[]; images: string[]; extraHtml: string[] };

/**
 * The trust mosaic under the hero on 23 service pages: a wall of stills with stat tiles set into it, and no heading
 * of any kind, so `ContentSection` bailed on the missing `head` and the whole section rendered as raw markup
 * (owner's design review, 2026-11-24). Each tile in the live markup is
 *
 *     <div><span>1K</span><div><div></div><div>1000+</div><div>Videos Delivered</div></div></div>
 *
 * where the `<span>` is the live site's counter badge: a short form of the value that sat beside it and read as a
 * second, broken number ("1K" next to "1000+", "★★" next to the stars). The owner approved showing one value
 * (2026-11-25), so the badge is dropped and the value and label are kept exactly as live, through `rewriteText` so
 * the one-rating rule still applies. The live marquee prints every tile twice; the second copy is dropped the way
 * `dedupeClones` drops it elsewhere. Returns null unless every word of the section is inside a tile, a badge or one
 * of the leftover blocks, so no copy can be lost silently.
 */
export function parseStatsMosaic(html: string): StatsMosaic | null {
  const $ = cheerio.load(html, null, false);
  const tiles: StatTile[] = [];
  const seen = new Set<string>();
  const covered: string[] = [];
  $("div").each((_, el) => {
    const kids = $(el).children();
    if (kids.length !== 2 || kids.eq(0).prop("tagName") !== "SPAN" || kids.eq(1).prop("tagName") !== "DIV") return;
    const badge = norm(kids.eq(0).text());
    if (!badge || badge.length > 12) return;
    let stars = 0;
    const leaves: string[] = [];
    kids.eq(1).find("*").each((_, n) => {
      const e = $(n);
      if (e.children().length) return;
      const t = norm(e.text());
      if (!t) return;
      if (/^[★☆]+$/.test(t)) return void (stars += t.length);
      leaves.push(t);
    });
    if (leaves.length < 2) return;
    // The tile's markup, not its text: `words()` breaks on tags, and a tile's text runs together ("1K1000+Videos").
    covered.push($.html(el) ?? "");
    const key = leaves.join("|");
    if (seen.has(key)) return;
    seen.add(key);
    tiles.push({
      ...(leaves.length > 2 ? { eyebrow: rewriteText(leaves[0]) } : {}),
      value: rewriteText(leaves[leaves.length - 2]),
      label: rewriteText(leaves[leaves.length - 1]),
      ...(stars ? { stars: Math.min(stars, 5) } : {}),
    });
  });
  if (tiles.length < 3) return null;

  const images: string[] = [];
  const srcs = new Set<string>();
  $("img").each((_, el) => {
    const tag = $.html(el) ?? "";
    const src = $(el).attr("src") ?? "";
    if (!src || srcs.has(src) || isBlocked(tag)) return;
    srcs.add(src);
    images.push(tag);
  });

  // Anything else with text in it (the "Our Promise" card), kept verbatim and rendered beside the stats.
  const rest = html.replace(/<img[^>]*>/g, " ");
  const blocks = leftovers(rest, covered);
  // Coverage counts every copy, including the marquee's clones; only the rendered list is deduped.
  if (missing(rest, [...covered, ...blocks]).length) return null;
  const extraHtml = [...new Set(blocks.map((h) => stripHeldClaims(h)))].filter((h) => norm(cheerio.load(h, null, false).root().text()));
  return { tiles, images, extraHtml };
}

export type StepCarousel = { head: Head; steps: { n: string; week: string; title: string; bodyHtml: string; tags: string[] }[] };

/**
 * The five-step carousel on the 12 city pages and /real-estate-explainer-video/ (owner's design review 2026-11-24).
 * Each step is an <article> holding a number div, an H3, its paragraphs, a "Read more" button and a decorative
 * <svg>; no content shape matched it, so the section rendered as raw markup. Kept out of `parseProcess` on purpose:
 * `classify()` calls that to decide which sections are the process, and a numbered services list or buyer's guide in
 * the same markup would be renamed site-wide. Returns null unless the only thing left over is the carousel's own
 * "01 / 05" counter, so those lists stay where they are.
 */
export function parseStepCarousel(html: string): StepCarousel | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const steps = $("article")
    .map((_, e) => {
      const art = $(e);
      const h3 = art.find("h3").first();
      const body = h3.nextAll("p");
      const num = norm(art.find("div").filter((_, d) => !$(d).children().length).first().text());
      if (!h3.length || !body.length || !/^\d{1,2}$/.test(num)) return null;
      return { n: num, week: "", title: norm(h3.text()), bodyHtml: body.map((_, b) => inner($, $(b))).get().join("<br><br>"), tags: [] as string[] };
    })
    .get()
    .filter(Boolean) as StepCarousel["steps"];
  const h = head($);
  if (!h || steps.length < 3) return null;
  // A closing quote link ("Start Your Project" to /contact/): the locked process CTA renders in its place.
  const quote = $("a[href='/contact/']").filter((_, a) => !$(a).closest("article, p, h2").length).map((_, a) => norm($(a).text())).get();
  const pieces = [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text).filter((t) => !quote.includes(t)), ...h.callouts.flatMap((c) => [c.label, c.text]), ...steps.flatMap((x) => [x.n, x.title, x.bodyHtml]), ...quote];
  const chrome = /^\s*\d{1,2}\s*\/\s*\d{1,2}\s*$/;
  if (!leftovers(source, pieces).every((x) => chrome.test(x.replace(/<[^>]+>/g, "")))) return null;
  return { head: h, steps };
}

/**
 * A section whose whole content is one call-to-action link, repeated by the live site's scrolling ticker
 * ("Get in touch →" eight times inside a single `<a>`): 22 pages carry one. `dedupeClones` collapses the repeats,
 * but there is no heading and nothing else to parse, so `ContentSection` bailed and it rendered as raw markup
 * (owner's design review, 2026-11-24). Returns the one link, or null if the section holds anything else.
 */
export function parseCtaOnly(html: string): { href: string; text: string } | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  if ($("h1, h2, h3, h4, p, img, table, ul, ol, button").length) return null;
  const links = $("a").map((_, a) => ({ href: $(a).attr("href") ?? "", text: norm($(a).text()) })).get().filter((l) => l.href && l.text);
  if (!links.length) return null;
  const [first] = links;
  if (!links.every((l) => l.href === first.href && l.text === first.text)) return null;
  // The link's text is all the text there is.
  if (missing(source, [first.text]).length) return null;
  return first;
}

export type IconCard = { icon?: string; title: string; bodyHtml: string; tags: string[]; /** Label in front of the chips ("Common formats"). */ tagsLabel?: string };
export type IconCards = { head: Head; cards: IconCard[]; quote: PersonQuote | null; extraHtml: string[] };
export type PersonQuote = { initials?: string; name: string; role: string; quoteHtml: string };

/**
 * Live icon cards: an emoji, a title, a paragraph and sometimes a row of chips, repeated three to eight times
 * ("Anime animation for every creator type", "Why creators choose our anime animation studio", the /about-us/
 * principles). Neither `cards()` nor `features()` recognises the shape, so the sections rendered as raw markup or as
 * a column of paragraphs (owner's design review, 2026-11-24). A person's quote card at the end of the group (the
 * founder block) is returned beside them. Null unless every word is accounted for.
 */
export function parseIconCards(html: string): IconCards | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const h = head($);
  if (!h) return null;
  const cards: IconCard[] = [];
  const used: string[] = [];
  $("div").each((_, el) => {
    const box = $(el);
    const kids = box.children();
    if (kids.length < 3 || kids.length > 4) return;
    const first = kids.eq(0);
    const second = kids.eq(1);
    const body = kids.eq(2);
    // The icon is an emoji in a leaf div, or (2D page) a div holding only an <svg>, which carries no glyph to map.
    const svgIcon = first.children().length === 1 && first.children().first().is("svg") && !norm(first.text());
    if (!first.is("div") || (first.children().length && !svgIcon) || !second.is("div") || second.children().length) return;
    if (!body.is("p")) return;
    const icon = norm(first.text());
    const title = norm(second.text());
    if ((!icon && !svgIcon) || !title || icon.length > 6 || title.length > 90) return;
    // Chips: spans directly in the fourth child, or a label then a span holding the chip spans ("Common formats").
    const row = kids.eq(3);
    const group = row.children("span").filter((_, s) => $(s).children("span").length > 0);
    const chips = kids.length === 4 ? (group.length ? group.children("span") : row.children("span")).map((_, s) => norm($(s).text())).get().filter(Boolean) : [];
    const tagsLabel = group.length ? norm(row.clone().children().remove().end().text()) || undefined : undefined;
    if (kids.length === 4 && !chips.length) return;
    cards.push({ icon: icon || undefined, title, bodyHtml: inner($, body), tags: chips, ...(tagsLabel ? { tagsLabel } : {}) });
    used.push($.html(el) ?? "");
  });
  if (cards.length < 3) return null;

  // The founder block: initials, then a name, a role and a quote.
  let quote: PersonQuote | null = null;
  $("div").each((_, el) => {
    if (quote) return;
    const box = $(el);
    const kids = box.children();
    if (kids.length !== 2 || !kids.eq(0).is("div") || kids.eq(0).children().length || !kids.eq(1).is("div")) return;
    const inner2 = kids.eq(1).children();
    if (inner2.length < 3 || !inner2.eq(2).is("p")) return;
    const initials = norm(kids.eq(0).text());
    if (!initials || initials.length > 4) return;
    quote = { initials, name: norm(inner2.eq(0).text()), role: norm(inner2.eq(1).text()), quoteHtml: inner($, inner2.eq(2)) };
    used.push($.html(el) ?? "");
  });

  const pieces = [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text]), ...used];
  const extra = leftovers(source, pieces);
  if (missing(source, [...pieces, ...extra]).length) return null;
  return { head: h, cards, quote, extraHtml: extra };
}

export type ComparePanel = { title: string; subtitle?: string; tagline?: string; bodyHtml: string; features: string[]; footLabel?: string; footText?: string; cta?: { href: string; text: string } };
export type ComparePanels = { head: Head; panels: ComparePanel[]; extraHtml: string[] };

/**
 * Two live panels set side by side ("Indie Anime Pipeline / Clip Studio Paint" against "Studio-Grade Pipeline /
 * Toon Boom Harmony"): a title, the tool, a tagline, a paragraph, a list of what the pipeline includes, a "Best for"
 * line and a call to action. Nothing in the generic parse matched it, so it rendered as loose lines (owner's design
 * review, 2026-11-24). Null unless every word is accounted for.
 */
export function parseComparePanels(html: string): ComparePanels | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const h = head($);
  if (!h) return null;
  const panels: ComparePanel[] = [];
  const used: string[] = [];
  $("div").each((_, el) => {
    const box = $(el);
    const kids = box.children().filter((_, c) => !!norm($(c).text()) || $(c).children().length > 0);
    if (kids.length < 5) return;
    if (!kids.eq(0).is("div") || kids.eq(0).children().length) return;
    const para = kids.filter((_, c) => $(c).is("p")).first();
    const list = kids.filter((_, c) => $(c).is("div") && $(c).children("div").length >= 3 && $(c).children("div").toArray().every((d) => !$(d).children().length)).first();
    if (!para.length || !list.length) return;
    const lines = kids.toArray().filter((c) => $(c).is("div") && !$(c).children().length).map((c) => norm($(c).text())).filter(Boolean);
    const a = kids.filter((_, c) => $(c).is("a")).first();
    const features = list.children("div").map((_, d) => norm($(d).text())).get().filter(Boolean);
    const [title, subtitle, tagline] = lines;
    if (!title || features.length < 3) return;
    panels.push({
      title,
      ...(subtitle ? { subtitle } : {}),
      ...(tagline ? { tagline } : {}),
      bodyHtml: inner($, para),
      features,
      ...(lines[3] ? { footLabel: lines[3] } : {}),
      ...(lines[4] ? { footText: lines[4] } : {}),
      ...(a.length ? { cta: { href: a.attr("href") ?? "#", text: norm(a.text()) } } : {}),
    });
    used.push($.html(el) ?? "");
  });
  if (panels.length !== 2) return null;
  const pieces = [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text]), ...used];
  const extra = leftovers(source, pieces);
  if (missing(source, [...pieces, ...extra]).length) return null;
  return { head: h, panels, extraHtml: extra };
}

export type CompareGrid = { head: Head; columns: string[]; rows: { label: string; cells: string[] }[]; extraHtml: string[] };

/**
 * A comparison written as a grid of divs rather than a <table> ("Motion Manga PV vs. Full Anime Trailer"): a header
 * row of column names, then one row per attribute. It rendered as loose lines because nothing looks for this shape
 * (owner's design review, 2026-11-24). Null unless every word is accounted for.
 */
export function parseCompareGrid(html: string): CompareGrid | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const h = head($);
  if (!h) return null;
  let grid: CompareGrid | null = null;
  $("div").each((_, el) => {
    if (grid) return;
    const rowsEl = $(el).children("div").filter((_, r) => $(r).children("div").length === 3);
    if (rowsEl.length < 3) return;
    const read = (r: cheerio.Cheerio<never>) => r.children("div").map((_, c) => norm($(c).text())).get();
    const all = rowsEl.toArray().map((r) => read($(r) as cheerio.Cheerio<never>));
    const [header, ...body] = all;
    if (!header || header[0] || !header[1] || !header[2]) return; // first cell of the header row is empty
    if (body.some((r) => !r[0])) return;
    grid = {
      head: h,
      columns: [header[1], header[2]],
      rows: body.map((r) => ({ label: r[0], cells: [r[1], r[2]] })),
      extraHtml: [],
    };
    const pieces = [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text]), $.html(el) ?? ""];
    const extra = leftovers(source, pieces);
    if (missing(source, [...pieces, ...extra]).length) grid = null;
    else grid.extraHtml = extra;
  });
  return grid;
}

export type GuideSection = {
  head: Head;
  proseHtml: string[];
  guidesTitle?: string;
  links: { href: string; text: string }[];
  quick?: { label: string; bodyHtml: string };
  checklist: { title: string; text: string }[];
  extraHtml: string[];
};

/**
 * The definition block at the foot of a service page: a few paragraphs of prose, a second heading with a list of
 * guide links under it, a "Quick Answer" callout and a checklist of what the thing actually means. It rendered as
 * raw markup, and its second heading had no section of its own (owner's design review, 2026-11-24; the stray-heading
 * finding). Null unless every word is accounted for.
 */
export function parseGuideSection(html: string): GuideSection | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const h = head($);
  if (!h) return null;
  const h2s = $("h2");
  if (h2s.length < 2) return null;
  const second = h2s.eq(1);
  const guidesTitle = norm(second.text());
  const list = second.nextAll("ul").first();
  const links = list.find("a").map((_, a) => ({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) })).get().filter((l) => l.text);
  if (!links.length) return null;
  // Prose: the paragraphs between the first heading and the second.
  const proseHtml = second
    .prevAll("p")
    .toArray()
    .reverse()
    .map((p) => inner($, $(p)))
    .filter((x) => norm(cheerio.load(x, null, false).root().text()));

  // "Quick Answer": a short label above a paragraph, in its own box.
  let quick: GuideSection["quick"];
  $("div").each((_, el) => {
    if (quick) return;
    const kids = $(el).children();
    if (kids.length !== 2 || !kids.eq(0).is("div") || kids.eq(0).children().length || !kids.eq(1).is("p")) return;
    const label = norm(kids.eq(0).text());
    if (!label || label.length > 30) return;
    quick = { label, bodyHtml: inner($, kids.eq(1)) };
  });

  // Checklist: an icon beside a title and a line of explanation, repeated.
  const checklist: GuideSection["checklist"] = [];
  $("div").each((_, el) => {
    const kids = $(el).children();
    if (kids.length !== 2 || kids.eq(0).find("svg").length === 0) return;
    const body = kids.eq(1).children("div");
    if (body.length !== 2) return;
    const title = norm(body.eq(0).text());
    const text = norm(body.eq(1).text());
    if (!title || !text) return;
    checklist.push({ title, text });
  });

  const pieces = [
    h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text]),
    ...proseHtml, guidesTitle, ...links.map((l) => l.text),
    quick?.label ?? "", quick?.bodyHtml ?? "", ...checklist.flatMap((c) => [c.title, c.text]),
  ];
  const extra = leftovers(source, pieces);
  if (missing(source, [...pieces, ...extra]).length) return null;
  return { head: h, proseHtml, guidesTitle, links, quick, checklist, extraHtml: extra };
}

/**
 * A live <table> that is really a yes/no comparison (frame-by-frame vs rigged): header cells, then one label cell and
 * one value per option on every row, and at least half the values a tick or a cross. Returned as the compare-table
 * shape so it renders in the approved design; any other table stays a table. `highlight` is the option with the most
 * ticks, which is the one we offer.
 */
export function tableGrid(tableHtml: string): { corner: string; columns: string[]; rows: { label: string; cells: string[] }[]; highlight: number } | null {
  const $ = cheerio.load(tableHtml, null, false);
  const th = $("thead th").map((_, e) => norm($(e).text())).get();
  if (th.length < 3) return null;
  const rows: { label: string; cells: string[] }[] = [];
  let ok = true;
  $("tbody tr").each((_, tr) => {
    const td = $(tr).children("td, th");
    if (td.length !== th.length || td.find("table, ul, ol, p, a, img").length) ok = false;
    else rows.push({ label: norm(td.eq(0).text()), cells: td.slice(1).map((_, c) => norm($(c).text())).get() });
  });
  if (!ok || rows.length < 2) return null;
  const mark = (x: string) => (/^(✓|✔|yes\b)/i.test(x) ? 1 : /^(✗|✕|×|no\b)/i.test(x) ? -1 : 0);
  const cells = rows.flatMap((r) => r.cells);
  if (cells.filter((c) => mark(c) !== 0).length * 2 < cells.length) return null;
  const score = th.slice(1).map((_, i) => rows.filter((r) => mark(r.cells[i]) === 1).length);
  return { corner: th[0], columns: th.slice(1), rows, highlight: score.indexOf(Math.max(...score)) };
}

export type Tile = { lines: string[]; icon?: boolean };
export type TileGroup = { kind: "stat" | "timeline" | "card" | "bars"; tiles: Tile[]; /** An H3 and a paragraph over the group (SF and DC heritage milestones). */ title?: string; introHtml?: string };
export type TileCards = { head: Head; proseHtml: string[]; groups: TileGroup[]; chips: { label: string; items: string[] }[]; /** H3 cards with a sentence and a link ("Pricing published…" · View Pricing →). */ linkCards: { h3: string; bodyHtml: string; link?: { href: string; text: string } }[]; extraHtml: string[] };

/**
 * Groups of small tiles, each two to four short text lines and sometimes an icon (about-us: the timeline "2014 ·
 * Founded in New York · …", the numbers "10+ · Years in Business · …", the team "Sara R. · Lead 2D Animator · …"),
 * with optional prose above them and a labelled chip row ("Our production stack"). They rendered as a column of
 * leftover lines (prose-dump, owner 2026-12-01). A group whose tiles lead with a figure is a stat row, with a year
 * a timeline, otherwise cards. Null unless every word is accounted for.
 */
export function parseTileCards(html: string): TileCards | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const h = head($);
  if (!h || $("h2").length !== 1 || $("table, ul, ol, iframe").length) return null;
  // H3 cards: a box holding one H3, one paragraph and at most one link (real-estate page).
  const linkCards: TileCards["linkCards"] = [];
  const cardBoxes: string[] = [];
  const subHeads = new Map<string, { title: string; introHtml: string }>();
  let badH3 = false;
  $("h3").each((_, e) => {
    const box = $(e).parent();
    const k = box.children();
    const p = box.children("p");
    const a = box.children("a");
    // An H3 and a paragraph over a group of tiles: the group's own title (SF / DC heritage, rollout batch B).
    if (box.find("h3").length === 1 && k.length === 3 && k.eq(0).is("h3") && k.eq(1).is("p") && k.eq(2).is("div") && k.eq(2).children().length >= 3) {
      subHeads.set($.html(k.eq(2)) ?? "", { title: norm($(e).text()), introHtml: inner($, k.eq(1)) });
      return;
    }
    if (box.find("h3").length !== 1 || p.length !== 1 || a.length > 1 || k.length !== 2 + a.length) return void (badH3 = true);
    linkCards.push({ h3: norm($(e).text()), bodyHtml: inner($, p), ...(a.length ? { link: { href: a.attr("href") ?? "#", text: norm(a.text()) } } : {}) });
    cardBoxes.push($.html(box) ?? "");
  });
  if (badH3) return null;
  const leafy = (x: cheerio.Cheerio<AnyNode>) => x.is("div, p") && !!norm(x.text()) && !x.children().filter((_, c) => !$(c).is("span, b, strong, em, a, br")).length;
  const svgOnly = (x: cheerio.Cheerio<AnyNode>) => x.is("div") && !norm(x.text()) && x.find("svg").length > 0;
  const tileOf = (el: cheerio.Cheerio<AnyNode>): Tile | null => {
    // Empty decoration (a progress bar's track) carries no copy.
    let k = el.children().filter((_, c) => !!norm($(c).text()) || $(c).find("svg").length > 0);
    let icon = false;
    // A "Not … → Measure …" row (corporate page): label/value span pairs around an arrow icon, as one line.
    const pairRow = (x: cheerio.Cheerio<AnyNode>) => {
      const pairs = x.children("div");
      return x.is("div") && pairs.length >= 2 && x.children().length === pairs.length + x.children("svg").length && pairs.toArray().every((d) => $(d).children().length === 2 && $(d).children().toArray().every((c) => $(c).is("span") && !$(c).children().length && !!norm($(c).text())));
    };
    const pairHtml = (x: cheerio.Cheerio<AnyNode>) =>
      x.children("div").toArray().map((d) => `<span data-pair-label>${norm($(d).children().eq(0).text())}</span> ${norm($(d).children().eq(1).text())}`).join(" <span aria-hidden>→</span> ");
    if (k.length === 3 && leafy(k.eq(0)) && pairRow(k.eq(1)) && leafy(k.eq(2)))
      return { lines: [inner($, k.eq(0)), pairHtml(k.eq(1)), inner($, k.eq(2))] };
    if (k.length === 2 && svgOnly(k.eq(0)) && k.eq(1).is("div")) {
      icon = true;
      k = k.eq(1).children();
    }
    if (k.length < 2 || k.length > 4 || !k.toArray().every((c) => leafy($(c)))) return null;
    return { lines: k.map((_, c) => inner($, $(c))).get(), ...(icon ? { icon } : {}) };
  };
  const groups: TileGroup[] = [];
  const used: string[] = [];
  $("div").each((_, el) => {
    const kids = $(el).children();
    if (kids.length < 3 || used.some((u) => u.includes($.html(el) ?? "\u0000"))) return;
    const tiles = kids.toArray().map((c) => tileOf($(c)));
    if (tiles.some((t) => !t)) return;
    const first = (t: Tile) => norm(cheerio.load(t.lines[0], null, false).root().text());
    // "<span>Animation Production</span><span>45%</span>": a share of a whole, drawn as a bar.
    const bar = (t: Tile) => /^<span>[^<]+<\/span>\s*<span>\d{1,3}%<\/span>$/.test(t.lines[0]);
    const kind = tiles.every((t) => bar(t!)) ? "bars" : tiles.every((t) => /^(19|20)\d\d$/.test(first(t!))) ? "timeline" : tiles.every((t) => /^([$€£]?[\d.,]+\s*[+%kKmMxX]?|[\d]+[–-][\d]+|✓)$/.test(first(t!))) ? "stat" : "card";
    const sub = subHeads.get($.html(el) ?? "");
    groups.push({ kind, tiles: tiles as Tile[], ...(sub ?? {}) });
    used.push($.html(el) ?? "");

  });
  if (!groups.length) return null;
  // A label beside a row of short spans: "Our production stack" + tool names.
  const chips: TileCards["chips"] = [];
  $("div").each((_, el) => {
    const k = $(el).children();
    if (k.length !== 2 || !leafy(k.eq(0)) || k.eq(0).children().length || !k.eq(1).is("div")) return;
    const sp = k.eq(1).children();
    if (sp.length < 2 || !sp.toArray().every((c) => $(c).is("span") && !$(c).children().length && !!norm($(c).text()))) return;
    chips.push({ label: norm(k.eq(0).text()), items: sp.map((_, c) => norm($(c).text())).get() });
    used.push($.html(el) ?? "");
  });
  // Prose: paragraphs outside the head and the tiles.
  used.push(...cardBoxes);
  const subIntros = new Set([...subHeads.values()].map((x) => x.introHtml));
  const proseHtml = $("p")
    .filter((_, p) => !$(p).next().is("h2") && !h.introHtml.includes(inner($, $(p))) && !subIntros.has(inner($, $(p))) && !used.some((u) => u.includes($.html(p) ?? "\u0000")))
    .map((_, p) => inner($, $(p)))
    .get();
  const pieces = [
    h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text]),
    ...proseHtml, ...cardBoxes, ...groups.flatMap((g) => [g.title ?? "", g.introHtml ?? "", ...g.tiles.flatMap((t) => [...t.lines, t.lines.join("")])]), ...chips.flatMap((c) => [c.label, ...c.items, c.items.join("")]),
  ];
  const extra = leftovers(source, pieces);
  if (missing(source, [...pieces, ...extra]).length) return null;
  return { head: h, proseHtml, groups, chips, linkCards, extraHtml: extra };
}

export type TableStack = { head: Head; items: { h3: string; bodyHtml: string[]; tableHtml?: string; note?: { label: string; bodyHtml: string } }[]; extraHtml: string[] };

/**
 * One heading over several sub-sections, each an H3, a paragraph or two and its own table (or a labelled note in
 * place of one): "Animation Video Cost by Style". The generic parse keeps only the first table, so the section
 * rendered raw (owner, 2026-12-01). Null unless every word is accounted for.
 */
export function parseTableStack(html: string): TableStack | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const h = head($);
  if (!h || $("h2").length !== 1 || $("table").length < 2) return null;
  const items: TableStack["items"] = [];
  const used: string[] = [];
  let ok = true;
  $("h3").each((_, e) => {
    const box = $(e).parent();
    if (box.find("h3").length !== 1) return void (ok = false);
    const table = box.find("table");
    if (table.length > 1) return void (ok = false);
    let note: TableStack["items"][number]["note"];
    box.children("div").each((_, d) => {
      const k = $(d).children();
      if (k.length === 2 && k.eq(0).is("div") && !k.eq(0).children().length && k.eq(1).is("p")) note = { label: norm(k.eq(0).text()), bodyHtml: inner($, k.eq(1)) };
    });
    items.push({ h3: norm($(e).text()), bodyHtml: box.children("p").map((_, p) => inner($, $(p))).get(), ...(table.length ? { tableHtml: $.html(table) } : {}), ...(note ? { note } : {}) });
    used.push($.html(box) ?? "");
  });
  if (!ok || items.length < 2) return null;
  const pieces = [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text]), ...used];
  const extra = leftovers(source, pieces);
  if (missing(source, [...pieces, ...extra]).length) return null;
  return { head: h, items, extraHtml: extra };
}

export type LongUnit =
  | { t: "h3" | "h2"; text: string }
  | { t: "p"; html: string }
  | { t: "stats"; items: { value: string; label: string; source?: string }[] }
  | { t: "features"; items: { title: string; html: string }[] }
  | { t: "links"; items: { href: string; text: string }[] }
  | { t: "cta"; title: string; sub?: string; link: { href: string; text: string } };
export type LongForm = { head: Head; columns: LongUnit[][]; extraHtml: string[] };

/**
 * A long read laid out in columns (real-estate "What is a real estate explainer video…"): H3s and paragraphs, a row
 * of cited figures, format cards, a second H2 with guide links, and a CTA box, in any order. Walked in reading order
 * and typed piece by piece (owner, 2026-12-01). Null unless every word is accounted for.
 */
export function parseLongForm(html: string): LongForm | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const h = head($);
  if (!h || $("h3").length < 2 || $("table, iframe").length) return null;
  const leaf = (x: cheerio.Cheerio<AnyNode>) => !x.children().length && !!norm(x.text());
  const used: string[] = [];
  const walk = (box: cheerio.Cheerio<AnyNode>, out: LongUnit[]): boolean => {
    let ok = true;
    box.children().each((_, c) => {
      const el = $(c);
      if (!ok || h.introHtml.includes(inner($, el)) || el.is($("h2").first())) return;
      if (el.is("span") && norm(el.text()) === h.eyebrow) return;
      const kids = el.children();
      if (el.is("h3, h2")) out.push({ t: el.is("h3") ? "h3" : "h2", text: norm(el.text()) });
      else if (el.is("p")) out.push({ t: "p", html: inner($, el) });
      else if (el.is("ul") && el.find("li").length && el.find("li").toArray().every((li) => $(li).children("a").length === 1 && norm($(li).text()) === norm($(li).children("a").text())))
        out.push({ t: "links", items: el.find("a").map((_, a) => ({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) })).get() });
      else if (el.is("div") && kids.length >= 2 && kids.toArray().every((k) => { const sp = $(k).children(); return (sp.length === 2 || sp.length === 3) && sp.toArray().every((x) => $(x).is("span") && leaf($(x))); }))
        out.push({ t: "stats", items: kids.toArray().map((k) => { const sp = $(k).children(); return { value: norm(sp.eq(0).text()), label: norm(sp.eq(1).text()), ...(sp.length === 3 ? { source: norm(sp.eq(2).text()) } : {}) }; }) });
      else if (el.is("div") && kids.length >= 2 && kids.toArray().every((k) => { const kk = $(k).children(); const body = kk.last().children(); return kk.length === 2 && !norm(kk.eq(0).text()) && body.length === 2 && leaf(body.eq(0)) && body.eq(1).is("p"); }))
        out.push({ t: "features", items: kids.toArray().map((k) => { const body = $(k).children().last().children(); return { title: norm(body.eq(0).text()), html: inner($, body.eq(1)) }; }) });
      else if (el.is("div") && el.children("a").length === 1 && kids.length === 2 && kids.eq(0).is("div") && kids.eq(0).find("div").filter((_, d) => leaf($(d))).length >= 1 && !kids.eq(0).find("p, h3").length) {
        const t = kids.eq(0).find("div").filter((_, d) => leaf($(d))).map((_, d) => norm($(d).text())).get();
        const a = el.children("a");
        out.push({ t: "cta", title: t[0], ...(t[1] ? { sub: t[1] } : {}), link: { href: a.attr("href") ?? "#", text: norm(a.text()) } });
      } else if (el.is("div") && kids.length) ok = walk(el, out);
      else if (norm(el.text())) ok = false;
    });
    return ok;
  };
  // Columns: the first container holding H3s splits into its child columns.
  const root = $("h3").first().parent().parent();
  const cols = root.children().filter((_, c) => $(c).find("h3").length > 0 || !!norm($(c).text()));
  const columns: LongUnit[][] = [];
  for (const c of cols.toArray()) {
    const out: LongUnit[] = [];
    if (!walk($(c), out)) return null;
    columns.push(out);
  }
  // Anything outside that container besides the head.
  const outside: LongUnit[] = [];
  root.siblings().each((_, sib) => { if (!$(sib).is("h2, span") && !h.introHtml.includes(inner($, $(sib))) && norm($(sib).text())) outside.push({ t: "p", html: inner($, $(sib)) }); });
  if (outside.length) return null;
  used.push($.html(root) ?? "");
  const text = (u: LongUnit): string[] =>
    u.t === "p" ? [u.html] : u.t === "h3" || u.t === "h2" ? [u.text] : u.t === "stats" ? u.items.flatMap((i) => [i.value, i.label, i.source ?? "", i.value + i.label + (i.source ?? "")]) : u.t === "features" ? u.items.flatMap((i) => [i.title, i.html]) : u.t === "links" ? u.items.map((i) => i.text) : [(u as Extract<LongUnit, { t: "cta" }>).title, (u as Extract<LongUnit, { t: "cta" }>).sub ?? "", (u as Extract<LongUnit, { t: "cta" }>).link.text];
  const pieces = [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text]), ...columns.flat().flatMap(text)];
  const extra = leftovers(source, pieces);
  if (extra.length || missing(source, pieces).length) return null;
  return { head: h, columns, extraHtml: [] };
}

export type AsideItem = { n?: string; title: string; tag?: string; sub?: string; text: string };
export type ArticleAside = { head: Head; prose: { h3?: string; html: string }[]; panels: { title: string; items: AsideItem[] }[]; extraHtml: string[] };

/**
 * Long-form explainer with side panels (frame-by-frame page, "Every frame redrawn by hand"): a column of H3s and
 * paragraphs, and beside it one or more titled panels, each a short list ("On Ones: 24fps · Action cuts · …", or a
 * numbered pipeline "1 · Rough Key Animation · 原画 Genga (rough) · …"). It rendered as raw markup (owner, 2026-12-01).
 * Null unless every word is accounted for.
 */
export function parseArticleAside(html: string): ArticleAside | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const h = head($);
  if (!h || $("h2").length !== 1) return null;
  const col = $("h3").first().parent();
  if (!col.length || col.children("p").length < 2) return null;
  const prose: ArticleAside["prose"] = [];
  let pending: string | undefined;
  col.children("h3, p").each((_, e) => {
    if ($(e).is("h3")) pending = norm($(e).text());
    else {
      prose.push({ ...(pending ? { h3: pending } : {}), html: inner($, $(e)) });
      pending = undefined;
    }
  });
  if (pending) return null;
  const leaf = (x: cheerio.Cheerio<AnyNode>) => x.is("div, span") && !x.children().length && !!norm(x.text());
  const readItem = (it: cheerio.Cheerio<AnyNode>): AsideItem | null => {
    const k = it.children();
    // [div[span title, span tag], div text]
    if (k.length === 2 && k.eq(0).is("div") && k.eq(0).children().length === 2 && k.eq(0).children().toArray().every((c) => leaf($(c))) && leaf(k.eq(1)))
      return { title: norm(k.eq(0).children().eq(0).text()), tag: norm(k.eq(0).children().eq(1).text()), text: norm(k.eq(1).text()) };
    // [span n, div[div title, div sub?, div text]]
    if (k.length === 2 && leaf(k.eq(0)) && /^\d{1,2}$/.test(norm(k.eq(0).text())) && k.eq(1).is("div")) {
      const d = k.eq(1).children();
      if ((d.length === 2 || d.length === 3) && d.toArray().every((c) => leaf($(c))))
        return { n: norm(k.eq(0).text()), title: norm(d.eq(0).text()), ...(d.length === 3 ? { sub: norm(d.eq(1).text()) } : {}), text: norm(d.last().text()) };
    }
    return null;
  };
  const panels: ArticleAside["panels"] = [];
  const used: string[] = [];
  $("div").each((_, el) => {
    const k = $(el).children();
    if (k.length !== 2 || !leaf(k.eq(0)) || norm(k.eq(0).text()).length > 60 || !k.eq(1).is("div")) return;
    const items = k.eq(1).children().toArray().map((c) => readItem($(c)));
    if (items.length < 2 || items.some((x) => !x)) return;
    panels.push({ title: norm(k.eq(0).text()), items: items as AsideItem[] });
    used.push($.html(el) ?? "");
  });
  if (!panels.length) return null;
  const pieces = [
    h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text]),
    ...prose.flatMap((p) => [p.h3 ?? "", p.html]), ...used,
  ];
  const extra = leftovers(source, pieces);
  if (missing(source, [...pieces, ...extra]).length) return null;
  return { head: h, prose, panels, extraHtml: extra };
}

export type PackageCard = { icon?: string; title: string; bodyHtml: string; items: string[]; cta?: { href: string; text: string } };
export type PackageCards = { head: Head; cards: PackageCard[]; extraHtml: string[] };

/**
 * Live service packages: an icon, a name, a sentence, a list of what is included (its last line is usually the
 * delivery time) and a quote button, repeated two to four times ("Three ways our anime animation studio brings your
 * IP to life"). They read as a price table without prices, which is what an anime page needs: anime is quoted per
 * project (owner rule R7), so the card carries the inclusions and the delivery time instead of a figure.
 */
export function parsePackageCards(html: string): PackageCards | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const h = head($);
  if (!h) return null;
  const cards: PackageCard[] = [];
  const used: string[] = [];
  $("div").each((_, el) => {
    const kids = $(el).children();
    if (kids.length < 4 || kids.length > 5) return;
    const icon = kids.eq(0);
    const title = kids.eq(1);
    const body = kids.eq(2);
    const list = kids.eq(3);
    if (!icon.is("div") || icon.children().length || !title.is("div") || title.children().length || !body.is("p")) return;
    const items = list.is("div") ? list.children("div").filter((_, d) => !$(d).children().length).map((_, d) => norm($(d).text())).get().filter(Boolean) : [];
    if (items.length < 3) return;
    const a = kids.eq(4);
    cards.push({
      icon: norm(icon.text()) || undefined,
      title: norm(title.text()),
      bodyHtml: inner($, body),
      items,
      ...(a.length && a.is("a") ? { cta: { href: a.attr("href") ?? "#", text: norm(a.text()) } } : {}),
    });
    used.push($.html(el) ?? "");
  });
  if (cards.length < 2) return null;
  const pieces = [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text]), ...used];
  const extra = leftovers(source, pieces);
  if (missing(source, [...pieces, ...extra]).length) return null;
  return { head: h, cards, extraHtml: extra };
}

/** A marquee row repeats its items so the loop looks endless: keep the first pass only. */
const unloop = (items: string[]) => {
  const n = items.length;
  return n % 2 === 0 && n >= 4 && items.slice(0, n / 2).every((x, i) => x === items[n / 2 + i]) ? items.slice(0, n / 2) : items;
};

/**
 * "Areas We Serve" on the city pages: the heading and its intro, then one or more label paragraphs ("Austin
 * neighbourhoods"), each over a scrolling row of place names that the live site repeats for the loop, and a closing
 * paragraph of links. It rendered as leftover prose (prose-dump, rollout batch B). Returned in the tile-cards shape
 * (chip rows, prose, no tile groups). Null unless every word is accounted for.
 */
export function parseAreaChips(html: string): TileCards | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const h = head($);
  if (!h || $("h2").length !== 1 || $("h3, table, ul, ol, iframe, img").length) return null;
  const chips: TileCards["chips"] = [];
  const used: string[] = [];
  $("p").each((_, p) => {
    const row = $(p).next();
    if (!row.is("div") || $(p).children().length) return;
    const inner1 = row.children().length === 1 && row.children().first().is("div") ? row.children().first() : row;
    const sp = inner1.children();
    if (sp.length < 2 || !sp.toArray().every((c) => $(c).is("span") && !$(c).children().length && !!norm($(c).text()))) return;
    chips.push({ label: norm($(p).text()), items: unloop(sp.map((_, c) => norm($(c).text())).get()) });
    used.push($.html(p) ?? "", $.html(row) ?? "");
  });
  if (!chips.length) return null;
  const proseHtml = $("p")
    .filter((_, p) => !$(p).next().is("h2") && !h.introHtml.includes(inner($, $(p))) && !used.some((u) => u.includes($.html(p) ?? "\u0000")))
    .map((_, p) => inner($, $(p)))
    .get();
  const pieces = [
    h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text]),
    ...proseHtml, ...used,
  ];
  const extra = leftovers(source, pieces);
  if (missing(source, [...pieces, ...extra]).length) return null;
  return { head: h, proseHtml, groups: [], chips, linkCards: [], extraHtml: extra };
}

export type BuyerGuide = {
  head: Head;
  /** What sits between the intro and the questions, in live order: H3 cards, a bullet list, paragraphs (LA page). */
  pre: ({ kind: "p"; html: string } | { kind: "list"; items: string[] } | { kind: "cards"; cards: { h3: string; bodyHtml: string }[] })[];
  /** Each question: its tab label ("01" · "Price before a call"), the H3, the paragraphs and the labelled notes. */
  items: { n: string; tab: string; h3: string; bodyHtml: string[]; notes: { label: string; bodyHtml: string }[] }[];
  extraHtml: string[];
};

/**
 * The buyer's guide on the city pages: a row of numbered tab buttons ("01 Price before a call") over one panel per
 * question (H3, a paragraph, then "Red flag" and "Where we stand" notes). The tabs are a JS widget, so the section
 * rendered as raw markup (raw-fallback, rollout batch B). Every panel is shown, each under its own tab label.
 * Null unless every word is accounted for and the tabs and panels pair up one to one.
 */
export function parseBuyerGuide(html: string): BuyerGuide | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const h = head($);
  if (!h || $("h2").length !== 1 || $("table, iframe, img").length) return null;
  const tabRow = $("div").filter((_, d) => {
    const k = $(d).children();
    return k.length >= 3 && k.toArray().every((c) => $(c).is("button") && $(c).children("i").length === 1);
  }).first();
  if (!tabRow.length) return null;
  const tabs = tabRow.children().toArray().map((b) => ({ n: norm($(b).children("i").text()), tab: norm($(b).clone().children("i").remove().end().text()) }));
  const panelBox = tabRow.next();
  const panels = panelBox.children("div").filter((_, d) => $(d).children("h3").length === 1);
  if (panels.length !== tabs.length) return null;
  const items: BuyerGuide["items"] = [];
  let bad = false;
  panels.each((i, d) => {
    const body: string[] = [];
    const notes: BuyerGuide["items"][number]["notes"] = [];
    $(d).children().each((_, c) => {
      const n = $(c);
      if (n.is("h3")) return;
      if (n.is("p")) return void body.push(inner($, n));
      // The notes: boxes of a short label paragraph over a paragraph.
      const boxes = n.children("div");
      if (n.is("div") && boxes.length && boxes.length === n.children().length && boxes.toArray().every((b) => $(b).children("p").length === 2 && $(b).children().length === 2)) {
        boxes.each((_, b) => void notes.push({ label: norm($(b).children("p").eq(0).text()), bodyHtml: inner($, $(b).children("p").eq(1)) }));
        return;
      }
      bad = true;
    });
    items.push({ ...tabs[i], h3: norm($(d).children("h3").text()), bodyHtml: body, notes });
  });
  if (bad) return null;
  // Content before the tabs, below the head, in order: H3 cards, lists, paragraphs (LA page). The head's intro is
  // only the paragraphs before the first of these; later paragraphs keep their place among them.
  const pre: BuyerGuide["pre"] = [];
  let lead = true;
  const intro: string[] = [];
  const h2 = $("h2").first();
  h2.nextAll().toArray().forEach((e) => {
    const n = $(e);
    if (n.is(tabRow) || n.is(panelBox) || tabRow.prevAll().filter((_, x) => x === e).length === 0) return;
    if (n.is("p")) return void (lead ? intro.push(inner($, n)) : pre.push({ kind: "p", html: inner($, n) }));
    lead = false;
    if (n.is("ul, ol")) pre.push({ kind: "list", items: n.children("li").map((_, li) => inner($, $(li))).get() });
    else if (n.is("div") && n.children().length && n.children().toArray().every((c) => $(c).is("div") && $(c).children("h3").length === 1 && $(c).children("p").length === 1 && $(c).children().length === 2))
      pre.push({ kind: "cards", cards: n.children().map((_, c) => ({ h3: norm($(c).children("h3").text()), bodyHtml: inner($, $(c).children("p")) })).get() });
  });
  const hd: Head = { ...h, introHtml: intro.length ? intro : h.introHtml.filter((x) => !pre.some((q) => q.kind === "p" && q.html === x)) };
  const pieces = [
    hd.eyebrow ?? "", hd.h2Html, ...hd.introHtml, ...hd.links.map((l) => l.text), ...hd.callouts.flatMap((c) => [c.label, c.text]),
    ...pre.flatMap((q) => (q.kind === "p" ? [q.html] : q.kind === "list" ? q.items : q.cards.flatMap((c) => [c.h3, c.bodyHtml]))),
    ...items.flatMap((x) => [x.n, x.tab, `${x.n}${x.tab}`, x.h3, ...x.bodyHtml, ...x.notes.flatMap((o) => [o.label, o.bodyHtml])]),
  ];
  const extra = leftovers(source, pieces);
  if (missing(source, [...pieces, ...extra]).length) return null;
  return { head: hd, pre, items, extraHtml: extra };
}

export type PlanPiece =
  | { kind: "badge" | "price" | "label" | "text"; html: string }
  | { kind: "h3"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "note"; html: string; button: string };
export type LivePlans = {
  head: Head;
  stats: { value: string; label: string }[];
  /** The live call-to-action buttons (they opened the old quote modal), with their sub line where there is one. */
  ctas: { title: string; sub?: string }[];
  custom?: { html: string; button: string };
  plansLabel?: string;
  tabs: string[];
  plans: PlanPiece[][];
  after: { buttons: string[]; links: { href: string; text: string }[] };
  extraHtml: string[];
};

/**
 * /explainer-video-pricing/ "How much does an animated explainer video cost?": heading and intro, three figures, the
 * strategy-call and custom-quote buttons, then the live plan switcher (tab buttons over two plan cards: badge, H3,
 * price, sentence, labelled inclusion lists, upsell note). The switcher is a JS widget, so the section rendered raw
 * (rollout batch B). Both plans are shown side by side, each piece in live order. Null unless every word is
 * accounted for.
 */
export function parseLivePlans(html: string): LivePlans | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const h = head($);
  if (!h || $("h2").length !== 1 || $("h3").length < 2 || $("table, iframe, img, ul, ol").length) return null;
  const cards = $("h3").map((_, e) => $(e).parent().get(0)).get();
  if (new Set(cards.map((c) => $(c).parent().get(0))).size !== 1) return null;
  const switcher = $(cards[0]).parent();
  const leaf = (x: cheerio.Cheerio<AnyNode>) => !x.children().filter((_, c) => !$(c).is("span, strong, b, em, br")).length;
  const plans: PlanPiece[][] = [];
  let bad = false;
  for (const c of cards) {
    const out: PlanPiece[] = [];
    $(c).children().each((_, k) => {
      const n = $(k);
      const t = norm(n.text());
      if (!t) return;
      if (n.is("h3")) return void out.push({ kind: "h3", text: t });
      if (n.is("p") && leaf(n)) return void out.push({ kind: "text", html: inner($, n) });
      if (n.is("div") && n.children("button").length === 1 && leaf(n.clone().children("button").remove().end())) {
        const b = norm(n.children("button").text());
        return void out.push({ kind: "note", html: norm($.html(n.clone().children("button").remove().end().contents()) ?? ""), button: b });
      }
      // A row of plain spans with no text of its own is a list ("Everything in Launch": Scriptwriting, Design…).
      const sp = n.children();
      if (n.is("div") && sp.length >= 2 && sp.toArray().every((y) => $(y).is("span") && !$(y).children().length && !!norm($(y).text())) && !n.contents().toArray().some((y) => y.type === "text" && norm($(y).text())))
        return void out.push({ kind: "list", items: sp.map((_, y) => norm($(y).text())).get() });
      if (n.is("div") && leaf(n)) {
        const kind = /^\$[\d,]+/.test(t) ? "price" : out.some((o) => o.kind === "h3") ? "label" : "badge";
        // A leading empty span is a dot or a count marker's box; a "+7" count stays as text.
        return void out.push({ kind, html: norm($.html(n.contents()) ?? "").replace(/^<span><\/span>/, "") });
      }
      if (n.is("div")) {
        // Inclusions: leaf divs or spans, directly or one level down in columns.
        const items: string[] = [];
        const take = (x: cheerio.Cheerio<AnyNode>) =>
          x.children().each((_, y) => {
            const m = $(y);
            if (leaf(m) && norm(m.text())) items.push(norm($.html(m.contents()) ?? ""));
            else if (m.is("div")) take(m);
            else bad = true;
          });
        take(n);
        if (!items.length) bad = true;
        return void out.push({ kind: "list", items });
      }
      bad = true;
    });
    plans.push(out);
  }
  if (bad) return null;
  const tabs: string[] = [];
  let plansLabel: string | undefined;
  switcher.children().each((_, k) => {
    const n = $(k);
    if (cards.includes(k)) return;
    if (n.children("button").length && n.children().length === n.children("button").length) n.children("button").each((_, b) => void tabs.push(norm($(b).text())));
    else if (n.is("div") && leaf(n) && !plansLabel) plansLabel = norm(n.text());
  });
  // Only the plan switcher itself: one tab per card, and every card states a published price (never an R7 page).
  if (tabs.length !== plans.length || !plans.every((pl) => pl.some((x) => x.kind === "price"))) return null;
  const after = { buttons: [] as string[], links: [] as { href: string; text: string }[] };
  // The buttons under the switcher: outside the cards, the tab row and the heading's column.
  const leftCol = $("h2").first().parent();
  $("button, a").each((_, k) => {
    const n = $(k);
    if (leftCol.find(k).length || cards.some((c) => $(c).find(k).length) || n.parent().children("button").length > 1 && !n.is("a")) return;
    if (n.is("button")) after.buttons.push(norm(n.text()));
    else after.links.push({ href: n.attr("href") ?? "#", text: norm(n.text()) });
  });
  // Left side: figures, buttons.
  const stats: LivePlans["stats"] = [];
  const ctas: LivePlans["ctas"] = [];
  let custom: LivePlans["custom"];
  $("h2").first().nextAll("div").each((_, k) => {
    const n = $(k);
    const kids = n.children();
    if (kids.length >= 2 && kids.toArray().every((c) => $(c).children().length === 2 && $(c).children("div").length === 2)) {
      kids.each((_, c) => void stats.push({ value: norm($(c).children().eq(0).text()), label: norm(($.html($(c).children().eq(1).contents()) ?? "").replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "")) }));
      return;
    }
    n.find("button").each((_, b) => {
      const sp = $(b).children("span").first().children("span");
      if (sp.length === 2) ctas.push({ title: norm(sp.eq(0).text()), sub: norm(sp.eq(1).text()) });
      else if ($(b).parent().children("p").length === 1) custom = { html: inner($, $(b).parent().children("p")), button: norm($(b).text()) };
      else ctas.push({ title: norm($(b).text()) });
    });
  });
  const pieces = [
    h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text]),
    ...stats.flatMap((s) => [s.value, s.label]), ...ctas.flatMap((c) => [c.title, c.sub ?? ""]), custom?.html ?? "", custom?.button ?? "",
    plansLabel ?? "", ...tabs, ...after.buttons, ...after.links.map((l) => l.text),
    ...plans.flat().flatMap((p) => (p.kind === "h3" ? [p.text] : p.kind === "list" ? p.items : p.kind === "note" ? [p.html, p.button] : [p.html])),
  ];
  const extra = leftovers(source, pieces);
  if (missing(source, [...pieces, ...extra]).length) return null;
  return { head: h, stats, ctas, custom, plansLabel, tabs, plans, after, extraHtml: extra };
}

export type Chapter = {
  n: string;
  h3: string;
  /** In live order: paragraphs and groups of label/text rows. */
  parts: ({ kind: "p"; html: string } | { kind: "rows"; items: { label: string; textHtml: string }[] } | { kind: "button"; text: string })[];
  extraHtml: string[];
};

/**
 * A numbered chapter of a long guide (/explainer-video-pricing/ "Explainer Cost Guide" 01 to 06): a leaf number div
 * beside a block holding one H3, paragraphs and groups of [label, text] rows, with no H2 of its own. The generic parse
 * put the H3 in a small card and the rows as loose lines (owner's design tracker, row 3). Null unless every word is
 * accounted for.
 */
export function parseChapter(html: string): Chapter | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  if ($("h2, table, iframe, img").length || $("h3").length !== 1) return null;
  const h3 = $("h3").first();
  const body = h3.parent();
  const numEl = body.prev();
  if (!numEl.is("div") || numEl.children().length || !/^\d{1,2}$/.test(norm(numEl.text()))) return null;
  const parts: Chapter["parts"] = [];
  let bad = false;
  body.children().each((_, c) => {
    const n = $(c);
    if (n.is("h3")) return;
    if (n.is("p")) return void parts.push({ kind: "p", html: inner($, n) });
    // The old quote-modal button at the end of a chapter: this site's quote button, same label.
    if (n.is("button") && norm(n.text()).length <= 60) return void parts.push({ kind: "button", text: norm(n.text()) });
    const rows = n.children();
    if (n.is("div") && rows.length >= 2 && rows.toArray().every((r) => { const k = $(r).children(); return $(r).is("div") && k.length === 2 && k.eq(0).is("div") && !k.eq(0).children().length && k.eq(1).is("div") && !k.eq(1).children().filter((_, x) => !$(x).is("a, b, strong, em, span, br")).length; }))
      return void parts.push({ kind: "rows", items: rows.toArray().map((r) => ({ label: norm($(r).children().eq(0).text()), textHtml: inner($, $(r).children().eq(1)) })) });
    bad = true;
  });
  if (bad || !parts.some((p) => p.kind === "rows")) return null;
  const pieces = [norm(numEl.text()), norm(h3.text()), ...parts.flatMap((p) => (p.kind === "p" ? [p.html] : p.kind === "button" ? [p.text] : p.items.flatMap((i) => [i.label, i.textHtml])))];
  const extra = leftovers(source, pieces);
  if (missing(source, [...pieces, ...extra]).length) return null;
  return { n: norm(numEl.text()), h3: norm(h3.text()), parts, extraHtml: extra };
}

export type BeforeAfter = { head: Head; before: { title: string; subhead: string; items: string[] }; after: { title: string; subhead: string; items: string[] }; extraHtml: string[] };

/**
 * A before/after comparison (pricing page "Turn Viewers into Customers with Explainer Videos"): two columns, each an
 * icon + label line, a sub line and a list of icon + text items. The same shape as the locked "What changes when you
 * work with us" block, so it renders in that design (design tracker row 3). Null unless every word is accounted for.
 */
export function parseBeforeAfter(html: string): BeforeAfter | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const h = head($);
  if (!h || $("h2").length !== 1 || $("h3, table, iframe, img").length) return null;
  const cols = $("ul").map((_, u) => $(u).parent().get(0)).get();
  if (cols.length !== 2 || $(cols[0]).parent().get(0) !== $(cols[1]).parent().get(0)) return null;
  const read = (c: AnyNode) => {
    const k = $(c).children();
    if (k.length !== 3 || !k.eq(0).is("div") || !k.eq(1).is("div") || k.eq(1).children().length || !k.eq(2).is("ul")) return null;
    const items = k.eq(2).children("li").map((_, li) => norm($(li).text())).get();
    return { title: norm(k.eq(0).text()), subhead: norm(k.eq(1).text()), items };
  };
  const before = read(cols[0]);
  const after = read(cols[1]);
  if (!before || !after) return null;
  const pieces = [h.eyebrow ?? "", h.h2Html, ...h.introHtml, before.title, before.subhead, ...before.items, after.title, after.subhead, ...after.items];
  const extra = leftovers(source, pieces);
  if (missing(source, [...pieces, ...extra]).length) return null;
  return { head: h, before, after, extraHtml: extra };
}

export type Founder = {
  image: { src: string; alt: string; title?: string };
  badge?: string;
  facts: { label: string; value: string }[];
  link?: { href: string; text: string };
  eyebrow?: string;
  h2Html: string;
  role?: string;
  proseHtml: string[];
  stats: { value: string; label: string }[];
  chips: { label: string; items: string[] };
  quote?: { textHtml: string; initials: string; name: string; role: string };
  extraHtml: string[];
};

/**
 * The about-us founder block: photo with a badge, label/value fact rows and a LinkedIn link on one side; eyebrow,
 * name (H2), role line, story paragraphs, four figure tiles, a labelled chip row ("Production Tools") and a client
 * quote card on the other. The generic parse ran the chips together and showed the figures twice (design tracker
 * row 4). Null unless every word is accounted for.
 */
export function parseFounder(html: string): Founder | null {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  if ($("h2").length !== 1 || $("img").length !== 1 || $("h3, table, ul, ol, iframe").length) return null;
  const img = $("img").first();
  const badgeEl = img.next("div");
  const badge = badgeEl.length && !badgeEl.children().length ? norm(badgeEl.text()) : undefined;
  const facts = $("div").filter((_, d) => { const k = $(d).children(); return k.length === 2 && k.toArray().every((c) => $(c).is("span") && !$(c).children().length); }).map((_, d) => ({ label: norm($(d).children().eq(0).text()), value: norm($(d).children().eq(1).text()) })).get();
  if (facts.length < 3) return null;
  const a = $("a").filter((_, x) => !$(x).closest("p").length).first();
  const link = a.length ? { href: a.attr("href") ?? "#", text: norm(a.text()) } : undefined;
  const h2 = $("h2").first();
  const ebEl = h2.prev("p");
  const roleEl = h2.next("p");
  const proseHtml = roleEl.nextAll("div").first().children("p").map((_, p) => inner($, $(p))).get();
  const stats = $("div").filter((_, d) => { const k = $(d).children(); return k.length === 2 && k.eq(0).is("div") && k.eq(1).is("div") && !k.eq(1).children().length && /^[\d,.]+/.test(norm(k.eq(0).text())) && k.eq(0).children().filter((_, c) => !$(c).is("span")).length === 0; }).map((_, d) => ({ value: norm($(d).children().eq(0).text()), label: norm($(d).children().eq(1).text()) })).get();
  const chipLabel = $("p").filter((_, p) => $(p).next("div").children().length >= 2 && $(p).next("div").children().toArray().every((c) => $(c).is("span") && !$(c).children().length)).first();
  if (!chipLabel.length) return null;
  const chips = { label: norm(chipLabel.text()), items: chipLabel.next("div").children().map((_, c) => norm($(c).text())).get() };
  const qBox = chipLabel.next("div").next("div");
  let quote: Founder["quote"];
  if (qBox.length && qBox.children("p").length === 1) {
    const who = qBox.children("div").first();
    const ini = who.children("div").first();
    const nr = who.children("div").eq(1).children("div");
    quote = { textHtml: inner($, qBox.children("p")), initials: norm(ini.text()), name: norm(nr.eq(0).text()), role: norm(nr.eq(1).text()) };
  }
  const out: Founder = { image: { src: img.attr("src") ?? "", alt: img.attr("alt") ?? "", title: img.attr("title") }, badge, facts, link, eyebrow: ebEl.length ? norm(ebEl.text()) : undefined, h2Html: inner($, h2), role: roleEl.length ? inner($, roleEl) : undefined, proseHtml, stats, chips, quote, extraHtml: [] };
  const pieces = [out.badge ?? "", ...facts.flatMap((f) => [f.label, f.value]), link?.text ?? "", out.eyebrow ?? "", out.h2Html, out.role ?? "", ...proseHtml, ...stats.flatMap((s) => [s.value, s.label]), chips.label, ...chips.items, ...(quote ? [quote.textHtml, quote.initials, quote.name, quote.role] : [])];
  out.extraHtml = leftovers(source, pieces);
  if (missing(source, [...pieces, ...out.extraHtml]).length) return null;
  return out;
}
