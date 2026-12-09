/**
 * WordPress → content/{pages,posts}/*.json (Phase 2). Read-only against the live site.
 * Inputs: wp-export/posts.json (WP-CLI list), public REST (categories, featured media), rendered public HTML.
 * Usage: npm run import:wp [-- --refetch]
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import * as cheerio from "cheerio";
import type { AnyNode, Element } from "domhandler";
import pLimit from "p-limit";

const BASE = "https://magicmotionstudio.com";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36 MMS-import";
const CACHE = "wp-export/html";
const REFETCH = process.argv.includes("--refetch");
const SPAM = /vizebet|casino|bahis|deneme bonusu|slot gacor|sports ?betting|online betting/i;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const limit = pLimit(3);

type WpItem = { ID: number; post_type: string; post_name: string; post_parent: number; post_date_gmt: string; post_modified_gmt: string; post_author: number; post_title: string };
type Section = { kind: string; heading?: string; eyebrow?: string; intro?: string; html: string; items?: { title?: string; html: string }[]; faq?: { q: string; a: string }[]; media?: { type: string; src: string; title?: string }[] };
type Fix = { path: string; rule: string; detail: string };

const fixes: Fix[] = [];
// Owner-approved alt text for images that have none: YouTube thumbnails get the video's real title (oEmbed).
const ytTitles = new Map(
  (existsSync("content/youtube-titles.tsv") ? readFileSync("content/youtube-titles.tsv", "utf8") : "")
    .split("\n")
    .filter(Boolean)
    .map((l) => l.split("\t") as [string, string]),
);
const fail: string[] = [];

async function fetchText(url: string, attempt = 0): Promise<{ status: number; body: string }> {
  await sleep(300);
  try {
    const r = await fetch(url, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(45_000) });
    if ((r.status === 429 || r.status === 403 || r.status >= 500) && attempt < 4) {
      await sleep(5000 * (attempt + 1));
      return fetchText(url, attempt + 1);
    }
    return { status: r.status, body: await r.text() };
  } catch (e) {
    if (attempt < 4) return sleep(3000 * (attempt + 1)).then(() => fetchText(url, attempt + 1));
    throw e;
  }
}

const norm = (s: string) => s.replace(/\s+/g, " ").trim();
const relink = (href: string) => href.replace(/^https?:\/\/(www\.)?magicmotionstudio\.com(?=\/|$)/i, "") || "/";

/** Remove everything that is not page content. */
function strip($: cheerio.CheerioAPI, root: cheerio.Cheerio<Element>, path: string) {
  root.find("footer.mms_ft, .mms_ft, nav.navigation, .post-navigation, .nav-links, .related_wrap, .comments_wrap, #comments").remove();
  root.find('[class*="optinmonster"], [id^="om-"], .rev_slider_wrapper, rs-module-wrap, .sc_layouts_row, .elementor-widget-nav-menu').remove();
  root.find('[data-widget_type="button.default"], [data-widget_type^="trx_sc_layouts"]').remove();
  root.find("style, noscript, link, meta, template").remove();
  // D8: pasted preview <title>/no-store meta inside the body.
  root.find("title").each((_, el) => {
    fixes.push({ path, rule: "D8", detail: `removed body <title>${norm($(el).text())}</title>` });
    $(el).remove();
  });
  root.find("script").each((_, el) => {
    if ($(el).attr("type") !== "application/ld+json") $(el).remove();
  });
  // Slider clones are exact copies of real slides (C1).
  root.find(".slick-cloned, .swiper-slide-duplicate, [aria-hidden='true'].clone").each((_, el) => {
    fixes.push({ path, rule: "C1", detail: `removed cloned slide "${norm($(el).text()).slice(0, 60)}"` });
    $(el).remove();
  });
  // Honeypot inputs are not content; forms are re-built by the design system.
  // Keep the form's visible headings and copy (parity), drop the fields.
  root.find("form").each((_, el) => {
    const keep = $(el).find("h2, h3, h4, p").filter((_, n) => !$(n).find("input, select, textarea").length);
    const box = $(`<div data-form="${$(el).attr("id") ?? $(el).attr("class") ?? "form"}"></div>`);
    keep.each((_, n) => {
      box.append($(n).clone());
    });
    $(el).replaceWith(box);
  });
  // 1x1 tracking pixels.
  root.find("img").each((_, el) => {
    const w = $(el).attr("width"), h = $(el).attr("height");
    if (w === "1" && h === "1") $(el).remove();
  });
}

