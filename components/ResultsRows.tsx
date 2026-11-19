import Link from "next/link";
import { allWork, type Work } from "@/lib/work";
import { PreviewVideo } from "@/components/PreviewVideo";

const formatFor = (path: string): Work["format"] | null =>
  /anime/.test(path) ? "anime" : /^\/(2d-animation|animation-studio-)/.test(path) ? "2d" : /3d/.test(path) ? "3d" : /motion-graphics/.test(path) ? "motion" : /explainer/.test(path) ? "explainer" : null;

/** Case studies for a service/city page: explicit service links first, then same format. */
export function matchingWork(path: string, max = 3): Work[] {
  const all = allWork().filter((w) => !w.notFeatured);
  const direct = all.filter((w) => w.services.includes(path));
  const f = formatFor(path);
  const byFormat = all.filter((w) => !direct.includes(w) && f && w.format === f);
  return [...direct, ...byFormat].slice(0, max);
}

// Results rows (DESIGN v4 §4): story | video | client card with quote or facts + 2 metric boxes + "Read case study".
export function ResultsRows({ works }: { works: Work[] }) {
  return (
    <div className="flex flex-col gap-6">
      {works.map((w, i) => (
        <article key={w.path} className="grid items-center gap-5 lg:grid-cols-[280px_minmax(0,1fr)_320px]">
          <div className="flex flex-col gap-3 py-2">
            <span className="text-[13px] text-faint">{w.tags.join(" · ")}</span>
            <h3 className="text-[22px] font-semibold leading-snug tracking-[-0.02em]">{w.title}</h3>
            <p className="text-[15px] leading-relaxed text-muted">{w.summary}</p>
          </div>
          <Link href={w.path} aria-label={`${w.title} case study`} className="relative block aspect-video overflow-hidden rounded-[20px] border border-line bg-ink">
            <PreviewVideo src={w.video.preview} poster={w.video.poster} label={`${w.title} preview`} className="absolute inset-0 size-full object-cover" />
            <span aria-hidden className="absolute left-1/2 top-1/2 flex size-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/95 text-xl shadow-[0_10px_30px_rgb(0_0_0/0.15)]">
              ▶
            </span>
          </Link>
          <div className={`flex flex-col gap-4 rounded-[20px] border border-line p-6 ${i % 3 === 0 ? "bg-pink-tint" : i % 3 === 1 ? "bg-yellow-tint" : "bg-panel-2"}`}>
            <span className="text-xl font-semibold">{w.title}</span>
            {w.quote ? (
              <figure>
                <blockquote className="text-[16px] leading-snug">{w.quote.text}</blockquote>
                <figcaption className="mt-2 text-[13px] text-muted">
                  {w.quote.who} · {w.quote.source}
                </figcaption>
              </figure>
            ) : (
              <div>
                <p className="text-sm font-semibold">▶ Watch the film</p>
                <ul className="mt-2 flex flex-col gap-1 text-[14px] text-muted">{w.facts?.map((f) => <li key={f}>· {f}</li>)}</ul>
              </div>
            )}
            <dl className="grid grid-cols-2 gap-2.5">
              {w.metrics.map((m) => (
                <div key={m.label} className="rounded-2xl border border-line-2 bg-paper/70 p-3 text-center">
                  <dt className="text-xl font-semibold leading-tight">{m.value}</dt>
                  <dd className="mt-0.5 text-xs leading-snug text-faint">{m.label}</dd>
                </div>
              ))}
            </dl>
            <Link href={w.path} className="rounded-full bg-ink px-5 py-3 text-center text-[15px] font-semibold text-paper hover:bg-ink-2">
              Read case study
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
