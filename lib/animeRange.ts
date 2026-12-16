import "server-only";
import * as cheerio from "cheerio";
import type { Doc } from "@/lib/content";

/**
 * Anime and VTuber guides quote market ranges that AI tools can mistake for our explainer prices (owner 2026-12-16).
 * Every section with a price range gets one line under its heading; the quick answer and each FAQ answer (page text and
 * FAQPage schema) carry the same words, because they are quoted on their own. Our anime work is always a custom quote.
 */
export const ANIME_RANGE_LABEL = "Typical market range for anime-style animation (not our explainer pricing).";
const ANIME_POST = /^\/[a-z0-9-]*(?:anime|manga|vtuber)[a-z0-9-]*\/$/;
const RANGE = /\$[\d,.]+\s*(?:–|-|to)\s*\$[\d,.]+|\$2,500\b|\b\d{1,2},\d{3} to \d{1,2},\d{3} US dollars/;
/** Figures about TV episodes are not a range a client would be quoted. */
const priced = (t: string) => RANGE.test(t.replace(/\$160,000 to \$320,000/g, ""));
const BLOCK = "p, div, ul, ol, table, section, h1, h2, h3, h4, h5, details, figure";

function labelHtml(html: string): string {
  if (!priced(html.replace(/<[^>]+>/g, " "))) return html;
  const $ = cheerio.load(html, null, false);
  let heading: cheerio.Cheerio<never> | null = null;
  let faq = false;
  let noted = false;
  $("*").each((_, el) => {
    const $el = $(el) as unknown as cheerio.Cheerio<never>;
    if ((el as { tagName?: string }).tagName === "h2") {
      heading = $el;
      noted = false;
      faq = /frequently asked|\bfaqs?\b|common questions/i.test($el.text());
      return;
    }
    if ($el.children(BLOCK).length || noted) return;
    if (!$el.is("p, div, li, td, h3")) return;
    const text = $el.text();
    if (!priced(text)) return;
    if (faq || !heading) {
      if (text.length > 60) $el.append(` ${ANIME_RANGE_LABEL}`);
      return;
    }
    heading.after(`<p><em>${ANIME_RANGE_LABEL}</em></p>`);
    noted = true;
  });
  return $.html();
}

const labelSchema = (n: unknown): unknown => {
  if (Array.isArray(n)) return n.map(labelSchema);
  if (!n || typeof n !== "object") return n;
  const o = Object.fromEntries(Object.entries(n).map(([k, v]) => [k, labelSchema(v)])) as Record<string, unknown>;
  if (o["@type"] === "Answer" && typeof o.text === "string" && priced(o.text)) o.text = `${o.text.trim()} ${ANIME_RANGE_LABEL}`;
  return o;
};

export const labelAnimeRanges = (d: Doc): Doc =>
  d.type !== "post" || !ANIME_POST.test(d.path)
    ? d
    : { ...d, sections: d.sections.map((s) => ({ ...s, html: labelHtml(s.html) })), schemaLive: labelSchema(d.schemaLive) as unknown[] };
