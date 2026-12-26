import { money, PRICE_INDEX_PATH, priceIndex } from "@/lib/priceIndex";

export const dynamic = "force-static";

const SITE = "https://magicmotionstudio.com";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * /embed/price-index-chart/ (owner 2026-12-26): Chart 1 of the price index as a light, self-contained page for
 * other sites to iframe. No site chrome, no scripts, no external requests. noindex (meta + header).
 */
export function GET() {
  const d = priceIndex();
  const parts = [
    { label: "No price shown", n: d.none, pct: d.nonePct, color: "#0d0d1e" },
    { label: "Publishes real prices", n: d.published, pct: d.publishedPct, color: "#ffc42f" },
    { label: "Partial prices", n: d.partial, pct: d.partialPct, color: "#ff3da7" },
  ];
  let x = 0;
  const rects = parts
    .map((p) => {
      const w = (p.n / d.total) * 400;
      const r = `<rect x="${x.toFixed(2)}" y="0" width="${w.toFixed(2)}" height="44" fill="${p.color}"/>`;
      x += w;
      return r;
    })
    .join("");
  const legend = parts
    .map((p) => `<li><span class="sw" style="background:${p.color}"></span><b>${p.pct}%</b> ${esc(p.label.toLowerCase())} (${p.n} of ${d.total})</li>`)
    .join("");
  const aria = esc(parts.map((p) => `${p.label}: ${p.n} of ${d.total}`).join(", "));
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, follow"><link rel="canonical" href="${SITE}${PRICE_INDEX_PATH}">
<title>Do US studios show their prices? | Explainer Video Price Index 2027</title>
<style>
body{margin:0;font:16px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#0d0d1e;background:#fff}
.w{padding:16px;max-width:640px}h1{font-size:19px;margin:0 0 4px}p{margin:0;color:#55556a;font-size:14px}
svg{display:block;width:100%;height:auto;margin:14px 0 12px;border-radius:6px}
ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}li{display:flex;align-items:center;gap:8px}
.sw{width:14px;height:14px;border-radius:3px;flex:none}.src{margin-top:12px;font-size:13px}.src a{color:#0d0d1e}
</style></head><body><div class="w">
<h1>Do US studios show their prices?</h1>
<p>${d.total} US explainer video studio websites, checked ${esc(d.checkedRange)}. Median published 60-second starting price: ${money(d.median)}.</p>
<svg viewBox="0 0 400 44" role="img" aria-label="${aria}">${rects}</svg>
<ul>${legend}</ul>
<p class="src"><a href="${SITE}${PRICE_INDEX_PATH}" target="_blank" rel="noopener">Source: Magic Motion Studio Explainer Video Price Index 2027</a></p>
</div></body></html>`;
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, follow" },
  });
}
