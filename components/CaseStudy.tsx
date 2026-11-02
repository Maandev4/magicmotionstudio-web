import Image from "next/image";
import Link from "next/link";
import type { Doc } from "@/lib/content";
import { allDocs } from "@/lib/content";
import { dedupeClones, stripH1Marker } from "@/lib/render";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { QuotePanel } from "@/components/QuotePanel";
import site from "@/content/site.json";

export type Work = {
  slug: string;
  path: string;
  title: string;
  client: string;
  clientConfirmed: boolean;
  creator?: string;
  industry: string;
  format: string;
  tags: string[];
  location?: string;
  year: number;
  duration: string;
  challenge: string;
  approach: string;
  result: string;
  metrics: { label: string; value: string; source: string }[];
  quote: { text: string; name: string; title: string; permission: boolean };
  video: { youtube: string; preview: string; poster: string; durationISO: string; uploadDate: string };
  frames: Record<string, { src: string; alt: string; w: number; h: number }[]>;
  credits: string[];
  services: string[];
  related: string[];
};

const ph = (s: string) => /^\[.*\]$/.test(s.trim());
const Mark = ({ children }: { children: string }) => <span className={ph(children) ? "rounded bg-yellow-tint px-1.5 text-ink-2" : ""}>{children}</span>;