/** Hidden outbound links = spam injection. Fail loudly. */
function hiddenOutbound($: cheerio.CheerioAPI, root: cheerio.Cheerio<Element>, path: string) {
  root.find("a[href^='http']").each((_, a) => {
    const href = $(a).attr("href")!;
    if (/magicmotionstudio\.com/i.test(href)) return;
    const hidden = $(a)
      .parents()
      .addBack()
      .toArray()
      .some((n) => /display\s*:\s*none|visibility\s*:\s*hidden|font-size\s*:\s*0|left\s*:\s*-\d{3,}/i.test($(n).attr("style") ?? ""));
    if (hidden) fail.push(`${path}: hidden outbound link ${href}`);
  });
}

/** Clean one fragment: relative links, no classes/styles/ids, keep semantics. */
function clean($: cheerio.CheerioAPI, el: cheerio.Cheerio<AnyNode>): string {
  const c = el.clone();
  c.find("a[href]").each((_, a) => {
    $(a).attr("href", relink($(a).attr("href")!));
  });
  c.find("img").each((_, img) => {
    const $i = $(img);
    const src = $i.attr("data-src") ?? $i.attr("data-lazy-src") ?? $i.attr("src");
    if (src) $i.attr("src", relink(src));
    const set = $i.attr("data-srcset") ?? $i.attr("srcset");
    if (set) $i.attr("srcset", set.replace(/https?:\/\/(www\.)?magicmotionstudio\.com/gi, ""));
  });
  // A list item the live page marks as not included (li.missing, /animation-video-cost/ budget tiers) keeps that
  // meaning once classes are gone, so it is never shown as included (owner, 2026-12-01).
  c.find("li.missing").attr("data-missing", "");
  c.find("*").addBack().each((_, n) => {
    if (n.type !== "tag") return;
    for (const attr of Object.keys((n as Element).attribs)) {
      if (!/^(href|src|srcset|sizes|alt|width|height|title|colspan|rowspan|scope|start|type|datetime|loading|allow|allowfullscreen|data-form|data-missing|target|rel)$/.test(attr)) $(n).removeAttr(attr);
    }
  });
  return c.toString().replace(/\n\s*\n+/g, "\n").trim();
}

