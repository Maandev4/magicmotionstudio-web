import "server-only";
import * as cheerio from "cheerio";
import type { AnyNode } from "domhandler";

const tokens = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 1 && !["the", "and", "for", "with", "how", "what", "why", "your", "this", "that", "from", "into", "about"].includes(w));

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Restores stripped WordPress heading IDs so every in-page table-of-contents link (`href="#slug"`) resolves
 * cleanly to its matching section heading without altering any visible text, links, or heading levels.
 */
export function restoreSectionAnchors(sections: string[]): string[] {
  const joined = sections.join("\n");
  const existingIds = new Set([...joined.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const targets: { id: string; label: string }[] = [];
  const seen = new Set<string>();

  for (const m of joined.matchAll(/<a\b[^>]*\bhref="#([a-zA-Z0-9_-]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
    const id = m[1];
    if (existingIds.has(id) || seen.has(id) || id === "book" || id === "main" || id === "faq") continue;
    seen.add(id);
    const label = m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    targets.push({ id, label });
  }
  if (!targets.length) return sections;

  // Collect all candidate headings (h2 first, then h3) across sections
  const parsed = sections.map((html) => cheerio.load(html, null, false));
  type Candidate = { secIdx: number; el: cheerio.Cheerio<AnyNode>; text: string; slug: string; toks: Set<string>; used: boolean };
  const candidates: Candidate[] = [];

  parsed.forEach(($, secIdx) => {
    $("h2, h3").each((_, node) => {
      const el = $(node);
      const text = el.text().replace(/\s+/g, " ").trim();
      if (!text) return;
      candidates.push({
        secIdx,
        el,
        text,
        slug: slugify(text),
        toks: new Set(tokens(text)),
        used: false,
      });
    });
  });

  if (!candidates.length) return sections;

  // Match each unresolved #id to its best heading
  for (const t of targets) {
    const tToks = new Set([...tokens(t.label), ...tokens(t.id.replace(/-/g, " "))]);
    let best: Candidate | null = null;
    let bestScore = -1;

    for (const c of candidates) {
      let score = 0;
      if (c.slug === t.id) score += 100;
      else if (c.slug.includes(t.id) || t.id.includes(c.slug)) score += 30;
      for (const tok of tToks) {
        if (c.toks.has(tok)) score += 10;
      }
      if (!c.used) score += 2;
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }

    if (best && bestScore >= 10) {
      best.used = true;
      const curId = best.el.attr("id");
      if (!curId) {
        best.el.attr("id", t.id);
      } else if (curId !== t.id) {
        best.el.before(`<span id="${t.id}" class="sr-only"></span>`);
      }
    } else {
      // Fallback: attach to the next unused h2 in document order (handles numbered legal TOCs)
      const nextUnused = candidates.find((c) => !c.used);
      if (nextUnused) {
        nextUnused.used = true;
        if (!nextUnused.el.attr("id")) nextUnused.el.attr("id", t.id);
        else nextUnused.el.before(`<span id="${t.id}" class="sr-only"></span>`);
      }
    }
  }

  return parsed.map(($) => $.html());
}
