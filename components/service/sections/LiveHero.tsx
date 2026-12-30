import { pricing, usd as usdPrice } from "@/lib/pricing";
import { EstimateButton } from "@/components/EstimateQuiz";
import { LivingWall, type WallTile as LivingTile } from "@/components/home/LivingWall";
import { ReelButton } from "@/components/home/ReelButton";
import { WorkWall, type WallTile } from "@/components/service/WorkWall";
import site from "@/content/site.json";
import type { parseHero } from "@/lib/liveSections";
import { fixHeadingOrder } from "@/lib/render";
import { WRAP, EYEBROW } from "./ui";

// File stems under public/wall/; LivingWall adds the folder (keeps "/wall/<name>" paths out of the RSC payload).
const tile = (img: string, shape: LivingTile["shape"], tone: string): LivingTile => ({ img, shape, tone });
const HOME_TILES: LivingTile[] = [
  tile("bitzer", "wide", "#cfe3ee"),
  tile("bitbrawl", "portrait", "#c87850"),
  tile("entertech", "wide", "#182848"),
  tile("hyper", "portrait", "#0e2a33"),
  tile("larry", "wide", "#d8d8d8"),
  tile("entertech-basics", "portrait", "#2a1e5a"),
  tile("beebot", "wide", "#58b8e8"),
  tile("bitzer-tablet", "portrait", "#5aa8a0"),
  tile("noir", "wide", "#2a0a0a"),
  tile("hyper-alley", "portrait", "#14141c"),
  tile("bitbrawl-island", "wide", "#c8805a"),
  tile("bitbrawl-city", "portrait", "#3a2a5a"),
  tile("noir-sunset", "wide", "#3a0e0e"),
];
const HOME_COLUMNS = Array.from({ length: 5 }, (_, c) => Array.from({ length: 6 }, (_, k) => HOME_TILES[(c * 6 + k) % HOME_TILES.length]));

/**
 * Hero for live-content pages (ink): live eyebrow, H1 (pink + sky-blue Pacifico accents), lead, one lemon
 * "Get a price in 24h" + live links (no /contact/ link in the hero), proof bullets, work wall, optional stat row.
 * When `heroStyle === "home"`, renders the full-screen centered Living Wall hero matching the homepage.
 * `ok = false` (parsers could not reproduce every word) renders the live hero raw under the H1.
 */
