import Image from "next/image";
import Link from "next/link";
import type { Doc } from "@/lib/content";
import { allDocs } from "@/lib/content";
import { dedupeClones, deferVideo, imgSet, localUploads, responsiveLive, stripBlocked, stripH1Marker, uploadEmbeds, ytFacade } from "@/lib/render";
import { allWork, type Work } from "@/lib/work";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { PreviewVideo } from "@/components/PreviewVideo";
import { EstimateButton } from "@/components/EstimateQuiz";
import { WorkGrid } from "@/components/portfolio/WorkGrid";
import { SlimClosing } from "@/components/portfolio/SlimClosing";
import { ProofBand } from "@/components/home/ProofBand";
import { getService } from "@/lib/service";
import { formatCaseStudyHtml } from "@/lib/caseStudyHtml";
import { WRAP, EYEBROW, H2_LIVE as H2 } from "@/components/service/sections/ui";

const SITE = "https://magicmotionstudio.com";

// Case study template (CONTENT-STRATEGY §4): video → meta row → challenge/approach/result → frames → facts + quote → credits →
// live copy (existing URLs, verbatim) → CTA → related. Only verified data renders; missing fields are omitted, never invented.
export function CaseStudy({ work, doc }: { work: Work; doc?: Doc }) {
  const docs = allDocs();
  const works = allWork();
  const yt = work.video.youtube;
  const sameVideo = yt ? new RegExp(`<iframe[^>]*${yt}[^>]*>\\s*</iframe>`, "g") : null;
  // Live copy below the fold: embedded players and images load lazily (same elements, same src/alt; loading hints only).
  // Also: frames and stills are the original WordPress uploads (up to 3271px wide), served at the width the 1100px
  // column asks for, and a live YouTube embed becomes the no-JS facade instead of loading the player on page load.
  const lazy = (h: string) => formatCaseStudyHtml(deferVideo(ytFacade(uploadEmbeds(localUploads(responsiveLive(h.replace(/<iframe(?![^>]*\bloading=)/g, '<iframe loading="lazy"').replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async"'), "(min-width: 1140px) 1100px, calc(100vw - 32px)"))))));
  const live = doc ? doc.sections.map((s) => lazy(dedupeClones(stripBlocked(stripH1Marker(s.html))).html.replace(sameVideo ?? /$^/, ""))) : [];
  const shared = getService("/explainer-video-production/");
  const related = work.related
    .map((p) => works.find((w) => w.path === p) ?? (docs.get(p) ? { path: p, title: docs.get(p)!.h1, video: { poster: docs.get(p)!.featuredImage?.src ?? "" } } : null))
    .filter(Boolean) as { path: string; title: string; video: { poster: string } }[];
  const meta: [string, string][] = [
    ...(work.client ? ([["Client", work.client]] as [string, string][]) : []),
    ["Format", work.tags.join(" · ")],
    ["Length", work.duration],
    ["Year", String(work.year)],
    ...(work.location ? ([["Location", work.location]] as [string, string][]) : []),
  ];
  const frames = Object.values(work.frames ?? {}).flat();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      ...(yt
        ? [
            {
              "@type": "VideoObject",
              "@id": `${SITE}${work.path}#video`,
              name: `${work.title}: ${work.tags.join(" ")} by Magic Motion Studio`,
              description: work.summary,
              thumbnailUrl: [`${SITE}${work.video.poster}`],
              uploadDate: work.video.uploadDate,
              duration: work.video.durationISO,
              embedUrl: `https://www.youtube.com/embed/${yt}`,
              contentUrl: `https://www.youtube.com/watch?v=${yt}`,
            },
          ]
        : []),
      {
        "@type": "CreativeWork",
        "@id": `${SITE}${work.path}#work`,
        name: work.title,
        description: work.summary,
        genre: work.tags.join(", "),
        dateCreated: String(work.year),
        creator: { "@id": `${SITE}/#organization` },
        ...(yt ? { video: { "@id": `${SITE}${work.path}#video` } } : {}),
        image: [work.video.poster, ...frames.slice(0, 3).map((f) => f.src)].map((s) => `${SITE}${s}`),
      },
    ],
  };
  const vertical = work.video.aspect === "9/16";
  const hero = work.video.heroPoster ?? work.video.poster;
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {/* Locked design (2026-11-20): ink hero like the service pages, the film on the right instead of the work wall. */}
      <section data-block="added" className="relative isolate -mt-[84px] overflow-hidden bg-ink pb-14 pt-[120px] text-white lg:pb-16">
        <div className={`${WRAP} grid w-full items-center gap-10 lg:grid-cols-[minmax(0,44fr)_minmax(0,56fr)]`}>
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60">
              <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden>›</span>{" "}
              <Link href="/case-studies/" className="hover:text-white">Case studies</Link> <span aria-hidden>›</span> <span className="text-white/85">{work.title}</span>
            </nav>
            <p className={`${EYEBROW} mt-6 text-[var(--color-lemon)]`}>Case study · {work.tags.join(" · ")}</p>
            <h1 className="mt-3 !text-[clamp(40px,4.6vw,66px)] !leading-[1.04] text-white">{doc?.h1 ?? work.title}</h1>
            <p className="mt-5 max-w-[52ch] text-[19px] leading-relaxed text-white/80">{work.summary}</p>
            <div className="mt-7">
              <EstimateButton
                location="case-study-hero"
                className="inline-flex min-h-14 w-full items-center justify-center whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-7 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 min-[480px]:w-auto"
              >
                Get a price in 24h
              </EstimateButton>
            </div>
          </div>
          <div className="min-w-0">
            {yt ? (
              <YouTubeFacade embed={`https://www.youtube.com/embed/${yt}`} title={`${work.title} by Magic Motion Studio`} poster={hero} posterSet={hero.startsWith("/") ? imgSet(hero, [640, 828, 1080]) : undefined} priority />
            ) : (
              <div className={`relative overflow-hidden rounded-[20px] bg-stage-2 ${vertical ? "mx-auto aspect-[9/16] max-w-[420px]" : "aspect-video"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- above-the-fold poster under the preview loop (LCP) */}
                <img src={work.video.poster} alt="" width={1280} height={720} fetchPriority="high" srcSet={imgSet(work.video.poster, [640, 828, 1080])} sizes="(min-width: 1024px) 700px, 100vw" className="absolute inset-0 size-full object-cover" />
                <PreviewVideo src={work.video.preview} poster={work.video.poster} label={`${work.title} preview`} className="absolute inset-0 size-full object-cover" />
                <p className="absolute bottom-3 left-3 rounded-full bg-paper px-3 py-1.5 text-xs font-semibold text-ink">Preview</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className={`${WRAP} mt-10`}>
        <dl className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-px overflow-hidden rounded-[20px] border border-line bg-line">
          {meta.map(([k, v]) => (
            <div key={k} className="bg-paper p-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-faint">{k}</dt>
              <dd className="mt-1 font-[family-name:var(--font-display)] font-bold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className={`${WRAP} grid gap-8 pt-16 md:grid-cols-3 lg:pt-20`}>
        {(
          [
            ["Challenge", work.challenge],
            ["Approach", work.approach],
            ["Result", work.result],
          ] as [string, string | undefined][]
        )
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k} className="border-t-2 border-ink pt-5">
              <h2 className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.08em] text-pink-ink">{k}</h2>
              <p className="mt-3 text-[17px] leading-relaxed text-muted">{v}</p>
            </div>
          ))}
      </section>

      {(work.clips ?? []).map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="stage mt-16 lg:mt-20" data-block="added">
          <div className={`${WRAP} py-16 lg:py-20`}>
            <h2 id={`${g.id}-h`} className={`${H2} text-white [&_span]:font-serif [&_span]:!font-normal [&_span]:text-[var(--color-lemon)]`}>
              {g.title} <span>{g.accent}</span>
            </h2>
            <div className="mt-10">
              <WorkGrid
                filter={false}
                label={g.title}
                items={g.items.map((c) => ({ title: c.title, sub: `${work.title} · ${c.duration}`, tags: [], poster: c.poster, posterSm: c.posterSm, preview: c.preview, youtube: c.youtube || undefined, alt: `${work.title}: ${c.title}`, duration: c.duration }))}
              />
            </div>
          </div>
        </section>
      ))}

      {Object.entries(work.frames ?? {}).map(([group, imgs]) => (
        <section key={group} className={`${WRAP} pt-16 lg:pt-20`}>
          <h2 className="text-[clamp(28px,3vw,42px)] font-semibold tracking-[-0.03em]">
            {group} <span className="font-serif font-normal italic text-pink">from the production</span>
          </h2>
          <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-4">
            {imgs.map((f) => (
              <li key={f.src} className="mb-4 break-inside-avoid overflow-hidden rounded-[20px] border border-line bg-panel">
                <Image src={f.src} alt={f.alt} width={f.w} height={f.h} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
                <p className="px-4 py-3 text-sm text-muted">{f.alt}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className={`${WRAP} grid gap-4 pt-16 lg:grid-cols-[1fr_1fr_2fr] lg:pt-20`}>
        {work.metrics.map((m) => (
          <div key={m.label} className="flex flex-col justify-center rounded-[24px] border border-line-2 bg-panel p-6 text-center">
            <p className="font-[family-name:var(--font-display)] text-3xl font-black leading-tight text-ink">{m.value}</p>
            <p className="mt-1 text-sm text-faint">{m.label}</p>
          </div>
        ))}
        {work.quote ? (
          <figure className="flex flex-col justify-between gap-4 rounded-[24px] bg-ink p-7 text-white">
            <blockquote className="text-[19px] leading-snug text-white/95">&ldquo;{work.quote.text}&rdquo;</blockquote>
            <figcaption className="text-sm font-semibold text-[var(--color-lemon)]">
              {work.quote.who} · {work.quote.source}
            </figcaption>
          </figure>
        ) : (
          <div className="rounded-[24px] bg-ink p-7 text-white">
            <p className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.08em] text-[var(--color-lemon)]">Production highlights</p>
            <ul className="mt-3 flex flex-col gap-2 text-[15px] text-white/85">
              {work.facts?.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--color-lemon)]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {live.length > 0 && (
        <section className="mt-16 border-t border-line bg-panel py-16 lg:mt-20 lg:py-20">
          <div className={`${WRAP} cs-editorial`}>
            {live.map((h, i) => (
              <div key={i} dangerouslySetInnerHTML={{ __html: h }} />
            ))}
          </div>
        </section>
      )}

      <section className={`${WRAP} pt-16 lg:pt-20`}>
        <div className="rounded-[24px] border border-line bg-panel p-6 sm:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.08em] text-pink-ink">Credits &amp; Services</h2>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-muted">
            {work.credits.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-2">
            Services:{" "}
            {work.services.map((s, i) => (
              <span key={s}>
                {i > 0 && " · "}
                <Link href={s} className="font-semibold underline underline-offset-4 hover:text-pink-ink">
                  {docs.get(s)?.h1.replace(/\s+/g, " ") ?? s}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      {shared && (
        <div data-block="added" className="mt-12">
          <ProofBand compact eyebrow={shared.trust.label} heading={shared.trust.heading} headingAs="p" summary={shared.trust.summary} stats={shared.trust.stats} />
        </div>
      )}

      <section className={`${WRAP} pt-12 lg:pt-16`}>
        <h2 className="text-[clamp(28px,3vw,42px)] font-semibold tracking-[-0.03em]">
          More <span className="font-serif font-normal text-pink">work.</span>
        </h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-3">
          {related.map((r) => (
            <li key={r.path}>
              <Link href={r.path} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-line bg-panel">
                  {r.video.poster && <Image src={r.video.poster} alt={r.title} fill sizes="(min-width: 640px) 30vw, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />}
                </div>
                <p className="mt-3 flex justify-between font-[family-name:var(--font-display)] font-bold text-ink group-hover:text-pink-ink">
                  {r.title}
                  <span aria-hidden>→</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className="mt-20">
        <SlimClosing
          heading={<>Start a <span>similar project.</span></>}
          intro="Tell us about your idea. Reply within 1 business day (US hours)."
          needs={["Explainer", "Anime", "2D animation", "Not sure"]}
          preselect={work.format === "anime" ? "Anime" : work.format === "explainer" ? "Explainer" : "Not sure"}
        />
      </div>
    </article>
  );
}
