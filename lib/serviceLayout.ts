import "server-only";
import * as cheerio from "cheerio";
import { parseBlock, parseFaq, parseHero, parseProcess } from "@/lib/liveSections";

/**
 * Automatic section mapping for live-content service pages (docs/TEMPLATE.md §Mapping).
 * Each live section is classified by content type; the page layout (which library section renders it, in which order)
 * follows from the classes. A page config may override any field.
 */
export type SectionKind = "decor" | "hero" | "faq" | "process" | "compare" | "work" | "uses" | "content" | "closing";
type Block = { section: number; tone: "white" | "panel" | "ink"; cols?: 2 | 3; layout?: "compare"; accent?: string; mobileInitial?: number; carousel?: boolean; flushTop?: boolean };
export type AutoLayout = {
  kinds: SectionKind[];
  sections: { hero: number; process: number; faq: number; decor: number[] };
  blocks: Record<string, Block>;
  order: string[];
  closing?: string;
};

const text = (html: string) => cheerio.load(html.replace(/<[^>]+>/g, " "), null, false).root().text().replace(/\s+/g, " ").trim();

export function classify(html: string, index: number, total: number, heroFound: boolean): SectionKind {
  const $ = cheerio.load(html, null, false);
  const words = text(html).split(" ").filter(Boolean).length;
  if (words < 3) return "decor";
  const hasH2 = $("h2").length > 0;
  if (!hasH2 && !heroFound) return "hero";
  if (parseFaq(html).items.length >= 3) return "faq";
  if (parseProcess(html).steps.length >= 3) return "process";
  const b = parseBlock(html);
  if (b.tableHtml && b.cards.length >= 3) return "compare";
  // Project cards: titles + chips only, linking to the portfolio.
  if (b.cards.length >= 3 && b.cards.every((c) => c.bodyHtml.length === 0) && $('a[href="/animation-portfolio/"]').length) return "work";
  // The last live section with links, ticks or a timeline is the closing call to action.
  if (index >= total - 2 && (b.ticks.length || b.timeline) && (b.head?.links.length ?? 0) > 0) return "closing";
  if (b.cards.length >= 3 && b.cards.every((c) => c.tags.length > 0)) return "uses";
  return "content";
}

/** Layout from live sections: hero, trust, work, content (text + aside), process, pricing, use cases, compare, FAQ, closing. */
export function autoLayout(sections: { html: string }[]): AutoLayout {
  const kinds: SectionKind[] = [];
  let heroFound = false;
  sections.forEach((s, i) => {
    const k = classify(s.html, i, sections.length, heroFound);
    if (k === "hero") heroFound = !!parseHero(s.html).leadHtml || true;
    kinds.push(k);
  });
  const idx = (k: SectionKind) => kinds.indexOf(k);
  const blocks: Record<string, Block> = {};
  const content: string[] = [];
  const uses: string[] = [];
  kinds.forEach((k, i) => {
    if (k === "work") blocks.work = { section: i, tone: "ink" };
    else if (k === "compare") blocks.why = { section: i, tone: "white", layout: "compare" };
    else if (k === "closing") blocks.cta = { section: i, tone: "ink" };
    else if (k === "uses") {
      const key = uses.length ? `uses${uses.length + 1}` : "uses";
      blocks[key] = { section: i, tone: "white", carousel: true };
      uses.push(key);
    } else if (k === "content") {
      const key = content.length ? `content${content.length + 1}` : "what";
      blocks[key] = { section: i, tone: "white" };
      content.push(key);
    }
  });
  const order = [
    "hero",
    "trust",
    ...(blocks.work ? ["work"] : []),
    ...content,
    ...(idx("process") >= 0 ? ["process"] : []),
    "pricing",
    // Use cases follow pricing (owner 2026-11-18).
    ...uses,
    ...(blocks.why ? ["why"] : []),
    ...(idx("faq") >= 0 ? ["faq"] : []),
    ...(blocks.cta ? ["cta"] : []),
  ];
  return {
    kinds,
    sections: { hero: idx("hero"), process: idx("process"), faq: idx("faq"), decor: kinds.flatMap((k, i) => (k === "decor" ? [i] : [])) },
    blocks,
    order,
    closing: blocks.cta ? "cta" : undefined,
  };
}
