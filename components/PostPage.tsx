import Image from "next/image";
import Link from "next/link";
import * as cheerio from "cheerio";
import type { Doc } from "@/lib/content";
import { allDocs } from "@/lib/content";
import { liveHtml } from "@/lib/render";
import { QuotePanel } from "@/components/QuotePanel";
import site from "@/content/site.json";

// Owner decision 2026-11-02: these posts keep their prices as labeled industry education, with an anime quote CTA.
const ANIME_PRICE_POSTS = ["/how-much-does-anime-animation-cost/", "/anime-animation-studio-pricing-breakdown/", "/vtuber-animation-cost/"];

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

// Blog post template: title → meta (published, updated, read time, author) → TOC → prose with an inline CTA at ~40% → related → CTA.
export function PostPage({ doc }: { doc: Doc }) {
  const html = doc.sections.map((s) => liveHtml(s.html));
  const words = cheerio.load(html.join(" ")).root().text().split(/\s+/).length;
  const toc = html.flatMap((h) =>
    cheerio
      .load(h, null, false)("h2")
      .toArray()
      .map((e) => cheerio.load(e, null, false).root().text().replace(/\s+/g, " ").trim()),
  );
  const anime = /anime|vtuber|manga/.test(doc.path);
  const priceEducation = ANIME_PRICE_POSTS.includes(doc.path);
  const cut = Math.max(1, Math.round(html.length * 0.4));
  const related = [...allDocs().values()].filter((d) => d.type === "post" && d.path !== doc.path && d.categories.some((c) => doc.categories.includes(c))).slice(0, 3);
  const Cta = () => (
    <aside className="not-prose my-12 rounded-[24px] border border-line bg-yellow-tint p-6 sm:p-8">
      <p className="text-xl font-semibold">{anime ? "Planning an anime project?" : "Need an explainer video?"}</p>
      <p className="mt-2 text-muted">{anime ? "Tell us your idea and runtime. We reply within 1 business day (US hours)." : "Plans start at $2,500. Fixed price, 3–4 week delivery."}</p>
      <a href="#book" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-semibold text-paper">
        {anime ? "Get a custom anime quote" : "Get a price in 24h"}
      </a>
    </aside>
  );
  return (
    <article>
      <header className="mx-auto max-w-[1100px] px-4 pt-6 sm:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-faint">
          <Link href="/" className="hover:text-ink">Home</Link> <span aria-hidden>›</span>{" "}
          <Link href="/blogs/" className="hover:text-ink">Blog</Link> <span aria-hidden>›</span> <span className="text-ink-2">{doc.h1}</span>
        </nav>
        <p className="mt-6 text-[13px] font-medium uppercase tracking-[0.08em] text-pink-ink">{doc.categories.filter((c) => c !== "uncategorized").join(" · ") || "Guide"}</p>
        <h1 className="mt-3 max-w-[24ch] text-[clamp(36px,4.6vw,66px)] font-semibold leading-[1.02] tracking-[-0.035em]">{doc.h1}</h1>
        <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          <span>By Magic Motion Studio</span>
          <span aria-hidden>·</span>
          <time dateTime={doc.date}>Published {fmt(doc.date)}</time>
          <span aria-hidden>·</span>
          <time dateTime={doc.modified}>Updated {fmt(doc.modified)}</time>
          <span aria-hidden>·</span>
          <span>{Math.max(1, Math.round(words / 230))} min read</span>
        </p>
        {priceEducation && (
          <p className="mt-6 rounded-2xl border border-line bg-panel px-5 py-4 text-sm text-ink-2">
            <strong>Typical industry ranges.</strong> Figures on this page describe the wider animation market, not a Magic Motion Studio quote. For your project, get a custom anime quote.
          </p>
        )}
        {doc.featuredImage?.src.startsWith("/blog/") && (
          <Image src={doc.featuredImage.src} alt={doc.featuredImage.alt} width={1600} height={900} priority sizes="(min-width: 1100px) 1036px, 100vw" className="mt-8 w-full rounded-[20px]" />
        )}
      </header>
      <div className="mx-auto grid max-w-[1100px] grid-cols-[minmax(0,1fr)] gap-12 px-4 pt-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="cs-live post-body min-w-0 max-w-[72ch]">
          {html.map((h, i) => (
            <div key={i}>
              {i === cut && <Cta />}
              <div dangerouslySetInnerHTML={{ __html: h }} />
            </div>
          ))}
        </div>
        {toc.length > 2 && (
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-28 rounded-2xl border border-line p-5 text-sm">
              <p className="font-semibold">On this page</p>
              <ol className="mt-3 flex flex-col gap-2 text-muted">
                {toc.slice(0, 12).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            </div>
          </nav>
        )}
      </div>
      {related.length > 0 && (
        <section className="mx-auto max-w-[1100px] px-4 pt-20 sm:px-8">
          <h2 className="text-[clamp(26px,2.6vw,36px)] font-semibold tracking-[-0.03em]">Keep reading</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.path}>
                <Link href={r.path} className="flex h-full flex-col gap-2 rounded-[20px] border border-line p-6 hover:border-ink">
                  <span className="font-semibold leading-snug">{r.h1}</span>
                  <span className="mt-auto text-sm font-semibold text-pink-ink">Read article →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section id="book" className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-8">
        <div className="glow-center rounded-[32px] border border-line px-5 py-14 sm:p-16">
          <h2 className="text-center text-[clamp(32px,3.6vw,52px)] font-semibold tracking-[-0.04em]">
            {anime ? "Get a custom anime quote." : "Get your price in 24 hours."}
          </h2>
          <QuotePanel calendly={site.calendly} preselect={anime ? "Anime" : "Explainer"} />
        </div>
      </section>
    </article>
  );
}
