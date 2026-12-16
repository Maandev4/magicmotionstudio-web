import * as cheerio from "cheerio";
import { tier, usd } from "@/lib/pricing";

const LINK = "font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-pink-ink";
const BOX = "max-w-[780px] rounded-[16px] border border-line bg-panel px-5 py-4 sm:px-6";

/** `price: false` on our anime service pages, which show no dollar figures (owner 2026-12-16). */
const inner = (price = true) =>
  `<p class="font-[family-name:var(--font-display)] !text-[18px] font-bold text-ink !m-0">Need an animated video for your business?</p>` +
  `<p class="!mb-0 !mt-1 !text-[16px] leading-relaxed text-ink-2">${price ? `Custom explainers start at ${usd(tier("launch").price)}, fixed before work starts.` : "Custom explainers come at a fixed price, agreed before work starts."} See ` +
  `<a href="/explainer-video-pricing/" class="${LINK}">explainer video pricing</a> or our <a href="/2d-animation-studio/" class="${LINK}">2D animation studio</a>.</p>`;

/** Light box on general posts (owner 2026-12-16): one line to the pricing page and the 2D studio. Plain links, no JS. */
export const VideoBox = ({ price = true }: { price?: boolean }) => <div className={BOX} dangerouslySetInnerHTML={{ __html: inner(price) }} />;

/**
 * The same box placed inside one very long section, between two of its blocks, `share` of the way through it. Used when a
 * post keeps most of its text in a single section, so no section break falls near the first third.
 */
export function withVideoBox(html: string, share: number): string {
  const $ = cheerio.load(html, null, false);
  let node = $.root() as unknown as cheerio.Cheerio<never>;
  while (node.children().length === 1) node = node.children() as unknown as cheerio.Cheerio<never>;
  const kids = node.children().toArray();
  const total = node.text().length;
  let acc = 0;
  const at = kids.findIndex((k) => (acc += $(k).text().length) >= total * share);
  if (at < 0 || at >= kids.length - 1) return html;
  $(kids[at]).after(`<aside data-block="added" aria-label="Animated video for your business" class="my-8 ${BOX}">${inner()}</aside>`);
  return $.html();
}