export function LiveHero({
  h1Html,
  hero,
  ok,
  wall,
  heroStyle,
  custom = false,
  priceLine,
}: {
  h1Html: string;
  hero: Omit<ReturnType<typeof parseHero>, "chips" | "card"> & Partial<Pick<ReturnType<typeof parseHero>, "chips" | "card">>;
  ok: boolean;
  wall: WallTile[];
  heroStyle?: "home";
  custom?: boolean;
  priceLine?: string;
}) {
  // Ensure every Living Wall hero H1 carries a Pacifico accent word even if the imported WordPress H1 had no <span>.
  const styledH1 = /<span\b/i.test(h1Html)
    ? h1Html
    : h1Html.replace(/(\S+)\s*$/, "<span>$1</span>");
  if (heroStyle === "home" && ok) {
    return (
      <section data-block="live" data-live="hero" className="relative isolate -mt-[84px] flex min-h-[min(100svh,880px)] items-center justify-center overflow-hidden bg-black pb-14 pt-[124px] text-white">
        <div data-block="added">
          <LivingWall columns={HOME_COLUMNS} />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgb(0_0_0/0.73)_0%,rgb(10_10_12/0.69)_50%,rgb(0_0_0/0.71)_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_46%_at_50%_52%,rgb(0_0_0/0.64)_0%,rgb(0_0_0/0.56)_45%,rgb(0_0_0/0.3)_72%,rgb(0_0_0/0)_100%)] lg:bg-[radial-gradient(ellipse_50%_56%_at_50%_47%,rgb(0_0_0/0.77)_0%,rgb(0_0_0/0.7)_48%,rgb(0_0_0/0.38)_74%,rgb(0_0_0/0)_100%)]"
        />
        <div className="relative z-10 mx-auto flex max-w-[1140px] flex-col items-center px-4 text-center sm:px-8">
          {hero.eyebrow && (
            <p className="mb-4 font-[family-name:var(--font-display)] text-[17px] font-bold leading-snug text-white/85 [text-shadow:0_1px_12px_rgb(13_13_30/0.5)] lg:text-[18px]">
              {hero.eyebrow}
            </p>
          )}
          <h1
            className="max-w-[1040px] text-white [text-wrap:balance] [&_span]:font-serif [&_span]:!font-normal [&_span]:px-[0.06em] [&_span:first-of-type]:text-pink [&_span:last-of-type]:text-[#60A5F5] lg:[text-shadow:0_2px_22px_rgb(13_13_30/0.45)]"
            style={{
              fontSize: "clamp(38px, min(calc(24px + 3.8vw), calc(11.5vh - 18px)), 82px)",
              lineHeight: 1.08,
              WebkitTextStroke: "1px rgb(13 13 30 / 0.55)",
              paintOrder: "stroke fill",
            }}
            dangerouslySetInnerHTML={{ __html: styledH1 }}
          />
          <p
            className="mt-5 max-w-[740px] text-[18px] leading-relaxed text-white/95 [text-shadow:0_1px_14px_rgb(13_13_30/0.55)] [&_a]:ml-1 [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_a]:underline-offset-4 [&_strong]:font-semibold [&_strong]:text-white lg:text-[21px]"
            dangerouslySetInnerHTML={{ __html: hero.leadHtml }}
          />
          <div data-block="added" className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-5">
            <EstimateButton
              location="service-hero"
              className="inline-flex min-h-[54px] w-full items-center justify-center whitespace-nowrap rounded-full bg-[#fff259] px-9 font-[family-name:var(--font-display)] text-[18px] font-bold text-ink transition hover:brightness-95 sm:w-auto lg:min-h-16 lg:text-[19px]"
            >
              Get a price in 24h
            </EstimateButton>
            <ReelButton
              embed="https://www.youtube.com/embed/qD6y6GNG0Dk"
              title="Magic Motion Studio showreel"
              label="Watch showreel"
              className="group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-full border-2 border-white bg-transparent pl-2.5 pr-8 text-[18px] font-semibold text-white transition hover:bg-white/10 sm:w-auto lg:min-h-16 lg:pl-3 lg:text-[19px]"
            >
              <span aria-hidden className="flex size-9 items-center justify-center rounded-full bg-white text-ink lg:size-11">
                <svg viewBox="0 0 24 24" className="ml-0.5 size-3.5" fill="currentColor">
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                </svg>
              </span>
              Watch showreel
            </ReelButton>
          </div>
          {!custom && (
            <p data-block="added" className="mt-4 font-[family-name:var(--font-display)] text-[17px] font-bold text-white [text-shadow:0_1px_12px_rgb(13_13_30/0.55)] lg:text-[18px]">
              {priceLine ?? `Explainers from ${usdPrice(pricing.categories.find((c) => c.id === "explainer")!.starter)}`}
            </p>
          )}
          <p data-block="added" className="mt-2 flex flex-col items-center text-[17px] text-white/85 [text-shadow:0_1px_12px_rgb(13_13_30/0.55)] sm:block lg:text-[18px]">
            <span className="whitespace-nowrap">
              <span aria-hidden className="text-[#fff259]">★</span> <strong className="text-white">{site.rating.value}</strong> {site.rating.label}
            </span>
            {!custom && (
              <>
                <span aria-hidden className="hidden sm:inline"> · </span>
                <span className="whitespace-nowrap">
                  Delivered in <strong className="text-white">3–4 weeks</strong>
                </span>
              </>
            )}
          </p>
          {(hero.chips?.length ?? 0) > 0 && (
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {hero.chips?.map((c) => (
                <li
                  key={c}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-sm"
                >
                  <span aria-hidden className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] text-[10px] text-ink">
                    ✓
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          )}
          {hero.card?.title && <h2 className="sr-only">{hero.card.title}</h2>}
        </div>
      </section>
    );
  }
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
                    <a key={`cta-${c.text}`} href={c.href} className="inline-flex min-h-12 items-center justify-center px-2 text-[17px] font-semibold text-white underline underline-offset-4 hover:text-[var(--color-lemon)]">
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
                    <a key={`link-${i}`} href={l.href} className="inline-flex min-h-11 items-center text-[15px] font-semibold text-[var(--color-lemon)] underline underline-offset-4">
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
