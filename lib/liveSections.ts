import "server-only";
import * as cheerio from "cheerio";
import type { AnyNode } from "domhandler";
import { liveHtml, stripHeldClaims } from "@/lib/render";

/**
 * Live-content variant of the service template (rollout 2026-11-18).
 * Live sections are parsed into template-shaped pieces WITHOUT rewording. Every parser is checked by `covers()`:
 * if the pieces do not contain every word of the live section, the caller falls back to rendering the section raw.
 */

const norm = (s: string) => s.replace(/\s+/g, " ").trim();
/** Words of an HTML fragment; tags count as word breaks so adjacent blocks never merge. */
export const words = (html: string) =>
  cheerio.load(html.replace(/<[^>]+>/g, " "), null, false).root().text().toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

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
export type Card = { label?: string; num?: string; h3: string; bodyHtml: string[]; tags: string[]; notes: { label: string; text: string }[]; links: { href: string; text: string }[] };
export type Stat = { value: string; label: string; sourceHtml?: string };
export type Steps = { title?: string; items: { n: string; title: string; text: string }[] };
export type Timeline = { title?: string; items: { when: string; text: string }[] };
export type Feature = { title: string; textHtml: string };
export type Block = { head: Head | null; cards: Card[]; /** Label line right before the card grid ("What we bring to every project"). */ cardsTitle?: string; features: Feature[]; featuresTitle?: string; tableHtml?: string; stats: Stat[]; statsTitle?: string; links: { href: string; text: string }[]; ticks: string[]; badges: string[]; steps: Steps | null; timeline: Timeline | null; extraHtml: string[]; source: string };

