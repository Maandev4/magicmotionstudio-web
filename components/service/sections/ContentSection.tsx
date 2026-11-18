import { liveHtml } from "@/lib/render";
import { covers, type Block, type Head } from "@/lib/liveSections";
import { MobileMore } from "./Mobile";
import { WRAP, SECTION_LG as SECTION, EYEBROW, H2_LIVE as H2 } from "./ui";

/**
 * Content section for live copy: heading (eyebrow, H2, intro, links), optional aside (stats, numbered list, timeline),
 * table, card grid (use cases / reasons / project cards) and stand-alone links.
 * If the parsed pieces do not contain every live word, the section renders raw in template styling (never dropped).
 */
export const textOf = (h: Head | null) => (h ? [h.eyebrow ?? "", h.h2Html, ...h.introHtml, ...h.links.map((l) => l.text)] : []);

export function SectionHead({ h, dark, center, noLinks }: { h: Head; dark?: boolean; center?: boolean; noLinks?: boolean }) {
  return (
    <div className={center ? "mx-auto text-center" : ""}>
      {h.eyebrow && <p className={`${EYEBROW} ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{h.eyebrow}</p>}
      <h2
        className={`${H2} mt-2 ${center ? "mx-auto" : ""} ${dark ? "text-white [&_span]:text-[var(--color-lemon)]" : "[&_span]:text-pink"}`}
        dangerouslySetInnerHTML={{ __html: h.h2Html }}
      />
      {h.introHtml.map((p, i) => (
        <p
          key={i}
          className={`prose-live mt-4 max-w-[66ch] text-[18px] leading-relaxed ${center ? "mx-auto" : ""} [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/80 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2"}`}
          dangerouslySetInnerHTML={{ __html: p }}
        />
      ))}
      {!noLinks && h.links.length > 0 && (
        <p className={`mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center ${center ? "justify-center" : ""}`}>
          {h.links.map((l, i) => (
            <a
              key={l.href + l.text}
              href={l.href}
              className={
                i === 0
                  ? `inline-flex min-h-12 items-center justify-center rounded-full border-2 px-7 font-[family-name:var(--font-display)] text-[17px] font-bold transition ${dark ? "border-white/70 text-white hover:border-white" : "border-ink text-ink hover:bg-[var(--color-lemon)]"}`
                  : `inline-flex min-h-12 items-center px-2 text-[17px] font-semibold underline underline-offset-4 ${dark ? "text-white hover:text-[var(--color-lemon)]" : "text-ink hover:text-pink-ink"}`
              }
            >
              {l.text}
            </a>
          ))}
        </p>
      )}
    </div>
  );
}

export function Links({ links, dark }: { links: { href: string; text: string }[]; dark?: boolean }) {
  if (!links.length) return null;
  return (
    <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
      {links.map((l) => (
        <a key={l.href + l.text} href={l.href} className={`inline-flex min-h-11 items-center font-[family-name:var(--font-display)] font-bold underline underline-offset-4 ${dark ? "text-white hover:text-[var(--color-lemon)]" : "text-ink hover:text-pink-ink"}`}>
          {l.text}
        </a>
      ))}
    </p>
  );
}

/** Raw fallback: the live section as imported, in template spacing. Never loses text. */
export function Raw({ html, dark, label }: { html: string; dark?: boolean; label: string }) {
  return (
    <section data-block="live" data-live={label} className={dark ? "stage" : "bg-white"}>
      <div className={`${SECTION} cs-live svc-raw ${dark ? "svc-raw-dark" : ""}`} dangerouslySetInnerHTML={{ __html: liveHtml(html) }} />
    </section>
  );
}