function detectKind($: cheerio.CheerioAPI, s: cheerio.Cheerio<AnyNode>): Section {
  const html = clean($, s);
  const h2 = norm(s.find("h2").first().text()) || undefined;
  const h3s = s.find("h3");
  const text = norm(s.text());
  const section: Section = { kind: "prose", heading: h2, html };
  const media = s
    .find("iframe[src], video, img")
    .toArray()
    .map((m) => {
      const $m = $(m);
      if (m.tagName === "iframe") return { type: /youtu/.test($m.attr("src")!) ? "youtube" : "iframe", src: $m.attr("src")!, title: $m.attr("title") };
      if (m.tagName === "video") return { type: "video", src: $m.attr("src") ?? $m.find("source").attr("src") ?? "" };
      return { type: "image", src: relink($m.attr("data-src") ?? $m.attr("src") ?? ""), title: $m.attr("alt") };
    });
  if (media.length) section.media = media;
  const qs = s.find("details, [class*='faq'] [class*='q'], [itemtype*='Question']");
  if (s.find("h1").length) section.kind = "hero";
  else if (/faq|frequently asked/i.test((h2 ?? "") + " " + (s.attr("class") ?? "")) || s.find("details").length >= 2) {
    section.kind = "faq";
    section.faq = s
      .find("details")
      .toArray()
      .map((d) => ({ q: norm($(d).find("summary").text()), a: clean($, $(d).children().not("summary")) }));
    if (!section.faq.length && qs.length) section.faq = undefined;
  } else if (/step|process|how it works|how we work/i.test(h2 ?? "") && (s.find("ol > li").length >= 3 || h3s.length >= 3)) section.kind = "steps";
  else if (/testimonial|review|what (our )?clients say/i.test((h2 ?? "") + (s.attr("class") ?? ""))) section.kind = "testimonials";
  else if (/pric|plans?\b|packages?/i.test(h2 ?? "") && /\$\s?\d/.test(text)) section.kind = "pricing";
  else if (/trusted by|clients|logos?/i.test(h2 ?? "") && s.find("img").length >= 4 && text.length < 400) section.kind = "logos";
  else if (/portfolio|our work|showreel|gallery/i.test(h2 ?? "") && media.length >= 3) section.kind = "gallery";
  else if (h2 && h3s.length >= 3) section.kind = "card-grid";
  else if (s.find("a").length && text.length < 300 && !h3s.length) section.kind = "cta";
  if (section.kind === "card-grid" || section.kind === "steps")
    section.items = h3s.toArray().map((h) => {
      const $h = $(h);
      const body = $h.nextUntil("h3, h2");
      return { title: norm($h.text()), html: clean($, body) };
    });
  const eyebrow = s.find("h2").first().prevAll().filter((_, e) => norm($(e).text()).length > 0 && norm($(e).text()).length < 40).first();
  if (eyebrow.length && !eyebrow.find("img").length) section.eyebrow = norm(eyebrow.text());
  return section;
}

/** Split the content root into sections, in document order: each top-level <section> is one unit,
 *  anything between sections becomes prose (never lose text); pure-prose posts are grouped by H2. */
function sectionize($: cheerio.CheerioAPI, root: cheerio.Cheerio<Element>): Section[] {
  const isTop = (n: AnyNode) => n.type === "tag" && (n as Element).tagName === "section" && !$(n).hasClass("elementor-section");
  const hasTop = root.find("section").filter((_, s) => isTop(s)).length > 0;
  const units: AnyNode[][] = [];
  if (hasTop) {
    let loose: AnyNode[] = [];
    const flushLoose = () => {
      if (loose.length) units.push(loose);
      loose = [];
    };
    const walk = (n: AnyNode) => {
      if (isTop(n)) {
        flushLoose();
        units.push([n]);
      } else if (n.type === "tag" && $(n).find("section").filter((_, s) => isTop(s)).length) $(n).contents().each((_, c) => walk(c));
      else if (n.type === "tag" || (n.type === "text" && norm((n as unknown as { data: string }).data))) loose.push(n);
    };
    root.contents().each((_, c) => walk(c));
    flushLoose();
  } else {
    let group: AnyNode[] = [];
    const flat: AnyNode[] = [];
    // Unwrap single-child wrappers (Elementor containers) so H2s are siblings.
    let cur = root.contents().toArray();
    while (cur.filter((n) => n.type === "tag").length === 1 && !cur.some((n) => n.type === "text" && norm((n as unknown as { data: string }).data))) {
      const only = cur.find((n) => n.type === "tag")!;
      if (/^(h\d|p|ul|ol|table|figure|img|iframe)$/.test((only as Element).tagName)) break;
      cur = $(only).contents().toArray();
    }
    flat.push(...cur);
    for (const k of flat) {
      if (k.type === "tag" && (k as Element).tagName === "h2" && group.length) {
        units.push(group);
        group = [];
      }
      if (k.type === "tag" || (k.type === "text" && norm((k as unknown as { data: string }).data))) group.push(k);
    }
    if (group.length) units.push(group);
  }
  return units
    .map((u) => {
      const wrap = $("<div></div>");
      u.forEach((n) => wrap.append($(n).clone()));
      return wrap;
    })
    .filter((w) => norm(w.text()) || w.find("img,iframe,video,[data-h1],[data-form]").length)
    .map((w) => detectKind($, w));
}

