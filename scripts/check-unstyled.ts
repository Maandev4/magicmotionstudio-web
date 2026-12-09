/**
 * Unstyled sections: a page can pass every parity gate and still render as raw live markup.
 * `components/service/sections/ContentSection.tsx` falls back to <Raw> whenever the parser cannot account for every
 * word of a live section ("never loses text"), and that fallback keeps every word, link, image and heading, so
 * `seo:parity`, the live-content check, `headings` and `targets` all pass on it. Nothing asserted that a section had
 * actually reached a design component. This check does.
 *
 * Usage: tsx scripts/check-unstyled.ts http://localhost:3100 [/path/ …]   (no paths = every URL in /sitemap.xml)
 * Exits non-zero on any finding that baseline/approved-raw.json does not cover.
 */
import { existsSync, readFileSync } from "node:fs";
import * as cheerio from "cheerio";
import type { AnyNode, Element } from "domhandler";

const [base, ...given] = process.argv.slice(2);
const auth = process.env.BASIC_AUTH ? { authorization: "Basic " + Buffer.from(process.env.BASIC_AUTH).toString("base64") } : undefined;
const get = async (p: string) => await (await fetch(base + p, { headers: auth })).text();

type Rule = { path: string; kind: string; section?: string; reason: string };
const approved: Rule[] = existsSync("baseline/approved-raw.json") ? JSON.parse(readFileSync("baseline/approved-raw.json", "utf8")).rules : [];
const norm = (t: string) => t.replace(/\s+/g, " ").trim();
const glob = (g: string) => new RegExp("^" + g.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$");

/** Which template a URL renders through, for grouping. */
const templateOf = (path: string) => {
  const slug = path.replace(/^\/|\/$/g, "");
  if (path === "/") return "home";
  if (existsSync(`content/services/${slug}.json`)) return "service (live template)";
  if (existsSync(`content/work/${slug}.json`)) return "case study";
  if (existsSync(`content/posts/${slug}.json`)) return "blog post";
  if (existsSync(`content/pages/${slug}.json`)) return "imported page";
  return "other";
};

const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/u;
/** A value that reads as a broken counter rather than a number: stars, ticks, infinity, a bare "1K". */
const RAW_STAT = /^(?:[★☆✓✔✗∞·•\s]+|\d{1,3}K?\+?|100\s*[✓✔])$/u;

type Finding = { path: string; template: string; kind: string; section: string; detail: string };

function sectionLabel($: cheerio.CheerioAPI, el: AnyNode): string {
  let cur: AnyNode | null = el;
  while (cur) {
    const e = cur as Element;
    if (e.attribs?.["data-live"]) return String(e.attribs["data-live"]);
    if (e.attribs?.["data-block"]) return String(e.attribs["data-block"]);
    cur = (cur as Element).parent as AnyNode | null;
  }
  return "(page)";
}

function scan(path: string, html: string): Finding[] {
  const $ = cheerio.load(html);
  const template = templateOf(path);
  const out: Finding[] = [];
  const add = (kind: string, section: string, detail: string) => {
    if (out.some((f) => f.kind === kind && f.section === section)) return;
    out.push({ path, template, kind, section, detail: detail.replace(/\s+/g, " ").trim().slice(0, 110) });
  };

  // 1. The raw fallback itself: the section never reached a design component.
  $(".svc-raw").each((_, el) => {
    const section = sectionLabel($, el);
    const text = $(el).text().replace(/\s+/g, " ").trim();
    add("raw-fallback", section, `${$(el).find("h2,h3").first().text().trim() || text.slice(0, 60)} … ${text.length} chars of live markup`);
  });

  // 1b. A section that reached a component but put nearly all of its text in leftover prose: the component ran, and
  // then rendered the live copy as a column of paragraphs. 97% of "Why creators choose our anime animation studio"
  // is `.prose-live` with no card, list, table or stat anywhere (owner, 2026-11-25: the audit was under-counting
  // these, because only `.svc-raw` was being looked for).
  $("section[data-live]").each((_, el) => {
    const sec = $(el);
    if (sec.find(".svc-raw").length) return; // already reported above
    const chars = norm(sec.text()).length;
    if (chars < 400) return;
    const prose = sec.find(".prose-live").toArray().reduce((n, e) => n + norm($(e).text()).length, 0);
    if (prose / chars < 0.7) return;
    if (sec.find("li, article, dl, table").length) return;
    add("prose-dump", String(sec.attr("data-live")), `${Math.round((prose / chars) * 100)}% of ${chars} characters is leftover prose: ${norm(sec.find("h2").first().text()) || norm(sec.text()).slice(0, 40)}`);
  });

  // 1d. Loose year lines (owner's browser review 2026-12-01, LA "A century of American animation"): three or more
  // consecutive short plain lines, at least two of them carrying a year, sitting outside any list, card grid, table
  // or stat row. Prose-dump missed it because the section also had a card, so the ratio stayed under 70%.
  $("section[data-live]").each((_, el) => {
    if ($(el).find(".svc-raw").length) return;
    const YEAR = /\b(1[89]\d\d|20\d\d)\b/;
    const seen = new Set<unknown>();
    $(el).find("p, div, span").each((_, e) => {
      const parent = (e as Element).parent;
      if (!parent || seen.has(parent)) return;
      seen.add(parent);
      if ($(parent).closest("li, dl, table, article, ol, ul, button, nav, form").length) return;
      const kids = $(parent).children().toArray();
      let run: string[] = [];
      let best: string[] = [];
      for (const k of kids) {
        const n = $(k);
        const t = norm(n.text());
        const plain = n.is("p, div, span") && !n.children().filter((_, c) => !$(c).is("a, b, strong, em, span, br")).length && t.length > 0 && t.length <= 120;
        if (plain) run.push(t);
        else run = [];
        if (run.length > best.length) best = [...run];
      }
      if (best.length >= 3 && best.filter((t) => YEAR.test(t)).length >= 2) add("loose-year-lines", String($(el).attr("data-live")), `${best.length} plain lines: ${best.slice(0, 3).join(" | ").slice(0, 120)}`);
    });
  });

  // 1c. Two <h2>s in one live section: a second section's heading that never got a section of its own, so whatever
  // follows it renders with no design ("Anime Production Guides").
  $("section[data-live]").each((_, el) => {
    const h2 = $(el).find("h2");
    if (h2.length < 2) return;
    add("stray-heading", String($(el).attr("data-live")), `${h2.length} headings in one section: ${h2.toArray().map((h) => norm($(h).text())).join(" | ")}`);
  });

  // The symptoms below mean a section missed its component, wherever live markup is rendered: the raw fallback
  // itself, and the leftover prose and live subtrees a component renders verbatim. A "01" step number or a ★★★★★
  // rating outside those is the design doing its job.
  const raw = $(".svc-raw, .prose-live, section[data-live] .cs-live");

  // 2. Inline lists with nothing between them: "Launch trailersMotion PVsPitch decks".
  raw.find("div, p, li").each((_, el) => {
    const kids = $(el).children().toArray().filter((k) => ["span", "a", "strong", "em"].includes((k as Element).tagName));
    if (kids.length < 2) return;
    const own = $(el).contents().toArray().filter((n) => n.type === "text" && $(n).text().trim());
    if (own.length) return; // there is text of its own between them
    if (kids.some((k) => $(k).find("svg").length)) return; // styled icon chips, not a run-together list
    const texts = kids.map((k) => $(k).text().trim());
    if (!texts.every((t) => t && t.length <= 40)) return;
    const joined = $(el).text();
    // Two children whose texts sit against each other with no space in the rendered text.
    for (let i = 0; i < texts.length - 1; i++) if (joined.includes(texts[i] + texts[i + 1])) return add("run-together-list", sectionLabel($, el), `${texts.slice(0, 4).join(" | ")}`);
  });

  // 3. An emoji doing an icon's job.
  raw.find("div, span, p, h2, h3, h4, strong").each((_, el) => {
    if ($(el).children().length) return;
    const t = $(el).text().trim();
    if (!t || t.length > 24 || !EMOJI.test(t)) return;
    add("emoji-as-icon", sectionLabel($, el), t);
  });

  // 4. Stat counters showing a raw value.
  raw.find("div, span, dt, strong").each((_, el) => {
    if ($(el).children().length) return;
    const t = $(el).text().trim();
    if (!t || !RAW_STAT.test(t)) return;
    const near = $(el).parent().text().replace(/\s+/g, " ").trim();
    if (near.length < 4 || near === t) return;
    add("raw-stat-value", sectionLabel($, el), `"${t}" in "${near.slice(0, 70)}"`);
  });

  // 5. The same initials twice over ("A.B / A.B."), which live markup repeats across an avatar and a byline.
  raw.each((_, el) => {
    const t = $(el).text().replace(/\s+/g, " ");
    const seen = new Map<string, number>();
    // No \b: live markup prints them back to back ("A.BA.B."), and a word boundary never comes round again.
    for (const m of t.matchAll(/([A-Z]\.\s?[A-Z])\.?/g)) {
      const key = m[1].replace(/\s/g, "");
      const at = m.index ?? 0;
      const last = seen.get(key);
      if (last !== undefined && at - last < 80) add("duplicate-initials", sectionLabel($, el), `${key} twice: "${t.slice(last, at + 20)}"`);
      seen.set(key, at);
    }
  });

  return out;
}

(async () => {
  const paths = given.length ? given : [...(await get("/sitemap.xml")).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const all: Finding[] = [];
  for (const p of paths) all.push(...scan(p, await get(p)));

  const ok = (f: Finding) => approved.some((r) => glob(r.path).test(f.path) && r.kind === f.kind && (!r.section || r.section === f.section));
  const failing = all.filter((f) => !ok(f));

  const byTemplate = new Map<string, Finding[]>();
  for (const f of failing) byTemplate.set(f.template, [...(byTemplate.get(f.template) ?? []), f]);
  for (const [tpl, list] of [...byTemplate].sort((a, b) => b[1].length - a[1].length)) {
    const pages = new Set(list.map((f) => f.path));
    console.log(`\n== ${tpl}: ${list.length} findings on ${pages.size} pages`);
    for (const page of [...pages].sort()) {
      console.log(`  ${page}`);
      for (const f of list.filter((x) => x.path === page)) console.log(`    [${f.kind}] ${f.section}: ${f.detail}`);
    }
  }
  const counts = failing.reduce<Record<string, number>>((a, f) => ((a[f.kind] = (a[f.kind] ?? 0) + 1), a), {});
  console.log(`\nunstyled: ${paths.length} pages, ${failing.length} findings on ${new Set(failing.map((f) => f.path)).size} pages, ${all.length - failing.length} approved`);
  for (const [k, n] of Object.entries(counts).sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${n}`);
  if (failing.length) process.exitCode = 1;
})();