/** Generic live block: heading, optional stats/table, cards, stand-alone links. */
export function ContentSection({ b, tone, label, cardsCols = 3, hideHead, mobileInitial, scroller }: { b: Block; tone: "white" | "panel" | "ink"; label: string; cardsCols?: 2 | 3; hideHead?: boolean; /** Cards shown under md before "Show more". */ mobileInitial?: number; /** Cards as a horizontal scroller under sm (live project cards). */ scroller?: boolean }) {
  const pieces = [
    ...textOf(b.head),
    ...b.cards.flatMap((c) => [c.label ?? "", c.h3, ...c.bodyHtml, ...c.tags]),
    b.tableHtml ?? "",
    b.statsTitle ?? "",
    ...b.stats.flatMap((s) => [s.value, s.label]),
    ...b.links.map((l) => l.text),
    ...b.ticks,
    b.steps?.title ?? "",
    ...(b.steps?.items ?? []).flatMap((x) => [x.n, x.title, x.text]),
    b.timeline?.title ?? "",
    ...(b.timeline?.items ?? []).flatMap((x) => [x.when, x.text]),
  ];
  const side = b.stats.length > 0 || !!b.steps || !!b.timeline;
  const dark = tone === "ink";
  if (!b.head || !covers(b.source, pieces)) return <Raw html={b.source} dark={dark} label={label} />;
  const bg = dark ? "stage" : tone === "panel" ? "bg-panel" : "bg-white";
  return (
    <section data-block="live" data-live={label} className={bg}>
      <div className={hideHead ? `${WRAP} pb-14 lg:pb-20` : SECTION}>
        <div className={side ? "grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16" : ""}>
          <div>
            {!hideHead && <SectionHead h={b.head} dark={dark} />}
            {b.ticks.length > 0 && (
              <ul className="mt-7 flex flex-col gap-3">
                {b.ticks.map((t) => (
                  <li key={t} className={`flex gap-3 text-[16px] leading-snug [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/85 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2"}`}>
                    <span aria-hidden className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-[var(--color-lemon)]"}`}>✓</span>
                    <span dangerouslySetInnerHTML={{ __html: t }} />
                  </li>
                ))}
              </ul>
            )}
          </div>
          {side && (
            <div className="flex flex-col gap-6">
              {b.statsTitle && <p className={`${EYEBROW} -mb-3 ${dark ? "text-white/70" : "text-ink-2"}`}>{b.statsTitle}</p>}
              <dl className={`grid grid-cols-2 gap-3 ${b.stats.length ? "" : "hidden"}`}>
                {b.stats.map((s) => (
                  <div key={s.value + s.label} className={`flex flex-col-reverse rounded-[20px] p-5 ${dark ? "bg-stage-2" : "bg-panel"}`}>
                    <dt className={`mt-2 text-[14px] leading-snug ${dark ? "text-white/75" : "text-ink-2"}`}>{s.label}</dt>
                    <dd className="font-[family-name:var(--font-display)] text-[34px] font-black leading-none tracking-[-0.03em]">{s.value}</dd>
                  </div>
                ))}
              </dl>
              {b.steps && (
                <div className={`rounded-[24px] p-6 ${dark ? "bg-stage-2" : "border-2 border-line"}`}>
                  {b.steps.title && <p className={`${EYEBROW} ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{b.steps.title}</p>}
                  <ol className="mt-4 flex flex-col gap-4">
                    {b.steps.items.map((x) => (
                      <li key={x.n} className="flex gap-4">
                        <span className="font-serif text-[26px] leading-none text-pink">{x.n}</span>
                        <span>
                          <span className={`block font-[family-name:var(--font-display)] text-[17px] font-bold ${dark ? "text-white" : "text-ink"}`}>{x.title}</span>
                          <span className={`mt-1 block text-[15px] leading-snug ${dark ? "text-white/75" : "text-ink-2"}`}>{x.text}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {b.timeline && (
                <div className={`rounded-[24px] p-6 ${dark ? "bg-stage-2" : "border-2 border-line"}`}>
                  {b.timeline.title && <p className={`${EYEBROW} ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{b.timeline.title}</p>}
                  <ol className="mt-4 flex flex-col gap-3">
                    {b.timeline.items.map((x) => (
                      <li key={x.when + x.text} className="grid grid-cols-[72px_1fr] gap-3 text-[15px] leading-snug">
                        <span className={`font-[family-name:var(--font-display)] font-bold ${dark ? "text-[var(--color-lemon)]" : "text-ink"}`}>{x.when}</span>
                        <span className={dark ? "text-white/80" : "text-ink-2"}>{x.text}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}
        </div>
        {b.tableHtml && (
          <div className="svc-table mt-10 overflow-x-auto rounded-[20px] border-2 border-line" dangerouslySetInnerHTML={{ __html: b.tableHtml }} />
        )}
        {b.cards.length > 0 && (() => {
          const cardCls = `flex h-full flex-col rounded-[24px] p-6 lg:p-7 ${dark ? "bg-stage-2" : tone === "panel" ? "bg-white" : "border-2 border-line"}`;
          const grid = `${hideHead ? "" : "mt-10"} grid gap-5 sm:grid-cols-2 ${cardsCols === 3 ? "lg:grid-cols-3" : ""}`;
          const body = (c: (typeof b.cards)[number]) => (
            <>
                {c.label && <p className={`${EYEBROW} text-[13px] ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{c.label}</p>}
                <h3 className={`mt-2 !text-[22px] !font-bold !leading-snug ${dark ? "text-white" : ""}`}>{c.h3}</h3>
                {c.bodyHtml.map((p, i) => (
                  <p key={i} className={`prose-live mt-3 text-[16px] leading-relaxed [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/75 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2"}`} dangerouslySetInnerHTML={{ __html: p }} />
                ))}
                {c.tags.length > 0 && (
                  <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                    {c.tags.map((t) => (
                      <li key={t} className={`rounded-full px-3 py-1 text-[13px] font-medium ${dark ? "bg-white/10 text-white" : "bg-panel text-ink-2"}`}>{t}</li>
                    ))}
                  </ul>
                )}
            </>
          );
          if (mobileInitial !== undefined)
            return (
              <MobileMore initial={mobileInitial} more="Show more" className={grid} itemClassName={cardCls} buttonClassName={dark ? "border-white/70 text-white" : ""}>
                {b.cards.map((c) => (
                  <div key={c.h3} className="contents">{body(c)}</div>
                ))}
              </MobileMore>
            );
          return (
            <ul className={`${grid} ${scroller ? "max-sm:-mx-4 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:px-4 max-sm:pb-2" : ""}`}>
              {b.cards.map((c) => (
                <li key={c.h3} className={`${cardCls} ${scroller ? "max-sm:w-[78vw] max-sm:shrink-0 max-sm:snap-start" : ""}`}>
                  {body(c)}
                </li>
              ))}
            </ul>
          );
        })()}
        <Links links={b.links} dark={dark} />
      </div>
    </section>
  );
}

