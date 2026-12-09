import type { parseVideos } from "@/lib/liveSections";
import { WorkGrid } from "@/components/portfolio/WorkGrid";
import { WRAP } from "@/components/service/sections/ui";
import { SectionHead, Extras } from "@/components/service/sections/ContentSection";

/**
 * Live video section (anime pages, 2026-11-20): live heading, the embedded films as a grid on the ink stage (YouTube
 * thumbnail, click plays in the lightbox), live closing line and link. Same words, same films.
 */
export function VideosSection({ v, label }: { v: ReturnType<typeof parseVideos>; label: string }) {
  return (
    <section data-block="live" data-live={label} className="stage">
      <div className={`${WRAP} py-16 lg:py-20`}>
        {v.head && <SectionHead h={v.head} dark center />}
        <div className="mt-10">
          <WorkGrid
            filter={false}
            label="Films"
            items={v.items.map((i) => ({
              title: i.name,
              sub: i.category,
              tags: [],
              poster: `https://i.ytimg.com/vi/${i.youtube}/sddefault.jpg`,
              posterSm: `https://i.ytimg.com/vi/${i.youtube}/hqdefault.jpg`,
              preview: "",
              youtube: i.youtube,
              // Generated from the embed title; house style: "A — B" reads "A, B".
              alt: (i.title || i.name).replace(/\s*\u2014\s*/g, ", "),
            }))}
          />
        </div>
        <Extras items={v.extraHtml} dark className="mx-auto mt-10 max-w-[60ch] text-center" />
        {v.links.length > 0 && (
          <p className="mt-6 flex flex-wrap justify-center gap-x-6">
            {v.links.map((l, i) => (
              <a key={`${l.href}${l.text}${i}`} href={l.href} className="inline-flex min-h-11 items-center text-[17px] font-semibold text-[var(--color-lemon)] underline underline-offset-4">
                {l.text}
              </a>
            ))}
          </p>
        )}
      </div>
    </section>
  );
}
