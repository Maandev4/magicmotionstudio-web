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
  el.length && el.is("div") && el.children().length === 0 ? norm(el.text()) : el.length && el.is("div") && el.children("span").length === el.children().length ? norm(el.text()) : "";

export type Head = { eyebrow?: string; h2Html: string; introHtml: string[]; links: { href: string; text: string }[] };
export type Card = { label?: string; h3: string; bodyHtml: string[]; tags: string[] };
export type Stat = { value: string; label: string };
export type Steps = { title?: string; items: { n: string; title: string; text: string }[] };
export type Timeline = { title?: string; items: { when: string; text: string }[] };
export type Block = { head: Head | null; cards: Card[]; tableHtml?: string; stats: Stat[]; statsTitle?: string; links: { href: string; text: string }[]; ticks: string[]; steps: Steps | null; timeline: Timeline | null; extraHtml: string[]; source: string };

/** Section heading block: eyebrow (leaf div before the H2), H2, the paragraphs and links that follow it. */
function head($: cheerio.CheerioAPI): Head | null {
  const h2 = $("h2").first();
  if (!h2.length) return null;
  const prev = h2.prev();
  const eyebrow = leafDivText($, prev) || undefined;
  const introHtml: string[] = [];
  const links: Head["links"] = [];
  h2.nextAll().each((_, e) => {
    const n = $(e);
    if (n.is("p")) introHtml.push(inner($, n));
    else if (n.is("a")) links.push({ href: n.attr("href") ?? "#", text: norm(n.text()) });
    else if (n.is("div") && n.children("a").length && n.children().length === n.children("a").length)
      n.children("a").each((_, a) => void links.push({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) }));
  });
  return { eyebrow, h2Html: inner($, h2), introHtml, links };
}

/** Cards: each H3 with its label (leaf div before it), paragraphs and tag chips. */
function cards($: cheerio.CheerioAPI): Card[] {
  return $("h3")
    .map((_, e) => {
      const h3 = $(e);
      const label = leafDivText($, h3.prev()) || undefined;
      const bodyHtml = h3.nextAll("p").map((_, p) => inner($, $(p))).get();
      const tags = h3.parent().find("span").filter((_, s) => $(s).children().length === 0 && !$(s).closest("h3, p").length).map((_, s) => norm($(s).text())).get();
      return { label, h3: norm(h3.text()), bodyHtml, tags };
    })
    .get();
}

/** Stat tiles: a div whose first child is a number (with an optional <span> unit) and second a label. */
function stats($: cheerio.CheerioAPI): { title?: string; items: Stat[] } {
  const items: Stat[] = [];
  let title: string | undefined;
  $("div").each((_, e) => {
    const d = $(e);
    const kids = d.children();
    if (kids.length !== 2 || !kids.eq(0).is("div") || !kids.eq(1).is("div")) return;
    const v = norm(kids.eq(0).text());
    if (!/^[\d.,]+\s*\S*/.test(v) || kids.eq(1).children().length) return;
    items.push({ value: v, label: norm(kids.eq(1).text()) });
    const group = d.parent();
    const t = leafDivText($, group.prev());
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

/** Tick list: <span> items each preceded by an empty marker div. */
function ticks($: cheerio.CheerioAPI): string[] {
  return $("span")
    .filter((_, e) => {
      const prev = $(e).prev();
      return prev.is("div") && !norm(prev.text()) && !prev.children().length;
    })
    .map((_, e) => inner($, $(e)))
    .get();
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
    .filter((_, a) => !$(a).closest("p, table, h2, h3, span").length)
    .map((_, a) => ({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) }))
    .get()
    .filter((l) => l.text && !taken.has(l.href + l.text));
  const s = stats($);
  return { head: h, cards: cards($), tableHtml: table.length ? $.html(table) : undefined, stats: s.items, statsTitle: s.title, links, ticks: ticks($), steps: steps($), timeline: timeline($), extraHtml: [], source };
}

/** Hero: eyebrow span, lead paragraph, CTA links, proof bullets (<strong> lead-ins) and the stat panel. */
export function parseHero(html: string) {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const eyebrow = norm($("span").first().text());
  const lead = $("p").first();
  const ctas = lead.next("div").children("a").map((_, a) => ({ href: $(a).attr("href") ?? "#", text: norm($(a).text()) })).get();
  const bullets = $("div")
    .filter((_, e) => $(e).children("strong").length > 0 && !$(e).closest("p").length)
    .map((_, e) => inner($, $(e)))
    .get();
  const s = stats($);
  return { eyebrow, leadHtml: lead.length ? inner($, lead) : "", ctas, bullets, stats: s.items, statsTitle: s.title, source };
}

/** Process: week label, number, title, paragraph and tag chips per step. */
export function parseProcess(html: string) {
  const source = liveHtml(html);
  const $ = cheerio.load(source, null, false);
  const steps = $("p")
    .filter((_, p) => $(p).prevAll("div").length >= 3)
    .map((_, p) => {
      const el = $(p);
      const [week, n, title] = el.prevAll("div").get().reverse().slice(-3).map((d) => norm($(d).text()));
      const tags = el.next("div").children("span").map((_, s) => norm($(s).text())).get();
      return { week, n, title, bodyHtml: inner($, el), tags };
    })
    .get();
  return { head: head($), steps, source };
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
  return { head: head($), items, source: html };
}