function templateFor(path: string, type: string): string {
  if (type === "post" && !/^\/2d-animation-services-in-/.test(path)) return "post";
  if (/^\/(animation-studio-|explainer-video-production-|anime-animation-studio-|2d-animation-services-in-|explainer-video-company-in-)/.test(path)) return "location";
  if (/^\/(bitbrawl|bee-bot-|bitzer-ag-|larry-n-leonard-|dolan-|educational-animation-series|homes-by-westbay-)/.test(path)) return "case-study";
  if (/^\/(privacy|terms|cookie|refund|disclaimer)/.test(path)) return "legal";
  if (path === "/") return "home";
  return "service";
}

async function categoryMap(): Promise<{ cats: Map<number, string[]>; media: Map<number, number> ; catNames: Map<number, { slug: string; name: string }> }> {
  const catNames = new Map<number, { slug: string; name: string }>();
  for (let page = 1; ; page++) {
    const r = await fetchText(`${BASE}/wp-json/wp/v2/categories?per_page=100&page=${page}&_fields=id,slug,name`);
    if (r.status !== 200) break;
    const rows = JSON.parse(r.body) as { id: number; slug: string; name: string }[];
    rows.forEach((c) => catNames.set(c.id, { slug: c.slug, name: c.name }));
    if (rows.length < 100) break;
  }
  const cats = new Map<number, string[]>();
  const media = new Map<number, number>();
  for (const kind of ["posts", "pages"])
    for (let page = 1; ; page++) {
      const r = await fetchText(`${BASE}/wp-json/wp/v2/${kind}?per_page=100&page=${page}&_fields=id,categories,featured_media`);
      if (r.status !== 200) break;
      const rows = JSON.parse(r.body) as { id: number; categories?: number[]; featured_media: number }[];
      rows.forEach((p) => {
        cats.set(p.id, (p.categories ?? []).map((c) => catNames.get(c)?.slug ?? String(c)));
        media.set(p.id, p.featured_media);
      });
      if (rows.length < 100) break;
    }
  return { cats, media, catNames };
}