const textKey = (h: string) => cheerio.load(h.replace(/<[^>]+>/g, " "), null, false).root().text().toLowerCase().replace(/[\s|]+/g, "");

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
    if (n.is("p")) introHtml.push(inner($, n));
    else if (inlineOnly($, n)) introHtml.push(inner($, n));
    else if (n.is("a")) links.push({ href: n.attr("href") ?? "#", text: norm(n.text()) });
    else if (n.is("div") && n.children("a").length && n.children().length === n.children("a").length)
      n.children("a").each((_, a) => void links.push({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) }));
  });
  $("div").each((_, e) => {
    const d = $(e);
    const k = d.children();
    if (d.closest("table").length || d.parent().find("h3").length || k.length !== 2) return;
    if (k.filter((_, c) => $(c).is("div") && !$(c).children().length).length !== 2) return;
    const label = norm(k.eq(0).text());
    const text = norm(k.eq(1).text());
    if (label.split(" ").length > 4 || text.split(" ").length < 12 || callouts.some((c) => c.text === text)) return;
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

function cards($: cheerio.CheerioAPI): Card[] {
  return $("h3")
    .map((_, e) => {
      const h3 = $(e);
      const label = leafDivText($, h3.prev()) || undefined;
      const bodyHtml = h3.nextAll("p").map((_, p) => inner($, $(p))).get();
      const spanTags = h3.parent().find("span").filter((_, s) => $(s).children().length === 0 && !$(s).closest("h3, p").length).map((_, s) => norm($(s).text())).get();
      // A short capability list inside the card (3D page: <ul><li>Character and creature animation</li>…) shows as its chips.
      const listTags = h3.nextAll("ul").find("li").filter((_, li) => $(li).children().length === 0 && norm($(li).text()).split(" ").length <= 7).map((_, li) => norm($(li).text())).get();
      const tags = spanTags.length ? spanTags : listTags;
      // Card number in a leaf div before the H3's wrapper ("01"), and label/text note pairs after it ("What it replaces").
      const wrap = h3.parent();
      const numEl = wrap.prev();
      const num = numEl.is("div") && !numEl.children().length && /^\d{1,2}$/.test(norm(numEl.text())) ? norm(numEl.text()) : undefined;
      const notes = wrap
        .nextAll("div")
        .add(h3.nextAll("div"))
        .filter((_, d) => $(d).children().length === 2 && $(d).children().filter((_, c) => $(c).is("div") && !$(c).children().length).length === 2)
        .map((_, d) => ({ label: norm($(d).children().eq(0).text()), text: norm($(d).children().eq(1).text()) }))
        .get();
      // Card call-to-action links (not inside the body text).
      const links = wrap
        .find("a")
        .add(wrap.nextAll("a"))
        .filter((_, a) => !$(a).closest("p, h3").length)
        .map((_, a) => ({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) }))
        .get();
      return { label, num, h3: norm(h3.text()), bodyHtml, tags, notes, links };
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
    if (kids.length === 3 && !/^source\b/i.test(norm(kids.eq(2).text()))) return null;
    if (kids.eq(0).children().filter((_, c) => !$(c).is("span")).length) return null;
    return { value: norm(kids.eq(0).text()), label: norm(kids.eq(1).text()), sourceHtml: kids.length === 3 ? inner($, kids.eq(2)) : undefined };
  };
  const numeric = (v: string) => /^[\d.,]+\s*\S*/.test(v);
  $("div").each((_, e) => {
    const d = $(e);
    const x = pair(d);
    if (!x) return;
    // A non-numeric pair counts only inside a group with 2+ numeric siblings (e.g. "Published · Pricing. No Surprises.").
    const sibs = d.parent().children().toArray().map((c) => pair($(c))).filter(Boolean) as { value: string }[];
    if (!numeric(x.value) && sibs.filter((y) => numeric(y.value)).length < 2) return;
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
      return k.length === 1 && k.first().is("div") && k.first().children().filter((_, c) => !$(c).is("svg")).length === 0 && !norm(k.first().text()) && !!norm($(e).text());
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
  const b: Block = { head: h, cards: cards($), cardsTitle: cardsTitle($), features: f.items, featuresTitle: f.title, tableHtml: table.length ? $.html(table) : undefined, stats: s.items, statsTitle: s.title, links, ticks: ticks($), badges: badges($), steps: steps($), timeline: timeline($), extraHtml: [], source };
  b.extraHtml = leftovers(source, blockPieces(b));
  return b;
}

/** Hero: eyebrow span, lead paragraph, CTA links, proof bullets (<strong> lead-ins) and the stat panel. */
export function parseHero(html: string) {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const eyebrow = norm($("span").filter((_, e) => !!norm($(e).text())).first().text());
  const lead = $("p").first();
  const ctas = lead.next("div").children("a").map((_, a) => ({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) })).get();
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
  const out = { eyebrow, leadHtml: lead.length ? inner($, lead) : "", ctas, bullets, items: firstTick.length ? items : [], itemsTitle: titles[0], itemsSub: titles[1], links, stats: s.items, statsTitle: s.title, extraHtml: [] as string[], source };
  out.extraHtml = leftovers(source, [out.eyebrow, out.leadHtml, ...out.ctas.map((c) => c.text), ...out.bullets, ...out.items, out.itemsTitle ?? "", out.itemsSub ?? "", ...out.links.map((l) => l.text), out.statsTitle ?? "", ...out.stats.flatMap((x) => [x.value, x.label])]);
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
  const h = head($);
  const st = ok(steps) || (steps.length > 0 && steps.every((x) => /^stage \d{1,2}$/i.test(x.n) || /^phase \d{1,2} of \d{1,2}$/i.test(x.week))) ? steps : [];
  const pieces = [...(h ? [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text])] : []), ...st.flatMap((x) => [x.week, x.n, x.title, x.bodyHtml, ...x.tags])];
  return { head: h, steps: st, extraHtml: leftovers(source, pieces), source };
}

/** FAQ: live accordion buttons (question span) followed by the answer div. */
export function parseFaq(html: string) {
  const raw = cheerio.load(html, null, false);
  const items = raw("button")
    .filter((_, b) => raw(b).children("span").length > 0)
    .map((_, b) => ({ q: norm(raw(b).children("span").first().text()), a: stripHeldClaims(norm(raw.html(raw(b).next("div").contents()) ?? "")) }))
    .get()
    .filter((x) => x.q && x.a);
  const $ = cheerio.load(liveHtml(html), null, false);
  const h = head($);
  // Question cards (corporate page): H3 questions ending in "?", each followed by its answer paragraph, in a section
  // whose eyebrow or H2 marks it as the FAQ. Only when there is no accordion.
  if (!items.length && /\b(faq|questions?)\b/i.test(`${h?.eyebrow ?? ""} ${raw("h2").first().text()}`)) {
    raw("h3").each((_, q) => {
      const t = norm(raw(q).text());
      const a = raw(q).next("p").length ? raw(q).next("p") : raw(q).parent().next("p");
      if (t.endsWith("?") && a.length) items.push({ q: t, a: stripHeldClaims(norm(raw.html(a.contents()) ?? "")) });
    });
  }
  return { head: h, items, source: html };
}


export type Review = { name: string; initials?: string; role?: string; meta: string[]; quoteHtml: string };

/** Testimonials: cards that hold a quoted paragraph (“…”), with name / role / date / project / source lines. */
export function parseTestimonials(html: string) {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const items: Review[] = $("p")
    .filter((_, p) => /^[“"]/.test(norm($(p).text())))
    .map((_, p) => {
      const card = $(p).parent();
      const lines: string[] = [];
      let name = "";
      let role: string | undefined;
      let initials: string | undefined;
      card.children().each((_, c) => {
        const el = $(c);
        if (el.is("p, button")) return;
        const leafs = el.find("div").filter((_, d) => !$(d).children().length && !!norm($(d).text()));
        if (!name && leafs.length >= 1 && el.find("div").length > 1) {
          const ls = leafs.map((_, x) => norm($(x).text())).get();
          if (/^[A-Z]{1,3}$/.test(ls[0]) && ls.length > 1) initials = ls.shift();
          name = ls[0];
          role = ls[1];
          if (ls.length > 2) lines.push(...ls.slice(2));
          return;
        }
        const t = norm(el.text());
        if (t && /[\p{L}\p{N}]/u.test(t)) lines.push(t); // skip decorative glyph-only lines
      });
      return { name, initials, role, meta: lines, quoteHtml: inner($, $(p)) };
    })
    .get();
  const h = head($);
  const st = stats($);
  const pieces = [...(h ? [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text])] : []), ...items.flatMap((r) => [r.initials ?? "", r.name, r.role ?? "", ...r.meta, r.quoteHtml]), ...st.items.flatMap((x) => [x.value, x.label])];
  return { head: h, items, stats: st.items, extraHtml: leftovers(source, pieces), source };
}


/** Every text piece a ContentSection renders for a block (used by the word-for-word coverage check). */
export function blockPieces(b: Block): string[] {
  const h = b.head;
  return [
    ...(h ? [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text), ...h.callouts.flatMap((c) => [c.label, c.text])] : []),
    ...b.cards.flatMap((c) => [c.label ?? "", c.num ?? "", c.h3, ...c.bodyHtml, ...c.tags, ...c.notes.flatMap((n) => [n.label, n.text]), ...c.links.map((l) => l.text)]),
    b.featuresTitle ?? "",
    b.cardsTitle ?? "",
    ...b.features.flatMap((x) => [x.title, x.textHtml]),
    b.tableHtml ?? "",
    b.statsTitle ?? "",
    ...b.stats.flatMap((s) => [s.value, s.label, s.sourceHtml ?? ""]),
    ...b.links.map((l) => l.text),
    ...b.ticks,
    ...b.badges,
    b.steps?.title ?? "",
    ...(b.steps?.items ?? []).flatMap((x) => [x.n, x.title, x.text]),
    b.timeline?.title ?? "",
    ...(b.timeline?.items ?? []).flatMap((x) => [x.when, x.text]),
    ...b.extraHtml,
  ];
}
