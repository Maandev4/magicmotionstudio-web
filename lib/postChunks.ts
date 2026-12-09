import "server-only";
import * as cheerio from "cheerio";
import type { AnyNode } from "domhandler";
import { parseFaq } from "@/lib/liveSections";

/**
 * Blog posts (Phase 1 step 5): split each live section into one chunk per H2, so every chunk can render as one
 * template section. The H2s sit as direct children of one container (flat: h2, p, p, div, h2…; or grouped: div[h2…],
 * div…). Content before/around that container becomes its own chunk. Nothing is dropped: chunks are the live HTML.
 */
export function postChunks(sections: string[]): string[] {
  const out: string[] = [];
  for (const html of sections) {
    const $ = cheerio.load(html, null, false);
    // A section emptied by an approved edit (e.g. a removed rush section) renders nothing, not a blank band.
    if (!$.root().text().trim() && !$("img, iframe, video").length) continue;
    if ($("h2").length < 2) {
      out.push(html);
      continue;
    }
    const hasH2 = (c: AnyNode) => $(c).is("h2") || $(c).find("h2").length > 0;
    let container: AnyNode | null = null;
    let best = 0;
    $("*").each((_, e) => {
      const n = $(e).children().filter((_, c) => hasH2(c)).length;
      if (n > best) {
        best = n;
        container = e;
      }
    });
    if (!container || best < 2) {
      out.push(html);
      continue;
    }
    // Content outside the container (before / after it) stays, as its own chunks.
    const marker = "<!--mms-split-->";
    const shell = cheerio.load(html, null, false);
    // Index path from the top-level node down to the container, replayed on a copy to cut it out.
    const path: number[] = [];
    for (let n: AnyNode | null = container; n; n = n.parent && n.parent.type !== "root" ? (n.parent as AnyNode) : null) path.unshift($(n).index());
    let target: cheerio.Cheerio<AnyNode> = shell.root().children().eq(path[0]);
    for (const i of path.slice(1)) target = target.children().eq(i);
    target.replaceWith(marker);
    const [before, after] = shell.html().split(marker);
    const text = (h: string) => cheerio.load(h, null, false).root().text().trim();
    if (before && text(before)) out.push(before);
    // A group that still holds 2+ H2s one level down (e.g. a quote section and the FAQ in one wrapper) is split again.
    const push = (h: string) => {
      if (cheerio.load(h, null, false)("h2").length < 2) return out.push(h);
      const parts = postChunks([h]);
      if (parts.length > 1) out.push(...parts);
      else out.push(h);
    };
    let group: string[] = [];
    $(container as AnyNode)
      .contents()
      .each((_, c) => {
        if (hasH2(c) && group.length) {
          push(`<div>${group.join("")}</div>`);
          group = [];
        }
        group.push($.html(c));
      });
    if (group.length) push(`<div>${group.join("")}</div>`);
    if (after && text(after)) out.push(after);
  }
  return out;
}

/** Which chunk is the post's FAQ: the one headed "Frequently asked…"/"FAQ" with 3+ questions, else the last such chunk. */
export function faqChunkIndex(chunks: string[]): number {
  const qualifying = chunks.map((h, i) => ({ i, f: parseFaq(h) })).filter((x) => x.f.items.length >= 3 && x.f.head);
  const named = qualifying.find((x) => /frequently asked|\bfaqs?\b/i.test(x.f.head!.h2Html.replace(/<[^>]+>/g, " ")));
  return (named ?? qualifying[qualifying.length - 1])?.i ?? -1;
}

/** The post's visible FAQ (the FAQ chunk's questions): the FAQPage schema is built from it. */
export function postFaqItems(sections: string[]) {
  const chunks = postChunks(sections);
  const i = faqChunkIndex(chunks);
  return i >= 0 ? parseFaq(chunks[i]).items : [];
}

/**
 * Everything in the FAQ chunk that the FAQ design does not show (e.g. a "Ready to commission…?" box after the
 * questions): the chunk minus its heading block and the question/answer container. Rendered after the FAQ as prose.
 */
export function faqRemainder(html: string): string {
  const $ = cheerio.load(html, null, false);
  const f = parseFaq(html);
  if (!f.items.length) return "";
  const norm = (t: string) => t.replace(/\s+/g, " ").trim();
  // Question elements: accordion buttons, paragraph pairs or H3 questions, as parseFaq reads them.
  const qs = $("button, summary, p, h3, div:not(:has(*))").filter((_, e) => f.items.some((it) => norm($(e).text()).replace(/[^\p{L}\p{N}?]+$/u, "") === it.q || norm($(e).text()).startsWith(it.q))).toArray();
  if (!qs.length) return "";
  // Their common container: the closest element that holds all of them.
  let box = $(qs[0]).parent();
  while (box.length && qs.some((q) => !box.find(q as never).length && box.get(0) !== q)) box = box.parent();
  box.remove();
  // Heading block: the first H2, the label just before it and the intro paragraphs right after it.
  const h2 = $("h2").first();
  const prev = h2.prev();
  if (prev.length && !prev.children().length && norm(prev.text()).split(" ").length <= 6) prev.remove();
  const introTexts = new Set((f.head?.introHtml ?? []).map((x) => norm(cheerio.load(x, null, false).root().text())));
  h2.nextAll("p").each((_, p) => {
    if (introTexts.has(norm($(p).text()))) $(p).remove();
  });
  (f.head?.links ?? []).forEach((l) => $(`a[href="${l.href}"]`).filter((_, a) => norm($(a).text()) === l.text).first().remove());
  h2.remove();
  const rest = $.html();
  return norm(cheerio.load(rest, null, false).root().text()) ? rest : "";
}
