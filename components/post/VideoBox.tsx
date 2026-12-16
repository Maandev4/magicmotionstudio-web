import * as cheerio from "cheerio";
import { startingPriceFor } from "@/lib/pricing";

const LINK = "font-semibold text-[var(--color-lemon)] underline decoration-2 underline-offset-4 hover:text-white";
const BOX = "rounded-[22px] bg-[#0d0d1e] px-6 py-6 text-white shadow-[0_18px_42px_rgb(13_13_30/0.2)] sm:px-7";

/** `price: false` on anime service pages, which show no dollar figures (owner 2026-12-16). */
const inner = (price = true, category?: string) => {
  const start = startingPriceFor(category);
  const priceLine = price
    ? `${start.summaryLine} See `
    : "Custom explainers come at a fixed price, agreed before work starts. See ";
  return (
    `<p class="font-[family-name:var(--font-display)] !text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--color-lemon)] !m-0">Magic Motion Studio</p>` +
    `<p class="font-[family-name:var(--font-display)] !text-[20px] font-black text-white !m-0 !mt-1.5">Need an animated video for your business?</p>` +
    `<p class="!mb-0 !mt-2 !text-[15.5px] leading-relaxed text-white/85">${priceLine}` +
    `<a href="/explainer-video-pricing/" class="${LINK}">explainer video pricing</a> or our <a href="/2d-animation-studio/" class="${LINK}">2D animation studio</a>.</p>` +
    `<p class="!mb-0 !mt-4"><a href="#book" class="inline-flex min-h-11 items-center rounded-full bg-[var(--color-lemon)] px-5 font-[family-name:var(--font-display)] text-[14px] font-bold !text-ink !no-underline transition hover:brightness-95">Get a price in 24h →</a></p>`
  );
};

/** High-contrast navy + yellow CTA box on general posts. Central starting price from lib/pricing.ts. */
export const VideoBox = ({ price = true, category }: { price?: boolean; category?: string }) => (
  <div className={BOX} dangerouslySetInnerHTML={{ __html: inner(price, category) }} />
);

/**
 * The same box placed inside one very long section, between two of its blocks, `share` of the way through it.
 */
export function withVideoBox(html: string, share: number, category?: string): string {
  const $ = cheerio.load(html, null, false);
  let node = $.root() as unknown as cheerio.Cheerio<never>;
  while (node.children().length === 1) node = node.children() as unknown as cheerio.Cheerio<never>;
  const kids = node.children().toArray();
  const total = node.text().length;
  let acc = 0;
  const at = kids.findIndex((k) => (acc += $(k).text().length) >= total * share);
  if (at < 0 || at >= kids.length - 1) return html;
  $(kids[at]).after(`<aside data-block="added" aria-label="Animated video for your business" class="my-8 ${BOX}">${inner(true, category)}</aside>`);
  return $.html();
}
