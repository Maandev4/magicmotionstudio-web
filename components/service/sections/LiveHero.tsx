import { EstimateButton } from "@/components/EstimateQuiz";
import { WorkWall, type WallTile } from "@/components/service/WorkWall";
import type { parseHero } from "@/lib/liveSections";
import { fixHeadingOrder } from "@/lib/render";
import { WRAP, EYEBROW } from "./ui";

/**
 * Hero for live-content pages (ink): live eyebrow, H1 (pink + sky-blue Pacifico accents), lead, one lemon
 * "Get a price in 24h" + live links (no /contact/ link in the hero), proof bullets, work wall, optional stat row.
 * `ok = false` (parsers could not reproduce every word) renders the live hero raw under the H1.
 */
export function LiveHero({ h1Html, hero, ok, wall }: { h1Html: string; hero: Omit<ReturnType<typeof parseHero>, "chips" | "card"> & Partial<Pick<ReturnType<typeof parseHero>, "chips" | "card">>; ok: boolean; wall: WallTile[] }) {
  return (
    <section data-block="live" data-live="hero" className="relative isolate -mt-[84px] overflow-hidden bg-ink pb-14 pt-[120px] text-white lg:pb-16">
      <div className={`${WRAP} grid w-full items-center gap-10 lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)]`}>
        <div className="min-w-0">
          {ok && <p className={`${EYEBROW} text-[var(--color-lemon)]`}>{hero.eyebrow}</p>}
          <h1
            className="mt-3 !text-[clamp(40px,4.6vw,66px)] !leading-[1.04] text-white [&_span]:font-serif [&_span]:!font-normal [&_span:first-of-type]:text-pink [&_span:last-of-type]:text-[#60A5F5]"
            dangerouslySetInnerHTML={{ __html: h1Html }}
          />
          {ok ? (
            <>
              <p
                className="prose-live mt-5 max-w-[52ch] text-[19px] leading-relaxed text-white/80 [&_a]:ml-1.5 [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_a]:underline-offset-4 [&_strong]:font-semibold [&_strong]:text-white"
                dangerouslySetInnerHTML={{ __html: hero.leadHtml }}
              />
              <div className="mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center">
                <span data-block="added">
                  <EstimateButton
                    location="service-hero"
                    className="inline-flex min-h-14 w-full items-center justify-center whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-7 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 min-[480px]:w-auto"
                  >
                    Get a price in 24h
                  </EstimateButton>
                </span>
                {/* Owner 2026-11-18: hero keeps "Get a price in 24h" + other live links as text links; "Start a Project" (/contact/) only in the closing. */}
                {hero.ctas
                  .filter((c) => c.href !== "/contact/")
                  .map((c) => (
                    <a key={c.href} href={c.href} className="inline-flex min-h-12 items-center justify-center px-2 text-[17px] font-semibold text-white underline underline-offset-4 hover:text-[var(--color-lemon)]">
                      {c.text}
                    </a>
                  ))}
              </div>
              {(hero.itemsTitle || hero.itemsSub) && (
                <p className="mt-8 text-[15px] text-white/70">
                  {hero.itemsTitle && <span className={`${EYEBROW} block text-[var(--color-lemon)]`}>{hero.itemsTitle}</span>}
                  {hero.itemsSub && <span className="mt-1 block text-[17px] font-semibold text-white">{hero.itemsSub}</span>}
                </p>
              )}
              <ul className={`${hero.itemsTitle || hero.itemsSub ? "mt-4" : "mt-8"} flex flex-col gap-3`}>
                {[...hero.bullets, ...hero.items].map((b) => (
                  <li key={b} className="flex gap-3 text-[16px] leading-snug text-white/80 [&_a]:ml-1.5 [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_strong]:text-white">
                    <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] text-[11px] text-ink">✓</span>
                    <span dangerouslySetInnerHTML={{ __html: b }} />
                  </li>
                ))}
              </ul>
              {(hero.chips?.length ?? 0) > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {hero.chips?.map((c) => (
                    <li key={c} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[14px] font-semibold text-white">
                      <span aria-hidden className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] text-[10px] text-ink">✓</span>
                      {c}
                    </li>
                  ))}
                </ul>
              )}
              {hero.card && (
                <div className="mt-6 max-w-[520px] rounded-[20px] bg-stage-2 p-5 ring-1 ring-white/10">
                  <h2 className="font-[family-name:var(--font-display)] text-[18px] font-black leading-tight text-white">{hero.card.title}</h2>
                  {hero.card.textHtml.map((x, i) => (
                    <p key={i} className={`${i ? "mt-2 text-[14px] text-white/60" : "mt-2 text-[15px] text-white/80"} leading-snug`} dangerouslySetInnerHTML={{ __html: x }} />
                  ))}
                </div>
              )}
              {hero.extraHtml.length > 0 && (
                <div className="mt-5 flex flex-col gap-2">
                  {hero.extraHtml.map((x, i) => (
                    <p key={i} className="text-[15px] leading-snug text-white/75 [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: x }} />
                  ))}
                </div>
              )}
              {hero.links.length > 0 && (
                <p className="mt-5 flex flex-wrap gap-x-5">
                  {hero.links.map((l, i) => (
                    <a key={`${l.href}${l.text}${i}`} href={l.href} className="inline-flex min-h-11 items-center text-[15px] font-semibold text-[var(--color-lemon)] underline underline-offset-4">
                      {l.text}
                    </a>
                  ))}
                </p>
              )}
            </>
          ) : (
            /* The raw hero sits directly under the page H1, so its first heading may be no deeper than h2 (heading order). */
            <div className="cs-live svc-raw svc-raw-dark mt-6" dangerouslySetInnerHTML={{ __html: fixHeadingOrder(hero.source, 2) }} />
          )}
        </div>
        <div data-block="added" className="hidden lg:block">
          <WorkWall tiles={wall} />
        </div>
      </div>
      {ok && hero.stats.length > 0 && (
        <div className={`${WRAP} mt-14`}>
          {hero.statsTitle && <p className={`${EYEBROW} text-white/70`}>{hero.statsTitle}</p>}
          <dl className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {hero.stats.map((s) => (
              <div key={s.value + s.label} className="flex flex-col-reverse rounded-[20px] bg-stage-2 p-5">
                <dt className="mt-2 text-[14px] leading-snug text-white/75">{s.label}</dt>
                <dd className="font-[family-name:var(--font-display)] text-[36px] font-black leading-none tracking-[-0.03em] text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}
