/**
 * Crawl the LIVE site and save baseline/live.json (read-only GET requests).
 * Usage: npm run seo:baseline [-- --base=https://magicmotionstudio.com --out=baseline/live.json]
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import * as cheerio from "cheerio";
import pLimit from "p-limit";

const arg = (k: string, d: string) =>
  process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=").slice(1).join("=") ?? d;
const BASE = arg("base", "https://magicmotionstudio.com").replace(/\/$/, "");
const OUT = arg("out", "baseline/live.json");
const HOST = new URL(BASE).host;
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36 MMS-baseline";
const AUTH = process.env.BASIC_AUTH ? "Basic " + Buffer.from(process.env.BASIC_AUTH).toString("base64") : undefined;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const limit = pLimit(3);

type Hop = { url: string; status: number; location?: string };
type Page = Record<string, unknown>;

function norm(u: string): string | null {
  try {
    const x = new URL(u, BASE);
    if (x.host !== HOST && x.host !== "www." + HOST) return null;
    x.hash = "";
    return x.pathname + x.search;
  } catch {
    return null;
  }
}

async function get(path: string, attempt = 0): Promise<Response> {
  await sleep(300);
  try {
    const res = await fetch(BASE + path, {
      redirect: "manual",
      headers: { "user-agent": UA, accept: "text/html,application/xml;q=0.9,*/*;q=0.8", ...(AUTH ? { authorization: AUTH } : {}) },
      signal: AbortSignal.timeout(45_000),
    });
    if ((res.status === 429 || res.status === 403 || res.status >= 500) && attempt < 4) {
      await sleep(5000 * (attempt + 1));
      return get(path, attempt + 1);
    }
    return res;
  } catch (e) {
    if (attempt < 4) {
      await sleep(3000 * (attempt + 1));
      return get(path, attempt + 1);
    }
    throw e;
  }
}

function parseHtml(html: string): Page {
  const $ = cheerio.load(html);
  const meta = (sel: string) => $(sel).attr("content") ?? null;
  const og: Record<string, string> = {};
  $('meta[property^="og:"], meta[name^="twitter:"], meta[property^="article:"]').each((_, el) => {
    const k = $(el).attr("property") ?? $(el).attr("name")!;
    og[k] = $(el).attr("content") ?? "";
  });
  const jsonld = $('script[type="application/ld+json"]')
    .map((_, el) => {
      const raw = $(el).text().trim();
      const types: string[] = [];
      try {
        const walk = (n: unknown) => {
          if (Array.isArray(n)) n.forEach(walk);
          else if (n && typeof n === "object") {
            const t = (n as Record<string, unknown>)["@type"];
            if (t) types.push(...(Array.isArray(t) ? t : [t]).map(String));
            Object.values(n).forEach(walk);
          }
        };
        walk(JSON.parse(raw));
        return { raw, types, valid: true };
      } catch {
        return { raw, types, valid: false };
      }
    })
    .get();
  const headings = $("h1, h2, h3")
    .map((_, el) => ({ tag: el.tagName.toLowerCase(), text: $(el).text().replace(/\s+/g, " ").trim() }))
    .get();
  const links: { href: string; anchor: string }[] = [];
  $("a[href]").each((_, el) => {
    const n = norm($(el).attr("href")!);
    if (n) links.push({ href: n, anchor: $(el).text().replace(/\s+/g, " ").trim() });
  });
  const images = $("img")
    .map((_, el) => ({
      src: $(el).attr("src") ?? $(el).attr("data-src") ?? "",
      srcset: $(el).attr("srcset") ?? undefined,
      alt: $(el).attr("alt") ?? null,
    }))
    .get();
  const body = $("body").clone();
  body.find("script, style, noscript, template, svg").remove();
  const text = body.text().replace(/\s+/g, " ").trim();
  return {
    title: $("head title").first().text() || null,
    description: meta('meta[name="description"]'),
    canonical: $('link[rel="canonical"]').attr("href") ?? null,
    robots: meta('meta[name="robots"]'),
    hreflang: $('link[rel="alternate"][hreflang]').map((_, el) => ({ lang: $(el).attr("hreflang"), href: $(el).attr("href") })).get(),
    lang: $("html").attr("lang") ?? null,
    og,
    headings,
    h1: headings.filter((h) => h.tag === "h1").map((h) => h.text),
    wordCount: text ? text.split(" ").length : 0,
    text,
    links,
    images,
    jsonld,
    jsonldTypes: [...new Set(jsonld.flatMap((j) => j.types))].sort(),
    flags: {
      spamTerms: /vizebet|casino|bahis|betting|slot gacor/i.test(html) ? (html.match(/vizebet|casino|bahis|betting|slot gacor/gi) ?? []).slice(0, 10) : [],
    },
  };
}

