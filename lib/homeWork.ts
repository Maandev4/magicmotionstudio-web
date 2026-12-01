import type { WorkRow } from "@/components/home/WorkRows";
import { allWork } from "@/lib/work";

/** The homepage "Work that did a job" rows, shared with service pages that use the same block (owner 2026-12-01, 2D page). */
export function homeWorkRows(): WorkRow[] {
  // Work rows (owner brief 2026-11-04): commercial first. Stats copied verbatim from each case JSON `results`
  // (verified results or honest deliverables); quotes only where a real, verbatim review exists (otherwise 2 deliverable bullets).
  const W = (slug: string) => allWork().find((w) => w.slug === slug)!;
  const row = (slug: string, x: Pick<WorkRow, "headline" | "story"> & Partial<WorkRow>): WorkRow => {
    const w = W(slug);
    return {
      name: w.client || w.title,
      href: w.path,
      poster: w.video.poster,
      youtube: w.video.youtube || undefined,
      preview: w.video.preview || undefined,
      stats: [],
      quote: w.quote ? { text: w.quote.text, who: w.quote.who } : undefined,
      bullets: (w.facts ?? []).slice(0, 2),
      ...x,
    };
  };
  return [
    row("bitbrawl", {
      name: "BitBrawl",
      headline: "210K+ views. Two launch videos.",
      story: "A cinematic 2D fight scene and trailer for a game launch.",
      poster: "/video/bitbrawl-skyline-poster.webp",
      stats: [
        { value: "210K+", label: "views on X across 2 launch videos" },
        { value: "1 min", label: "trailer + 10s and 15s teasers" },
      ],
    }),
    row("bee-bot", {
      name: "Bee-Bot",
      headline: "Coding lessons kids actually watch.",
      story: "A 6-session series teaching ages 3 to 7 the basics of coding.",
      stats: [
        { value: "6", label: "sessions" },
        { value: "Ages 3\u20137", label: "early childhood" },
      ],
    }),
    row("hyper-episode-2", {
      name: "Hyper",
      headline: "A neon city, episode by episode.",
      nowrap: "episode by episode.",
      story: "Episode 2 of an animated series, from animatic to a finished night city.",
      stats: [
        { value: "1:28", label: "finished episode" },
        { value: "23", label: "background paintings" },
      ],
    }),
    row("larry-n-leonard", {
      name: "Larry N\u2019 Leonard",
      headline: "A pilot episode, built from a script.",
      story: "An adult comedy pilot, from the writer\u2019s script to final cut.",
      stats: [
        { value: "1:06", label: "pilot episode" },
        { value: "7 + 7", label: "characters \u00b7 backgrounds" },
      ],
    }),
  ];
}
