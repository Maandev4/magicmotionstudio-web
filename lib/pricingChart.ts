import { priceFor, pricing, tiers, upfrontPct, usd } from "@/lib/pricing";

/**
 * "2027 Explainer Video Pricing" chart (seo-ctr-dec17): a self-contained SVG for /explainer-video-pricing/ and its
 * embed code. Every number is read from content/pricing.json via lib/pricing.ts; nothing is typed in here.
 */
export const CHART_TITLE = "2027 Explainer Video Pricing";
export const CHART_URL = "https://magicmotionstudio.com/explainer-video-pricing/";

const INK = "#0d0d1e";
const INK2 = "#3a3840";
const PINK = "#c2127e";
const LEMON = "#fff259";
const LINE = "#e8e8ee";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function chartRows() {
  return tiers.map((t) => ({ id: t.id, name: t.name, d2: priceFor(t.id, pricing.baseSeconds, "2d"), motion: priceFor(t.id, pricing.baseSeconds, "motion") }));
}

export function chartFootnote() {
  const x = pricing.extraLength;
  return `Prices for a ${pricing.baseSeconds}-second video. +${usd(x.price)} per extra ${x.perSeconds} sec. ${upfrontPct} off paid upfront.`;
}

/** The footnote split into short lines for the SVG. */
function chartNotes() {
  const x = pricing.extraLength;
  return [`Prices for a ${pricing.baseSeconds}-second video.`, `+${usd(x.price)} per extra ${x.perSeconds} sec · ${upfrontPct} off paid upfront.`];
}

/** The chart as one SVG string (viewBox only, so it scales to any width). */
export function pricingChartSvg({ id = "mms-price-chart" }: { id?: string } = {}) {
  const rows = chartRows();
  const max = Math.max(...rows.map((r) => r.d2));
  const W = 440;
  const left = 140;
  const right = 84;
  const barW = W - left - right;
  const top = 104;
  const bar = 24;
  const gap = 6;
  const group = bar * 2 + gap + 26;
  const H = top + rows.length * group + 66;
  const w = (n: number) => Math.round((n / max) * barW);
  const body = rows
    .map((r, i) => {
      const y = top + i * group;
      return [
        `<text x="0" y="${y + bar + gap / 2 + 7}" font-size="20" font-weight="700" fill="${INK}">${esc(r.name)}</text>`,
        `<rect x="${left}" y="${y}" width="${w(r.d2)}" height="${bar}" rx="5" fill="${PINK}"/>`,
        `<text x="${left + w(r.d2) + 8}" y="${y + 18}" font-size="19" font-weight="700" fill="${INK}">${usd(r.d2)}</text>`,
        `<rect x="${left}" y="${y + bar + gap}" width="${w(r.motion)}" height="${bar}" rx="5" fill="${LEMON}" stroke="${INK}" stroke-width="1"/>`,
        `<text x="${left + w(r.motion) + 8}" y="${y + bar + gap + 18}" font-size="19" font-weight="700" fill="${INK}">${usd(r.motion)}</text>`,
      ].join("");
    })
    .join("");
  const legY = 66;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-labelledby="${id}-t ${id}-d" style="display:block;max-width:100%;height:auto;font-family:system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif">` +
    `<title id="${id}-t">${CHART_TITLE}</title>` +
    `<desc id="${id}-d">${esc(rows.map((r) => `${r.name}: ${usd(r.d2)} 2D character, ${usd(r.motion)} motion graphics`).join("; "))}. ${esc(chartFootnote())}</desc>` +
    `<rect width="${W}" height="${H}" rx="16" fill="#fff"/>` +
    `<text x="0" y="30" font-size="27" font-weight="800" fill="${INK}">${CHART_TITLE}</text>` +
    `<rect x="0" y="${legY - 13}" width="16" height="16" rx="3" fill="${PINK}"/><text x="22" y="${legY}" font-size="17" fill="${INK2}">2D character</text>` +
    `<rect x="146" y="${legY - 13}" width="16" height="16" rx="3" fill="${LEMON}" stroke="${INK}" stroke-width="1"/><text x="168" y="${legY}" font-size="17" fill="${INK2}">Motion graphics</text>` +
    `<line x1="${left}" y1="${top - 12}" x2="${left}" y2="${top + rows.length * group - 24}" stroke="${LINE}" stroke-width="2"/>` +
    body +
    chartNotes()
      .map((t, i) => `<text x="0" y="${H - 52 + i * 20}" font-size="15" fill="${INK2}">${esc(t)}</text>`)
      .join("") +
    `<text x="0" y="${H - 8}" font-size="15" font-weight="700" fill="${PINK}">Source: Magic Motion Studio, New York</text>` +
    `</svg>`
  );
}

/** Embed code: the SVG plus a credit link back to the pricing page. */
export function pricingChartEmbed() {
  return `<figure style="margin:0;max-width:520px">${pricingChartSvg({ id: "mms-price-chart-embed" })}<figcaption style="font:13px/1.5 system-ui,sans-serif;margin-top:6px">Source: <a href="${CHART_URL}">${CHART_TITLE}, Magic Motion Studio</a></figcaption></figure>`;
}
