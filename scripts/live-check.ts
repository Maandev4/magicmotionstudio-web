/**
 * Live-vs-stored check (owner plan 2026-11-20: "the live site is the source of truth: fetch it before building each page
 * and report differences from the stored copy"). Read-only: one polite GET per URL.
 * Usage: tsx scripts/live-check.ts /path-a/ /path-b/ …   Report: baseline/live-check.json + a summary on stdout.
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import * as cheerio from "cheerio";

const BASE = "https://magicmotionstudio.com";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const norm = (s: string) => s.replace(/\s+/g, " ").trim();
const words = (s: string) =>
  norm(s.replace(/[—–]/g, " ").replace(/[“”"'‘’.,:;!?()[\]{}|/\\·•→←↗★✓✕…–-]+/g, " "))
    .toLowerCase()
    .split(" ")
    .filter((w) => w && /[\p{L}\p{N}]/u.test(w));

function stored(path: string) {
  for (const dir of ["content/pages", "content/posts", "content/retired"]) {
    for (const f of readdirSync(dir)) {
      const d = JSON.parse(readFileSync(`${dir}/${f}`, "utf8"));
      if (d.path === path) return { file: `${dir}/${f}`, d };
    }
  }
  return null;
}

function bag(ws: string[]) {
  const m = new Map<string, number>();
  for (const w of ws) m.set(w, (m.get(w) ?? 0) + 1);
  return m;
}
function minus(a: Map<string, number>, b: Map<string, number>) {
  const out: string[] = [];
  for (const [w, n] of a) for (let i = 0; i < n - (b.get(w) ?? 0); i++) out.push(w);
  return out;
}

async function main() {
  const paths = process.argv.slice(2);
  const report: Record<string, unknown>[] = [];
  for (const path of paths) {
    const res = await fetch(BASE + path, { headers: { "user-agent": UA }, redirect: "manual" });
    const status = res.status;
    const body = status === 200 ? await res.text() : "";
    const $ = cheerio.load(body);
    const live = {
      status,
      location: res.headers.get("location") ?? undefined,
      title: norm($("head title").first().text()),
      description: $('meta[name="description"]').attr("content") ?? "",
      canonical: $('link[rel="canonical"]').attr("href") ?? "",
      modified: $('meta[property="article:modified_time"]').attr("content") ?? $('meta[property="og:updated_time"]').attr("content") ?? "",
      h1: norm($("h1").first().text()),
    };
    const root = $("article.post_item_single").first();
    root.find("script, style, noscript, footer.mms_ft, nav").remove();
    const liveWords = words(cheerio.load((root.html() ?? "").replace(/<[^>]+>/g, " ")).root().text());
    const s = stored(path);
    const row: Record<string, unknown> = { path, live: { ...live, words: liveWords.length } };
    if (!s) row.stored = null;
    else {
      const d = s.d;
      const html = d.sections.map((x: { html: string }) => x.html).join(" ");
      const storedWords = words(cheerio.load(html.replace(/<[^>]+>/g, " ")).root().text());
      const lb = bag(liveWords), sb = bag(storedWords);
      const onlyLive = minus(lb, sb), onlyStored = minus(sb, lb);
      row.stored = { file: s.file, modified: d.modified, words: storedWords.length, title: d.seo.title, description: d.seo.description, h1: d.h1 };
      row.diff = {
        title: live.title !== d.seo.title ? { live: live.title, stored: d.seo.title } : undefined,
        description: live.description !== d.seo.description ? { live: live.description, stored: d.seo.description } : undefined,
        h1: live.h1 && live.h1 !== d.h1 ? { live: live.h1, stored: d.h1 } : undefined,
        modifiedChanged: live.modified && d.modified && live.modified.slice(0, 19) !== String(d.modified).slice(0, 19) ? { live: live.modified, stored: d.modified } : undefined,
        onlyLive: onlyLive.length,
        onlyStored: onlyStored.length,
        onlyLiveSample: onlyLive.slice(0, 40).join(" "),
        onlyStoredSample: onlyStored.slice(0, 40).join(" "),
      };
    }
    report.push(row);
    const df = row.diff as Record<string, unknown> | undefined;
    console.log(
      `${path} · live ${status}${live.location ? ` → ${live.location}` : ""} · ${df ? `title ${df.title ? "DIFF" : "same"} · meta ${df.description ? "DIFF" : "same"} · h1 ${df.h1 ? "DIFF" : "same"} · modified ${df.modifiedChanged ? "CHANGED" : "same"} · words only-live ${df.onlyLive} / only-stored ${df.onlyStored}` : "no stored copy"}`,
    );
    await sleep(400);
  }
  const out = "baseline/live-check.json";
  const prev = existsSync(out) ? (JSON.parse(readFileSync(out, "utf8")) as Record<string, unknown>) : {};
  for (const r of report) prev[r.path as string] = { ...r, checked: new Date().toISOString() };
  writeFileSync(out, JSON.stringify(prev, null, 1));
}
main();
