import "server-only";
import type { TileCards as T } from "@/lib/liveSections";
import { Prose } from "@/components/service/sections/GuideSection";
import { ClampText } from "@/components/service/sections/Mobile";
import { Scroller } from "@/components/service/Scroller";

/**
 * Groups of short tiles in the site's card language: figures as stat cards (the proof band's type), years as a
 * timeline, anything else as cards with a title, a sub line and a sentence. Generic: any live section built from
 * repeated two-to-four-line tiles.
 */
function grid({ children }: { children: React.ReactNode }) {
  return <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{children}</ul>;
}

export function TileCardsBlock({ t, dark, carousel, more }: { t: T; dark?: boolean; more?: boolean; /** Tiles in the carousel the process uses (owner 2026-12-02, 3D page). */ carousel?: boolean }) {
  const Wrap = carousel ? ({ children }: { children: React.ReactNode }) => <div className="mt-12 [&_ul]:[contain:paint]"><Scroller label="Cards">{children}</Scroller></div> : grid;
  const card = `rounded-[24px] border-2 p-6 ${dark ? "border-white/20 bg-white/[0.04]" : "border-line-2 bg-white"}`;
  const strong = dark ? "text-white" : "text-ink";
  const soft = dark ? "text-white/75" : "text-ink-2";
  const html = (x: string, cls: string) => <span className={cls} dangerouslySetInnerHTML={{ __html: x }} />;
  return (
    <>
      <Prose items={t.proseHtml} dark={dark} more={more} />
      {t.linkCards.length > 0 && (
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {t.linkCards.map((c) => (
            <li key={c.h3} className={`${card} flex flex-col lg:p-8`}>
              <h3 className={`!text-[clamp(20px,2vw,24px)] !font-black !leading-[1.2] !tracking-[-0.015em] ${strong}`}>{c.h3}</h3>
              {html(c.bodyHtml, `mt-3 block text-[16px] leading-relaxed ${soft}`)}
              {c.link && (
                <a href={c.link.href} className={`mt-5 inline-flex min-h-11 items-center self-start font-[family-name:var(--font-display)] font-bold underline underline-offset-4 ${dark ? "text-[var(--color-lemon)]" : "text-ink hover:text-pink-ink"}`}>
                  {c.link.text}
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
      {t.groups.map((g, gi) => {
        // A titled group (SF / DC heritage milestones): its H3 and paragraph, then the tiles as a compact list.
        if (g.title)
          return (
            <div key={gi} className={`${card} mt-12 lg:p-10`}>
              <h3 className={`!text-[clamp(20px,2vw,24px)] !font-black !leading-[1.2] !tracking-[-0.015em] ${strong}`}>{g.title}</h3>
              {g.introHtml && html(g.introHtml, `mt-3 block max-w-[68ch] text-[16px] leading-relaxed ${soft}`)}
              <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                {g.tiles.map((x, i) => (
                  <li key={i} className={`border-l-4 border-[var(--color-lemon)] pl-4`}>
                    {html(x.lines[0], `block font-[family-name:var(--font-display)] text-[17px] font-bold leading-snug ${strong}`)}
                    {x.lines.slice(1).map((l, j) => <span key={j}>{html(l, `mt-1 block text-[15px] leading-relaxed ${soft}`)}</span>)}
                  </li>
                ))}
              </ul>
            </div>
          );
        if (g.kind === "timeline")
          return (
            <ol key={gi} className={`mt-12 grid gap-5 sm:grid-cols-2 ${g.tiles.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {g.tiles.map((x, i) => (
                <li key={i} className={`${card} relative`}>
                  {html(x.lines[0], `inline-block rounded-full bg-[var(--color-lemon)] px-3 py-1 font-[family-name:var(--font-display)] text-[15px] font-black text-ink`)}
                  {x.lines[1] && html(x.lines[1], `mt-4 block font-[family-name:var(--font-display)] text-[19px] font-bold leading-tight ${strong}`)}
                  {x.lines.slice(2).map((l, j) => <span key={j}>{html(l, `mt-2 block text-[15px] leading-relaxed ${soft}`)}</span>)}
                </li>
              ))}
            </ol>
          );
        if (g.kind === "bars")
          return (
            <ul key={gi} className={`${card} mt-12 flex flex-col gap-6 lg:p-8`}>
              {g.tiles.map((x, i) => {
                const m = x.lines[0].match(/^<span>([^<]+)<\/span>\s*<span>(\d{1,3})%<\/span>$/);
                const name = m?.[1] ?? "";
                const pct = Number(m?.[2] ?? 0);
                return (
                  <li key={i}>
                    <p className="flex items-baseline justify-between gap-4">
                      <span className={`font-[family-name:var(--font-display)] text-[17px] font-bold ${strong}`} dangerouslySetInnerHTML={{ __html: name }} />
                      <span className={`font-[family-name:var(--font-display)] text-[22px] font-black tracking-[-0.02em] ${strong}`}>{pct}%</span>
                    </p>
                    <span aria-hidden className={`mt-2 block h-2.5 overflow-hidden rounded-full ${dark ? "bg-white/10" : "bg-panel"}`}>
                      <span className="block h-full rounded-full bg-[var(--color-lemon)]" style={{ width: `${pct}%` }} />
                    </span>
                    {x.lines.slice(1).map((l, j) => <span key={j}>{html(l, `mt-2 block text-[15px] leading-relaxed ${soft}`)}</span>)}
                  </li>
                );
              })}
            </ul>
          );
        if (g.kind === "stat")
          return (
            <dl key={gi} className={`mt-12 grid gap-5 sm:grid-cols-2 ${g.tiles.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {g.tiles.map((x, i) => (
                <div key={i} className={`${card} flex flex-col`}>
                  <dt className="order-2 mt-3">
                    {x.lines[1] && html(x.lines[1], `block font-[family-name:var(--font-display)] text-[17px] font-bold ${strong}`)}
                    {x.lines.length > 2 && (
                      // About three lines, then "Read more" (owner 2026-12-01): the why-us cards stay short.
                      <ClampText lines={3} lineHeight={24} dark={dark} className="mt-1.5">
                        {x.lines.slice(2).map((l, j) => <span key={j}>{html(l, `block text-[15px] leading-relaxed ${soft}`)}</span>)}
                      </ClampText>
                    )}
                  </dt>
                  <dd className={`order-1 font-[family-name:var(--font-display)] text-[clamp(40px,4vw,52px)] font-black leading-none tracking-[-0.03em] ${strong}`} dangerouslySetInnerHTML={{ __html: x.lines[0] }} />
                </div>
              ))}
            </dl>
          );
        return (
          <Wrap key={gi}>
            {g.tiles.map((x, i) => (
              <li key={i} className={`${card} ${carousel ? "w-[82vw] max-w-[360px] shrink-0 snap-start sm:w-[340px]" : ""}`}>
                {html(x.lines[0], `block font-[family-name:var(--font-display)] text-[20px] font-black leading-tight ${strong}`)}
                {/* "<span>2D</span>Limited…" lines (3D page, 2D vs 3D): a short label chip, then the text, never run together
                    as an uppercase subtitle (owner 2026-12-02). */}
                {/^\s*<span>[^<]{1,6}<\/span>/.test(x.lines[1] ?? "")
                  ? x.lines.slice(1).map((l, j) => (
                      <span key={`p${j}`}>{html(l, `mt-3 block rounded-[14px] p-3 text-[15px] leading-relaxed ${dark ? "bg-white/5 text-white/85" : "bg-panel text-ink"} [&>span:first-child]:mr-2 [&>span:first-child]:inline-block [&>span:first-child]:rounded-full [&>span:first-child]:px-2 [&>span:first-child]:py-0.5 [&>span:first-child]:text-[11px] [&>span:first-child]:font-bold [&>span:first-child]:uppercase [&>span:first-child]:tracking-[0.06em] ${j === 0 ? "[&>span:first-child]:bg-panel-2 [&>span:first-child]:text-ink" : "[&>span:first-child]:bg-[var(--color-lemon)] [&>span:first-child]:text-ink"}`)}</span>
                    ))
                  : x.lines[1] &&
                  (x.lines[1].includes("data-pair-label")
                    ? html(x.lines[1], `mt-3 block rounded-[14px] p-3 text-[14px] leading-relaxed ${dark ? "bg-white/5 text-white/85" : "bg-panel text-ink"} [&_[data-pair-label]]:mr-1 [&_[data-pair-label]]:rounded-full [&_[data-pair-label]]:px-2 [&_[data-pair-label]]:py-0.5 [&_[data-pair-label]]:text-[11px] [&_[data-pair-label]]:font-bold [&_[data-pair-label]]:uppercase [&_[data-pair-label]]:tracking-[0.06em] [&_[data-pair-label]]:bg-[var(--color-lemon)] [&_[data-pair-label]]:text-ink`)
                    : html(x.lines[1], `mt-1 block text-[14px] font-bold uppercase tracking-[0.06em] ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`))}
                {!/^\s*<span>[^<]{1,6}<\/span>/.test(x.lines[1] ?? "") && x.lines.slice(2).map((l, j) => <span key={j}>{html(l, `mt-3 block text-[15px] leading-relaxed ${soft}`)}</span>)}
              </li>
            ))}
          </Wrap>
        );
      })}
      {t.chips.map((c) => (
        <div key={c.label} className="mt-10">
          <p className={`font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.1em] ${dark ? "text-white/60" : "text-ink-2"}`}>{c.label}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {c.items.map((x) => (
              <li key={x} className={`rounded-full px-4 py-1.5 text-[15px] font-semibold ${dark ? "bg-white/10 text-white" : "bg-panel text-ink"}`}>{x}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