// Case study template (CONTENT-STRATEGY §4): video → meta row → challenge/approach/result → frames → metrics → quote → credits → live copy → CTA → related.
export function CaseStudy({ doc, work }: { doc: Doc; work: Work }) {
  const docs = allDocs();
  // The hero facade plays the same YouTube video, so drop the live copy's duplicate iframe (text and images stay).
  const sameVideo = new RegExp(`<iframe[^>]*${work.video.youtube}[^>]*>\\s*</iframe>`, "g");
  const live = doc.sections.map((s) => dedupeClones(stripH1Marker(s.html)).html.replace(sameVideo, ""));
  const related = work.related.map((p) => docs.get(p)).filter(Boolean) as Doc[];
  const meta = [
    ["Client", work.clientConfirmed ? work.client : "[client name: awaiting approval]"],
    ["Format", work.tags.join(" · ")],
    ["Length", work.duration],
    ["Year", String(work.year)],
    ...(work.location ? [["Location", work.location]] : []),
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VideoObject",
        "@id": `https://magicmotionstudio.com${work.path}#video`,
        name: `${work.title}: ${work.tags.join(" ")} by Magic Motion Studio`,
        description: work.approach,
        thumbnailUrl: [`https://magicmotionstudio.com${work.video.poster}`],
        uploadDate: work.video.uploadDate,
        duration: work.video.durationISO,
        embedUrl: `https://www.youtube.com/embed/${work.video.youtube}`,
        contentUrl: `https://www.youtube.com/watch?v=${work.video.youtube}`,
      },
      {
        "@type": "CreativeWork",
        "@id": `https://magicmotionstudio.com${work.path}#work`,
        name: work.title,
        genre: work.tags.join(", "),
        dateCreated: String(work.year),
        creator: { "@id": "https://magicmotionstudio.com/#organization" },
        video: { "@id": `https://magicmotionstudio.com${work.path}#video` },
        image: Object.values(work.frames).flat().slice(0, 4).map((f) => `https://magicmotionstudio.com${f.src}`),
      },
    ],
  };
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="mx-auto max-w-[1360px] px-4 pt-6 sm:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-faint">
          <Link href="/" className="hover:text-ink">Home</Link> <span aria-hidden>›</span> <Link href="/case-studies/" className="hover:text-ink">Case studies</Link> <span aria-hidden>›</span> <span className="text-ink-2">{work.title}</span>
        </nav>
        <p className="mt-6 text-[13px] font-medium uppercase tracking-[0.08em] text-faint">Case study · {work.tags.join(" · ")}</p>
        <h1 className="mt-3 max-w-[18ch] text-[clamp(42px,5.4vw,84px)] font-semibold leading-[0.98] tracking-[-0.04em]">{doc.h1}</h1>
        {work.creator && <p className="mt-4 text-lg text-muted">{work.creator}</p>}
      </header>

      <div className="mx-auto mt-10 max-w-[1360px] px-4 sm:px-8">
        <YouTubeFacade embed={`https://www.youtube.com/embed/${work.video.youtube}`} title={`${work.title} by Magic Motion Studio`} poster={work.video.poster} />
        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-5">
          {meta.map(([k, v]) => (
            <div key={k} className="bg-paper p-4">
              <dt className="text-xs uppercase tracking-[0.08em] text-faint">{k}</dt>
              <dd className="mt-1 font-semibold">
                <Mark>{v}</Mark>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="mx-auto grid max-w-[1360px] gap-8 px-4 pt-20 sm:px-8 md:grid-cols-3">
        {[
          ["Challenge", work.challenge],
          ["Approach", work.approach],
          ["Result", work.result],
        ].map(([k, v]) => (
          <div key={k} className="border-t-2 border-ink pt-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.08em]">{k}</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-muted">
              <Mark>{v}</Mark>
            </p>
          </div>
        ))}
      </section>

      {Object.entries(work.frames).map(([group, imgs]) => (
        <section key={group} className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-8">
          <h2 className="text-[clamp(28px,3vw,42px)] font-semibold tracking-[-0.03em]">
            {group} <span className="font-serif font-normal italic text-pink">from the production</span>
          </h2>
          <ul className={`mt-8 grid gap-4 ${imgs.length > 2 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"}`}>
            {imgs.map((f) => (
              <li key={f.src} className="overflow-hidden rounded-[18px] border border-line bg-panel">
                <Image src={f.src} alt={f.alt} width={f.w} height={f.h} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
                <p className="px-4 py-3 text-sm text-muted">{f.alt}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mx-auto grid max-w-[1360px] gap-4 px-4 pt-20 sm:px-8 lg:grid-cols-[1fr_1fr_2fr]">
        {work.metrics.map((m, i) => (
          <div key={i} className="rounded-[20px] border border-line-2 bg-panel p-6 text-center">
            <p className="text-4xl font-semibold">
              <Mark>{m.value}</Mark>
            </p>
            <p className="mt-1 text-sm text-faint">
              <Mark>{m.label}</Mark>
            </p>
          </div>
        ))}
        <figure className="flex flex-col justify-between gap-4 rounded-[20px] border border-line bg-pink-tint p-6">
          <blockquote className="text-xl leading-snug">
            “<Mark>{work.quote.permission ? work.quote.text : "[approved client quote]"}</Mark>”
          </blockquote>
          <figcaption className="text-sm text-muted">
            {work.quote.name}, {work.quote.title}
          </figcaption>
        </figure>
      </section>

      {/* Live page copy, verbatim (parity). */}
      <section className="cs-live mx-auto max-w-[1360px] px-4 pt-24 sm:px-8">
        {live.map((h, i) => (
          <div key={i} className="prose-live" dangerouslySetInnerHTML={{ __html: h }} />
        ))}
      </section>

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
                  {docs.get(s)?.h1 ?? s}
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
          <QuotePanel calendly={site.calendly} preselect={work.format === "anime" ? "Anime" : "Not sure"} />
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-8">
        <h2 className="text-[clamp(28px,3vw,42px)] font-semibold tracking-[-0.03em]">More work</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-3">
          {related.map((r) => (
            <li key={r.path}>
              <Link href={r.path} className="group block">
                {r.featuredImage && (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] border border-line">
                    <Image src={r.featuredImage.src} alt={r.featuredImage.alt || r.h1} fill sizes="(min-width: 640px) 30vw, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
                  </div>
                )}
                <p className="mt-3 flex justify-between font-semibold">
                  {r.h1}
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