async function main() {
  mkdirSync(CACHE, { recursive: true });
  ["content/pages", "content/posts"].forEach((d) => mkdirSync(d, { recursive: true }));
  const items = JSON.parse(readFileSync("wp-export/posts.json", "utf8")) as WpItem[];
  const baseline = JSON.parse(readFileSync("baseline/live.json", "utf8")) as { pages: { path: string; finalStatus?: number; hops?: number }[] };
  const live200 = new Set(baseline.pages.filter((p) => p.finalStatus === 200 && !p.hops).map((p) => p.path));
  const { cats } = await categoryMap();

  const front = Number(readFileSync("wp-export/page_on_front.txt", "utf8").trim());
  const pathOf = (it: WpItem) => (it.ID === front ? "/" : null);
  // Resolve real permalinks from the shortlink redirect via baseline: match by slug at the end of a 200 path.
  const bySlug = new Map<string, string>();
  for (const p of live200) {
    const m = p.match(/\/([^/]+)\/$/);
    if (m) bySlug.set(m[1], p);
  }

  const report: { path: string; overlap: number; missingHeadings: string[] }[] = [];
  await Promise.all(
    items.map((it) =>
      limit(async () => {
        const path = pathOf(it) ?? bySlug.get(it.post_name) ?? `/${it.post_name}/`;
        if (path === "/404-2/") return; // D3
        const file = `${CACHE}/${path === "/" ? "_home" : path.replace(/^\/|\/$/g, "").replace(/\//g, "__")}.html`;
        let html: string;
        if (!REFETCH && existsSync(file)) html = readFileSync(file, "utf8");
        else {
          const r = await fetchText(BASE + path);
          if (r.status !== 200) {
            fail.push(`${path}: live status ${r.status}`);
            return;
          }
          html = r.body;
          writeFileSync(file, html);
        }
        const out = extract(html, path, it, cats.get(it.ID) ?? []);
        if (!out) return;
        report.push(out.parity);
        writeFileSync(`content/${it.post_type === "post" ? "posts" : "pages"}/${path === "/" ? "home" : path.replace(/^\/|\/$/g, "").replace(/\//g, "__")}.json`, JSON.stringify(out.doc, null, 2) + "\n");
      }),
    ),
  );

  report.sort((a, b) => a.overlap - b.overlap);
  const bad = report.filter((r) => r.overlap < 0.98 || r.missingHeadings.length);
  writeFileSync("baseline/text-parity.json", JSON.stringify({ checkedAt: new Date().toISOString(), count: report.length, failing: bad.length, report }, null, 1));
  writeFileSync(
    "content/import-fixes.md",
    "# Import fixes (approved parity exceptions)\n\nGenerated by `scripts/import-wp.ts`. Each row is a defect from SEO-AUDIT fixed during import.\n\n| Path | Rule | Detail |\n|---|---|---|\n" +
      fixes.map((f) => `| ${f.path} | ${f.rule} | ${f.detail.replace(/\|/g, "\\|")} |`).join("\n") +
      "\n",
  );
  console.log(`imported ${report.length} URLs · text parity failing: ${bad.length} · fixes logged: ${fixes.length}`);
  bad.slice(0, 15).forEach((b) => console.log(`  ${(b.overlap * 100).toFixed(1)}%  ${b.path}  missing: ${b.missingHeadings.slice(0, 3).join(" | ")}`));
  if (fail.length) {
    fail.forEach((f) => console.error("FAIL", f));
    process.exit(1);
  }
}

