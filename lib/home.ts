import "server-only";
import * as cheerio from "cheerio";
import { getDoc } from "@/lib/content";
import { isBlocked } from "@/lib/render";

// Build-time adapter: the live homepage copy (content/pages/home.json) → structured data for the bespoke homepage.
// Text is taken verbatim; only layout changes. Keep every heading, paragraph and internal link.

const t = (s: string) => s.replace(/\s+/g, " ").trim();

export type Card = { title: string; body: string; href?: string; cta?: string; icon?: string };
export type Stat = { value: string; label: string };
export type Faq = { q: string; a: string };
export type Review = { name: string; role: string; text: string };
export type Work = { title: string; href: string; img: string; alt: string };

export function getHome() {
  const doc = getDoc("/");
  if (!doc) throw new Error("content/pages/home.json missing");
  const $s = doc.sections.map((s) => cheerio.load(s.html, null, false));
  const find = (re: RegExp) => $s.find(($) => re.test($("h2").first().text())) ?? $s.find(($) => re.test($.root().text()));
  const h2Html = ($: cheerio.CheerioAPI) => $("h2").first().html() ?? "";

  // Hero sub + live CTAs (section 0).
  const heroSec = $s[0];
  const hero = {
    h1Html: doc.h1Html,
    sub: t(heroSec("p").first().text()),
    ctas: heroSec("a").toArray().map((a) => ({ href: heroSec(a).attr("href")!, label: t(heroSec(a).text()) })),
  };

  // Stats strip (section 1): value/label pairs.
  const stats$ = $s[1];
  const statsText = t(stats$.root().text());

  // Work (section with "work we're proud of").
  const w = find(/work/i)!;
  const work = {
    h2Html: h2Html(w),
    intro: w("p").first().html() ?? "",
    reel: w("iframe").attr("src") ?? "",
    reelTitle: w("iframe").attr("title") ?? "Showreel",
    items: w("a:has(img)")
      .toArray()
      .map((a) => {
        const $a = w(a);
        return { href: $a.attr("href")!, img: $a.find("img").attr("src")!, alt: $a.find("img").attr("alt") ?? "", title: t($a.parent().text()) || ($a.find("img").attr("alt") ?? "") } satisfies Work;
      }),
  };

  // Why us (section with "brands choose us").
  const y = find(/choose us/i)!;
  const why = {
    eyebrow: t(y("h2").first().prev().text()),
    h2Html: h2Html(y),
    intro: y("p").first().html() ?? "",
    stats: y("span + span")
      .toArray()
      .map((el) => ({ value: t(y(el).prev().text()), label: t(y(el).text()) }))
      .filter((s) => s.value.length < 12) satisfies Stat[],
    cta: { href: y("a").first().attr("href") ?? "/contact/", label: t(y("a").first().text()) },
    points: y("p")
      .slice(1)
      .toArray()
      .map((p) => ({ title: t(y(p).prev().text()), body: t(y(p).text()) }))
      .filter((p) => p.title && !/^\$|^\d/.test(p.title)) satisfies Card[],
  };

  // Process (4 steps).
  const pr = find(/steps|process/i)!;
  const process = {
    eyebrow: t(pr("h2").first().prev().text()),
    h2Html: h2Html(pr),
    intro: t(pr("h2").first().next("p").text()),
    steps: pr("p")
      .slice(1)
      .toArray()
      .map((p) => {
        const title = t(pr(p).prev().text());
        const n = t(pr(p).prev().prev().text());
        return { n, title, body: t(pr(p).text()) };
      })
      .filter((s) => /^\d\d$/.test(s.n)),
  };

  // Reviews.
  const rv = find(/clients say/i)!;
  const reviews = {
    eyebrow: t(rv("h2").first().prev().text()),
    h2Html: h2Html(rv),
    items: rv("article")
      .toArray()
      .map((a) => {
        const $a = rv(a);
        const names = $a.find("div > div > div").toArray().map((n) => t(rv(n).text())).filter(Boolean);
        return { name: names[0] ?? "", role: names[1] ?? "", text: t($a.find("p").text()) } satisfies Review;
      })
      .filter((r) => r.text),
  };

  // Industries.
  const ind = find(/industry/i)!;
  const industries = {
    eyebrow: t(ind("h2").first().parent().prev().text()),
    h2Html: h2Html(ind),
    intro: ind("h2").first().next("p").html() ?? "",
    items: ind("a")
      .toArray()
      .map((a) => {
        const $a = ind(a);
        return { href: $a.attr("href")!, icon: t($a.children("span").first().text()), title: t($a.children("div").first().text()), body: t($a.children("p").text()), cta: t($a.children("span").last().text()) } satisfies Card;
      }),
  };

  // FAQ.
  const fq = find(/know/i)!;
  const faq = {
    eyebrow: t(fq("h2").first().prev().text()),
    h2Html: h2Html(fq),
    items: fq("button")
      .toArray()
      .map((b) => ({ q: t(fq(b).text()), a: fq(b).next().html() ?? "" }) satisfies Faq),
  };

  // Closing CTA + blog.
  const cl = find(/start a/i)!;
  const closing = { h2Html: h2Html(cl), body: cl("p").first().html() ?? "", cta: { href: cl("a").attr("href") ?? "/contact/", label: t(cl("a").text()) } };
  const bl = find(/learn before/i)!;
  const blog = {
    eyebrow: t(bl("h2").first().parent().prev().text()),
    h2Html: h2Html(bl),
    all: { href: bl("h2").next("a").attr("href") ?? "/blogs/", label: t(bl("h2").next("a").text()) },
    items: bl("a:has(p)")
      .toArray()
      .map((a) => {
        const $a = bl(a);
        return { href: $a.attr("href")!, tag: t($a.children("div").first().text()), title: t($a.find("div > div").first().text()), body: t($a.find("p").text()), cta: t($a.find("span").last().text()) };
      }),
  };

  return { doc, hero, statsText, work, why, process, reviews, industries, faq, closing, blog };
}
