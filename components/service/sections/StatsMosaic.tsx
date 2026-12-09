import "server-only";
import type { StatsMosaic as Mosaic } from "@/lib/liveSections";
import { responsiveLive } from "@/lib/render";
import { SECTION } from "@/components/service/sections/ui";

/** A leading glyph in a live eyebrow ("🎨 All Styles", "✓ Verified Studio") becomes the icon it was standing in for. */
const splitIcon = (s: string) => {
  const m = s.match(/^([\p{Extended_Pictographic}☀-➿✓✔★☆∞]+)\s*(.+)$/u);
  return m ? { icon: m[1], text: m[2] } : { icon: "", text: s };
};

/**
 * The trust mosaic under the hero (owner's design review, 2026-11-24): stat tiles in the proof band's type, the live
 * promise card beside them, and the stills as a drifting wall that stops for reduced motion, exactly as the client
 * logo marquee does. Every value, label and word is the live text; the only thing dropped is the counter badge that
 * printed a second copy of each value ("1K" beside "1000+"), which the owner approved on 2026-11-25.
 */
export function StatsMosaic({ m, dark, label }: { m: Mosaic; dark?: boolean; label: string }) {
  const rule = dark ? "border-white/25" : "border-ink";
  const wall = m.images.length ? responsiveLive(m.images.join(""), "(min-width: 1024px) 260px, 180px") : "";
  return (
    <section data-block="live" data-live={label} className={dark ? "stage" : "bg-white text-ink"}>
      <div className={SECTION}>
        <div className={m.extraHtml.length ? "grid gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-16" : ""}>
          {m.extraHtml.length > 0 && (
            // `leftovers()` hands back the contents of each block without its tag, so the type is set here rather
            // than on live markup: first line as the eyebrow, second as the statement, the rest as body.
            <div className={`self-start rounded-[20px] border-2 p-7 ${dark ? "border-white/25 text-white" : "border-ink"}`}>
              {m.extraHtml.map((h, i) => (
                <p
                  key={h}
                  className={
                    i === 0
                      ? `font-[family-name:var(--font-display)] text-[15px] font-bold ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`
                      : i === 1
                        ? "mt-3 font-[family-name:var(--font-display)] text-[clamp(26px,2.4vw,34px)] font-black leading-[1.05] tracking-[-0.03em]"
                        : `mt-4 text-[16px] leading-relaxed [&_strong]:mt-1 [&_strong]:inline-block ${dark ? "text-on-stage-muted [&_strong]:text-white" : "text-ink-2 [&_strong]:text-ink"}`
                  }
                  dangerouslySetInnerHTML={{ __html: h }}
                />
              ))}
            </div>
          )}
          {/* One rule under the whole row rather than per-tile borders, which never line up once the column count
              changes between 2 and 3. */}
          <dl className={`grid grid-cols-2 gap-x-8 gap-y-9 border-t-2 pt-9 md:grid-cols-3 ${rule}`}>
            {m.tiles.map((t) => {
              const eye = t.eyebrow ? splitIcon(t.eyebrow) : null;
              return (
                <div key={`${t.value}${t.label}`} className="flex min-w-0 flex-col">
                  {eye && (
                    <p className={`flex items-center gap-2 font-[family-name:var(--font-display)] text-[14px] font-bold ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>
                      {eye.icon && (
                        <span aria-hidden className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[13px] ${dark ? "bg-white/10" : "bg-[rgb(255_242_89/0.45)]"}`}>
                          {eye.icon}
                        </span>
                      )}
                      {eye.text}
                    </p>
                  )}
                  {t.stars ? (
                    <p aria-hidden className={`mt-2 text-[15px] tracking-[2px] ${dark ? "text-[var(--color-lemon)]" : "text-star"}`}>{"★".repeat(t.stars)}</p>
                  ) : null}
                  <dd className={`mt-2 font-[family-name:var(--font-display)] text-[clamp(30px,3.4vw,46px)] font-black leading-none tracking-[-0.04em] tabular-nums ${dark ? "text-white" : ""}`}>{t.value}</dd>
                  <dt className={`mt-2 text-[15px] lg:text-[16px] ${dark ? "text-on-stage-muted" : "text-ink-2"}`}>{t.label}</dt>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
      {wall && (
        <div className="group overflow-hidden border-y-2 border-ink/10 py-5">
          <div
            aria-hidden
            // Reduced motion stops the drift but keeps the single row: wrapping ten stills would turn a 190px band
            // into a 2,400px column on a phone.
            className="live-wall flex w-max animate-[marquee_80s_linear_infinite] items-center gap-4 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
            dangerouslySetInnerHTML={{ __html: wall }}
          />
        </div>
      )}
    </section>
  );
}