function extract(html: string, path: string, it: WpItem, categories: string[]) {
  if (SPAM.test(html)) {
    fail.push(`${path}: betting/casino term "${html.match(SPAM)![0]}"`);
    return null;
  }
  const $ = cheerio.load(html);
  const head = {
    title: $("head title").first().text(),
    description: $('meta[name="description"]').attr("content") ?? "",
    canonical: $('link[rel="canonical"]').attr("href") ?? "",
    robots: $('meta[name="robots"]').attr("content") ?? "",
    og: Object.fromEntries(
      $('meta[property^="og:"], meta[name^="twitter:"], meta[property^="article:"]')
        .toArray()
        .map((m) => [$(m).attr("property") ?? $(m).attr("name"), $(m).attr("content") ?? ""]),
    ),
  };
  const schema = $('script[type="application/ld+json"]')
    .toArray()
    .map((s) => {
      try {
        return JSON.parse($(s).text());
      } catch {
        fail.push(`${path}: invalid JSON-LD`);
        return null;
      }
    })
    .filter(Boolean);

  let root = $("article.post_item_single .post_content").first() as cheerio.Cheerio<Element>;
  if (!root.length) root = $("article.post_item_single").first() as cheerio.Cheerio<Element>;
  if (!root.length) {
    fail.push(`${path}: no article.post_item_single`);
    return null;
  }
  hiddenOutbound($, root, path);
  // Reference text BEFORE our stripping, minus chrome that is not content (footer, nav, scripts, styles).
  const ref = root.clone();
  ref.find("footer.mms_ft, .mms_ft, script, style, noscript, nav.navigation, .post-navigation, .related_wrap, title, form, .slick-cloned, .swiper-slide-duplicate").remove();
  const refText = norm(ref.text());

  strip($, root, path);
  root.find('script[type="application/ld+json"]').remove();

  // The single H1 lives in doc.h1, not inside sections.
  const h1s = root.find("h1").toArray();
  // <br> counts as a space, so "Production<br>Adelaide" never becomes "ProductionAdelaide" (h1Html keeps the <br>).
  let h1 = h1s.length ? norm($(h1s[0]).clone().find("br").replaceWith(" ").end().text()) : "";
  if (h1s.length > 1) {
    fixes.push({ path, rule: "D2", detail: `${h1s.length} H1s → 1 (duplicate "${norm($(h1s[1]).text()).slice(0, 60)}" removed)` });
    h1s.slice(1).forEach((h) => {
      if (norm($(h).text()) === h1) $(h).remove();
      else $(h).replaceWith(`<h2>${$(h).html()}</h2>`);
    });
  }
  if (!h1) {
    h1 = norm($(".post_title, .sc_layouts_title_caption, h1.entry-title").first().text()) || it.post_title;
    fixes.push({ path, rule: "D2", detail: `no H1 on live; H1 set to post title "${h1}"` });
  }
  const heroH1 = root.find("h1").first();
  const h1Html = heroH1.length ? heroH1.html()! : h1;
  heroH1.replaceWith('<div data-h1=""></div>');

  // C2: stray single-letter text nodes directly inside block containers.
  root.find("div, section").contents().each((_, n) => {
    if (n.type === "text" && /^\s*[a-z]\s*$/i.test((n as unknown as { data: string }).data)) {
      fixes.push({ path, rule: "C2", detail: `removed stray text node "${(n as unknown as { data: string }).data.trim()}"` });
      $(n).remove();
    }
  });

  root.find("img").each((_, i) => {
    const $i = $(i);
    if (($i.attr("alt") ?? "").trim()) return;
    const id = ($i.attr("src") ?? "").match(/img\.youtube\.com\/vi\/([\w-]+)\//)?.[1];
    const t = id && ytTitles.get(id)?.replace(/\s+/g, " ").trim();
    if (t) {
      $i.attr("alt", `${t}, animation by Magic Motion Studio (video thumbnail)`);
      fixes.push({ path, rule: "ALT", detail: `added alt "${t}, animation by Magic Motion Studio (video thumbnail)"` });
    }
  });
  // Images without alt: flag for descriptive alt (owner-approved, written in Phase 4 review).
  const missingAlt = root.find("img").toArray().filter((i) => !($(i).attr("alt") ?? "").trim()).map((i) => relink($(i).attr("data-src") ?? $(i).attr("src") ?? ""));

  const sections = sectionize($, root);
  const outText = norm([h1, ...sections.map((s) => cheerio.load(s.html).text())].join(" "));

  const tok = (s: string) => s.toLowerCase().match(/[\p{L}\p{N}$%]+/gu) ?? [];
  const refTok = tok(refText);
  const outCount = new Map<string, number>();
  tok(outText).forEach((t) => outCount.set(t, (outCount.get(t) ?? 0) + 1));
  let hit = 0;
  for (const t of refTok) {
    const c = outCount.get(t) ?? 0;
    if (c > 0) {
      hit++;
      outCount.set(t, c - 1);
    }
  }
  const overlap = refTok.length ? hit / refTok.length : 1;
  const liveHeadings = ref.find("h2, h3").toArray().map((h) => norm($(h).text())).filter(Boolean);
  const missingHeadings = liveHeadings.filter((h) => !outText.includes(h));

  const featured = head.og["og:image"] ? { src: relink(head.og["og:image"]), alt: head.og["og:image:alt"] ?? "" } : undefined;
  const doc = {
    path,
    wpId: it.ID,
    type: it.post_type,
    template: templateFor(path, it.post_type),
    seo: head,
    schemaLive: schema,
    h1,
    h1Html,
    title: it.post_title,
    sections,
    date: it.post_date_gmt.replace(" ", "T") + "Z",
    modified: it.post_modified_gmt.replace(" ", "T") + "Z",
    author: it.post_author,
    categories,
    featuredImage: featured,
    missingAlt: missingAlt.length ? missingAlt : undefined,
  };
  return { doc, parity: { path, overlap, missingHeadings } };
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
