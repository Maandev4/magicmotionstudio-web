import Link from "next/link";
import type { Doc } from "@/lib/content";
import { tier, usd } from "@/lib/pricing";
import { money, PRICE_INDEX_EMBED, PRICE_INDEX_PATH, priceIndex } from "@/lib/priceIndex";
import { PriceChart, ShareChart } from "@/components/price-index/Charts";
import { CopyBox } from "@/components/price-index/CopyBox";

const SITE = "https://magicmotionstudio.com";
export const PRICE_INDEX_NAME = "Magic Motion Studio Explainer Video Price Index 2027";
export const SHARE_TITLE = "Do US studios show their prices?";

const H2 = "!text-[clamp(28px,3vw,40px)]";
const P = "mt-4 max-w-[68ch] text-[18px] leading-relaxed text-ink-2";

/**
 * /explainer-video-price-index-2027/ (owner 2026-12-26). Numbers come only from price-index/data.csv (lib/priceIndex),
 * our own prices only from content/pricing.json. No other studio is named, linked or priced individually.
 */
export function PriceIndexPage({ doc }: { doc: Doc }) {
  const d = priceIndex();
  const url = `${SITE}${PRICE_INDEX_PATH}`;
  const low = usd(tier("launch").price);
  const high = usd(tier("premium").price);
  const tiles = [
    { v: `${d.nonePct}%`, l: `show no price (${d.none} of ${d.total})` },
    { v: `${d.publishedPct}%`, l: `publish real prices (${d.published} of ${d.total})` },
    { v: `${d.partialPct}%`, l: `show partial prices (${d.partial} of ${d.total})` },
    { v: money(d.median), l: `median starting price for a 60-second video (among the ${d.published} that publish)` },
    { v: `${money(d.min)} to ${money(d.max)}`, l: "range of starting prices" },
  ];
  const iframe = `<iframe src="${SITE}${PRICE_INDEX_EMBED}" title="${SHARE_TITLE}" width="100%" height="300" style="border:0;max-width:640px" loading="lazy"></iframe>\n<p><a href="${url}">Source: ${PRICE_INDEX_NAME}</a></p>`;
  const cite = `Source: ${PRICE_INDEX_NAME}, ${url}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: doc.h1,
        description: doc.seo.description,
        datePublished: doc.date,
        dateModified: doc.modified,
        mainEntityOfPage: url,
        author: { "@id": `${SITE}/#organization` },
        publisher: { "@id": `${SITE}/#organization` },
      },
      {
        "@type": "Dataset",
        "@id": `${url}#dataset`,
        name: PRICE_INDEX_NAME,
        description: `Whether ${d.total} US explainer video studio websites show a price, checked ${d.checkedRange}, and the published 60-second starting prices of the ${d.published} that do.`,
        temporalCoverage: d.temporal,
        creator: { "@id": `${SITE}/#organization` },
        url,
        isAccessibleForFree: true,
        variableMeasured: ["Price shown (none, published, partial)", "Published starting price for a 60-second video (USD)"],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="stage stage-glow relative isolate -mt-[84px] overflow-hidden pb-14 pt-[128px] text-white [--gx:20%] [--gy:10%] lg:pb-20 lg:pt-[148px]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <p className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.09em] text-[var(--color-lemon)]">
            Research
          </p>
          <h1 className="mt-5 max-w-[22ch] text-white [text-wrap:balance]" style={{ fontSize: "clamp(38px, 4.8vw, 66px)", lineHeight: 1.06, letterSpacing: "-0.03em" }}>
            {doc.h1}
          </h1>
          <p className="mt-6 max-w-[60ch] text-[19px] leading-relaxed text-white/80">
            We checked the websites of {d.total} US explainer video studios in {d.checkedMonth}. Most do not show a price. Here is what we found.
          </p>
        </div>
      </section>

      <section aria-label="Key numbers" className="bg-white text-ink">
        <dl className="mx-auto grid max-w-[1200px] gap-px bg-line px-0 sm:grid-cols-2 lg:grid-cols-5">
          {tiles.map((t) => (
            <div key={t.l} className="flex flex-col-reverse bg-white px-6 py-8">
              <dt className="mt-2 text-[15px] leading-snug text-muted">{t.l}</dt>
              <dd className="font-[family-name:var(--font-display)] text-[clamp(30px,3vw,44px)] font-black leading-none tracking-[-0.04em] tabular-nums">{t.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-label="Charts" className="bg-panel text-ink">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-14 sm:px-8 lg:grid-cols-2 lg:py-16">
          <div className="rounded-[22px] bg-white p-6 sm:p-8">
            <ShareChart d={d} title={SHARE_TITLE} />
          </div>
          <div className="rounded-[22px] bg-white p-6 sm:p-8">
            <PriceChart d={d} title={`Published starting prices for a 60-second video (${d.published} studios)`} />
            <p className="mt-3 text-[14px] text-muted">Studios are not named. Lowest to highest.</p>
          </div>
        </div>
      </section>

      <article className="bg-white text-ink">
        <div className="mx-auto max-w-[860px] px-4 py-14 sm:px-8 lg:py-20">
          <h2 className={H2}>What we found</h2>
          <p className={P}>
            Out of {d.total} US studios, {d.none} show no price at all. That is {d.nonePct}%. You have to fill in a form or book a call to find out what a video costs.
          </p>
          <p className={P}>
            Only {d.published} studios ({d.publishedPct}%) publish a real price for a set length. Another {d.partial} ({d.partialPct}%) show something, like price tiers that are not tied to a video length, or a price in another currency.
          </p>
          <p className={P}>
            Among the {d.published} that publish, the median starting price for a 60-second video is {money(d.median)}. The lowest is {money(d.min)} and the highest is {money(d.max)}.
          </p>

          <h2 className={`${H2} mt-14`}>What drives the price</h2>
          <ul className={`${P} list-disc pl-6`}>
            <li><strong>Script.</strong> A studio that writes the script for you charges more than one that animates your script.</li>
            <li><strong>Style.</strong> Simple motion graphics cost less than custom characters, and custom characters cost less than anime-style or 3D.</li>
            <li><strong>Length.</strong> Most studios price by length, so a longer video costs more.</li>
            <li><strong>Extras.</strong> Source files, caption files and social cutdowns are included by some studios and charged extra by others.</li>
          </ul>

          <h2 className={`${H2} mt-14`}>How to get a fair price</h2>
          <ul className={`${P} list-disc pl-6`}>
            <li>Ask for a fixed price in writing before work starts.</li>
            <li>Ask if source files are included. If not, ask what they cost.</li>
            <li>A price under $1,000 for a 60-second video usually means a template, not custom work.</li>
          </ul>

          <h2 className={`${H2} mt-14`}>Where Magic Motion Studio fits</h2>
          <p className={P}>
            We publish our prices. A custom 2D explainer costs {low} to {high}. We send a fixed price within 1 business day, and source files and caption files come with every plan. See the full breakdown in our{" "}
            <Link href="/animation-video-cost/" className="font-semibold underline underline-offset-4">animation video cost guide</Link>.
          </p>

          <h2 className={`${H2} mt-14`}>Methodology</h2>
          <ul className={`${P} list-disc pl-6`}>
            <li>We checked {d.total} US-based studio websites from {d.checkedRange}.</li>
            <li>&quot;Publishes&quot; means a clear price for a set length.</li>
            <li>&quot;Partial&quot; means price tiers not tied to a length.</li>
            <li>Studios with sites that did not work, or with no animation service, were left out.</li>
            <li>Studios outside the US were excluded.</li>
            <li>Our own studio is not counted in the {d.total}.</li>
          </ul>

          <h2 className={`${H2} mt-14`}>Cite this data</h2>
          <p className={P}>You are welcome to use these numbers. Please credit us with a link:</p>
          <CopyBox label="Citation" text={cite} />

          <h2 className={`${H2} mt-14`}>Embed this chart</h2>
          <p className={P}>Copy this code to show the chart on your site. It includes a credit link back to this page.</p>
          <CopyBox label="Embed code" text={iframe} />
        </div>
      </article>
    </>
  );
}