async function crawl(path: string): Promise<Page> {
  const chain: Hop[] = [];
  let cur = path;
  for (let i = 0; i < 6; i++) {
    const res = await get(cur);
    const loc = res.headers.get("location");
    chain.push({ url: cur, status: res.status, ...(loc ? { location: loc } : {}) });
    if (res.status >= 300 && res.status < 400 && loc) {
      await res.arrayBuffer().catch(() => {});
      const next = norm(loc);
      if (!next) return { path, chain, final: loc, external: true };
      cur = next;
      continue;
    }
    const ct = res.headers.get("content-type") ?? "";
    const body = await res.text();
    const page: Page = {
      path,
      chain,
      hops: chain.length - 1,
      status: chain[0].status,
      finalStatus: res.status,
      final: cur,
      contentType: ct,
      xRobotsTag: res.headers.get("x-robots-tag"),
    };
    if (ct.includes("html") && path === cur) Object.assign(page, parseHtml(body));
    else if (!ct.includes("html")) Object.assign(page, { bytes: body.length, body: body.length < 400_000 ? body : undefined });
    return page;
  }
  return { path, chain, error: "too many redirects" };
}

async function sitemapUrls(): Promise<{ urls: string[]; sitemaps: Record<string, string[]> }> {
  const sitemaps: Record<string, string[]> = {};
  const idx = cheerio.load(await (await get("/sitemap_index.xml")).text(), { xml: true });
  const children = idx("sitemap > loc").map((_, el) => idx(el).text().trim()).get();
  for (const c of children) {
    const p = norm(c)!;
    const $ = cheerio.load(await (await get(p)).text(), { xml: true });
    sitemaps[p] = $("url > loc").map((_, el) => norm($(el).text().trim())!).get();
  }
  return { urls: Object.values(sitemaps).flat(), sitemaps };
}

const readList = (f: string) =>
  existsSync(f)
    ? (readFileSync(f, "utf8")
        .split("\n")
        .map((l) => l.trim().split(",")[0].replace(/^"|"$/g, ""))
        .filter((l) => l.startsWith("/") || l.startsWith("http"))
        .map((l) => norm(l))
        .filter(Boolean) as string[])
    : [];

async function main() {
  mkdirSync("baseline", { recursive: true });
  const { urls: smUrls, sitemaps } = await sitemapUrls();
  const cities = ["los-angeles", "san-francisco", "miami", "chicago", "new-york", "austin", "canberra", "sydney", "brisbane", "adelaide", "melbourne", "perth"];
  const seeds = new Map<string, Set<string>>();
  const add = (p: string, src: string) => {
    if (!seeds.has(p)) seeds.set(p, new Set());
    seeds.get(p)!.add(src);
  };
  smUrls.forEach((u) => add(u, "sitemap"));
  cities.forEach((c) => add(`/2d-animation-services-in-${c}/`, "2d-city"));
  readList("baseline/gsc-urls-union.txt").forEach((u) => add(u, "gsc"));
  for (const [dir, tag] of [["gsc-performance-US-16m", "gsc-us-16m"], ["gsc-performance-worldwide-16m", "gsc-ww-16m"]])
    readList(`baseline/${dir}/Pages.csv`).forEach((u) => add(u.split("#")[0], tag));
  readList("baseline/redirect-sources.txt").forEach((u) => add(u, "redirection"));
  ["/blogs/", "/category/anime/", "/category/explainer/", "/category/uncategorized/", "/feed/", "/locations.kml", "/robots.txt", "/sitemap_index.xml", ...Object.keys(sitemaps)].forEach((u) =>
    add(u, "fixed"),
  );
  for (let n = 2; n <= 12; n++) add(`/blogs/page/${n}/`, "pagination");

  const results = new Map<string, Page>();
  // --merge: keep existing results, crawl only URLs not in the current baseline, refresh their source tags.
  if (process.argv.includes("--merge") && existsSync(OUT))
    for (const p of JSON.parse(readFileSync(OUT, "utf8")).pages as Page[]) results.set(String(p.path), p);
  let done = 0;
  const run = async (paths: string[]) =>
    Promise.all(
      paths.map((p) =>
        limit(async () => {
          if (results.has(p)) return;
          try {
            results.set(p, { ...(await crawl(p)), sources: [...(seeds.get(p) ?? [])] });
          } catch (e) {
            results.set(p, { path: p, error: String(e), sources: [...(seeds.get(p) ?? [])] });
          }
          if (++done % 25 === 0) console.log(`crawled ${done}`);
        }),
      ),
    );
  await run([...seeds.keys()]);

  // One level of discovery from 200 HTML pages.
  const discovered = new Set<string>();
  for (const r of results.values())
    for (const l of (r.links as { href: string }[] | undefined) ?? []) {
      const p = l.href.split("?")[0];
      if (!seeds.has(p) && !/^\/wp-(content|admin|json|includes)\/|\/wp-login\.php|\/xmlrpc\.php/.test(p)) discovered.add(p);
    }
  discovered.forEach((p) => add(p, "discovered"));
  await run([...discovered]);

  for (const [p, r] of results) if (seeds.has(p)) r.sources = [...seeds.get(p)!];
  const pages = [...results.values()].sort((a, b) => String(a.path).localeCompare(String(b.path)));
  writeFileSync(OUT, JSON.stringify({ base: BASE, crawledAt: new Date().toISOString(), sitemaps, count: pages.length, pages }, null, 1));
  console.log(`saved ${pages.length} URLs to ${OUT}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
