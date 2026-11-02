import Image from "next/image";
import Link from "next/link";
import type { Doc } from "@/lib/content";
import { allDocs } from "@/lib/content";
import { dedupeClones, stripBlocked, stripH1Marker } from "@/lib/render";
import { allWork, type Work } from "@/lib/work";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { PreviewVideo } from "@/components/PreviewVideo";
import { QuotePanel } from "@/components/QuotePanel";
import { Demo } from "@/components/Demo";
import site from "@/content/site.json";

const SITE = "https://magicmotionstudio.com";

// Case study template (CONTENT-STRATEGY §4): video → meta row → challenge/approach/result → frames → facts + quote → credits →
// live copy (existing URLs, verbatim) → CTA → related. Only verified data renders; missing fields are omitted, never invented.
export function CaseStudy({ work, doc }: { work: Work; doc?: Doc }) {
  const docs = allDocs();
  const works = allWork();
  const yt = work.video.youtube;
  const sameVideo = yt ? new RegExp(`<iframe[^>]*${yt}[^>]*>\\s*</iframe>`, "g") : null;
  const live = doc ? doc.sections.map((s) => dedupeClones(stripBlocked(stripH1Marker(s.html))).html.replace(sameVideo ?? /$^/, "")) : [];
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
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="mx-auto max-w-[1360px] px-4 pt-6 sm:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-faint">
          <Link href="/" className="hover:text-ink">Home</Link> <span aria-hidden>›</span>{" "}
          <Link href="/case-studies/" className="hover:text-ink">Case studies</Link> <span aria-hidden>›</span> <span className="text-ink-2">{work.title}</span>
        </nav>
        <p className="mt-6 text-[13px] font-medium uppercase tracking-[0.08em] text-faint">Case study · {work.tags.join(" · ")}</p>
        <h1 className="mt-3 max-w-[20ch] text-[clamp(42px,5.4vw,84px)] font-semibold leading-[0.98] tracking-[-0.04em]">{doc?.h1 ?? work.title}</h1>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted">{work.summary}</p>
      </header>

      <div className="mx-auto mt-10 max-w-[1360px] px-4 sm:px-8">
        {yt ? (
          <YouTubeFacade embed={`https://www.youtube.com/embed/${yt}`} title={`${work.title} by Magic Motion Studio`} poster={work.video.poster} />
        ) : (
          <div className={`relative overflow-hidden rounded-[20px] border border-line bg-ink ${vertical ? "mx-auto aspect-[9/16] max-w-[420px]" : "aspect-video"}`}>
            <PreviewVideo src={work.video.preview} poster={work.video.poster} label={`${work.title} preview`} className="absolute inset-0 size-full object-cover" />
            <p className="absolute bottom-3 left-3 rounded-full bg-paper/95 px-3 py-1.5 text-xs font-semibold">
              <Demo note="full film: YouTube upload pending (content/youtube-uploads.md)">Preview · full film on YouTube soon</Demo>
            </p>
          </div>
        )}
        <dl className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {meta.map(([k, v]) => (
            <div key={k} className="bg-paper p-4">
              <dt className="text-xs uppercase tracking-[0.08em] text-faint">{k}</dt>
              <dd className="mt-1 font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="mx-auto grid max-w-[1360px] gap-8 px-4 pt-20 sm:px-8 md:grid-cols-3">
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
              <h2 className="text-sm font-semibold uppercase tracking-[0.08em]">{k}</h2>
              <p className="mt-3 text-[17px] leading-relaxed text-muted">{v}</p>
            </div>
          ))}
      </section>

      {Object.entries(work.frames ?? {}).map(([group, imgs]) => (
        <section key={group} className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-8">
          <h2 className="text-[clamp(28px,3vw,42px)] font-semibold tracking-[-0.03em]">
            {group} <span className="font-serif font-normal italic text-pink">from the production</span>
          </h2>
          <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-4">
            {imgs.map((f) => (
              <li key={f.src} className="mb-4 break-inside-avoid overflow-hidden rounded-[18px] border border-line bg-panel">
                <Image src={f.src} alt={f.alt} width={f.w} height={f.h} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
                <p className="px-4 py-3 text-sm text-muted">{f.alt}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mx-auto grid max-w-[1360px] gap-4 px-4 pt-20 sm:px-8 lg:grid-cols-[1fr_1fr_2fr]">
        {work.metrics.map((m) => (
          <div key={m.label} className="flex flex-col justify-center rounded-[20px] border border-line-2 bg-panel p-6 text-center">
            <p className="text-3xl font-semibold leading-tight">{m.value}</p>
            <p className="mt-1 text-sm text-faint">{m.label}</p>
          </div>
        ))}
        {work.quote ? (
          <figure className="flex flex-col justify-between gap-4 rounded-[20px] border border-line bg-pink-tint p-6">
            <blockquote className="text-xl leading-snug">{work.quote.text}</blockquote>
            <figcaption className="text-sm text-muted">
              {work.quote.who} · {work.quote.source}
            </figcaption>
          </figure>
        ) : (
          <div className="rounded-[20px] border border-line bg-yellow-tint p-6">
            <p className="font-semibold">▶ Watch the film</p>
            <ul className="mt-3 flex flex-col gap-1.5 text-[15px] text-muted">
              {work.facts?.map((f) => <li key={f}>· {f}</li>)}
            </ul>
          </div>
        )}
      </section>

      {live.length > 0 && (
        <section className="cs-live mx-auto max-w-[1360px] px-4 pt-24 sm:px-8">
          {live.map((h, i) => (
            <div key={i} className="prose-live" dangerouslySetInnerHTML={{ __html: h }} />
          ))}
        </section>
      )}

      <section className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-8">
        <div className="rounded-[20px] border border-line p-6">
          <h2 className="text-sm font-semibold uppercase tracking-[0.08em]">Credits</h2>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-muted">
            {work.credits.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            Services:{" "}
            {work.services.map((s, i) => (
              <span key={s}>
                {i > 0 && " · "}
                <Link href={s} className="font-semibold underline underline-offset-4">
                  {docs.get(s)?.h1.replace(/\s+/g, " ") ?? s}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      <section id="book" className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-8">
        <div className="glow-center rounded-[32px] border border-line px-5 py-14 sm:p-16">
          <h2 className="text-center text-[clamp(34px,4vw,58px)] font-semibold tracking-[-0.04em]">
            Start a <span className="font-serif font-normal italic text-pink">similar project.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-center text-[17px] text-muted">Tell us about your idea. Reply within 1 business day (US hours).</p>
          <QuotePanel calendly={site.calendly} preselect={work.format === "anime" ? "Anime" : work.format === "explainer" ? "Explainer" : "Not sure"} />
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-8">
        <h2 className="text-[clamp(28px,3vw,42px)] font-semibold tracking-[-0.03em]">More work</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-3">
          {related.map((r) => (
            <li key={r.path}>
              <Link href={r.path} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] border border-line bg-panel">
                  {r.video.poster && <Image src={r.video.poster} alt={r.title} fill sizes="(min-width: 640px) 30vw, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />}
                </div>
                <p className="mt-3 flex justify-between font-semibold">
                  {r.title}
                  <span aria-hidden>→</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
