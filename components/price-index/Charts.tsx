import { money, type priceIndex } from "@/lib/priceIndex";

type Idx = ReturnType<typeof priceIndex>;

/** Shared colours: ink for "no price", lemon for "publishes", pink for "partial". Plain SVG, no client JS. */
export const SHARE_COLORS = { none: "#0d0d1e", published: "#ffc42f", partial: "#ff3da7" };

/** Chart 1: "Do US studios show their prices?" as one 100% stacked bar plus a labelled legend (reads well at 390px). */
export function ShareChart({ d, title }: { d: Idx; title: string }) {
  const parts = [
    { key: "none", label: "No price shown", n: d.none, pct: d.nonePct, color: SHARE_COLORS.none },
    { key: "published", label: "Publishes real prices", n: d.published, pct: d.publishedPct, color: SHARE_COLORS.published },
    { key: "partial", label: "Partial prices", n: d.partial, pct: d.partialPct, color: SHARE_COLORS.partial },
  ];
  let x = 0;
  return (
    <figure className="m-0">
      <figcaption className="font-[family-name:var(--font-display)] text-[20px] font-bold text-ink">{title}</figcaption>
      <svg viewBox="0 0 400 44" role="img" aria-label={parts.map((p) => `${p.label}: ${p.n} of ${d.total}`).join(", ")} className="mt-4 block h-auto w-full">
        {parts.map((p) => {
          const w = (p.n / d.total) * 400;
          const r = <rect key={p.key} x={x} y={0} width={w} height={44} fill={p.color} />;
          x += w;
          return r;
        })}
      </svg>
      <ul className="mt-4 grid gap-2 sm:grid-cols-3">
        {parts.map((p) => (
          <li key={p.key} className="flex items-center gap-2 text-[16px] text-ink">
            <span aria-hidden className="inline-block size-4 shrink-0 rounded-[4px]" style={{ background: p.color }} />
            <span>
              <strong>{p.pct}%</strong> {p.label.toLowerCase()} ({p.n} of {d.total})
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** Chart 2: the published 60-second starting prices, anonymous (Studio A to H), low to high. Horizontal bars. */
export function PriceChart({ d, title }: { d: Idx; title: string }) {
  const rowH = 34;
  const labelW = 86;
  const valueW = 74;
  const W = 400;
  const barMax = W - labelW - valueW;
  const H = d.prices.length * rowH + 24;
  const mx = labelW + (d.median / d.max) * barMax;
  return (
    <figure className="m-0">
      <figcaption className="font-[family-name:var(--font-display)] text-[20px] font-bold text-ink">{title}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={d.prices.map((p) => `${p.label}: ${money(p.price)}`).join(", ")} className="mt-4 block h-auto w-full">
        {d.prices.map((p, i) => {
          const w = Math.max(3, (p.price / d.max) * barMax);
          const y = i * rowH;
          return (
            <g key={p.label}>
              <text x={0} y={y + rowH / 2 + 5} fontSize="14" fill="#3a3a4a">
                {p.label}
              </text>
              <rect x={labelW} y={y + 6} width={w} height={rowH - 12} rx={4} fill="#0d0d1e" />
              <text x={labelW + w + 6} y={y + rowH / 2 + 5} fontSize="14" fontWeight="700" fill="#0d0d1e">
                {money(p.price)}
              </text>
            </g>
          );
        })}
        <line x1={mx} x2={mx} y1={0} y2={H - 20} stroke="#ff3da7" strokeWidth={2} strokeDasharray="4 4" />
        <text x={mx} y={H - 4} fontSize="13" fontWeight="700" fill="#c0157c" textAnchor="middle">
          Median {money(d.median)}
        </text>
      </svg>
    </figure>
  );
}
