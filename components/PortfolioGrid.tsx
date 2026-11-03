import { allWork } from "@/lib/work";
import { WorkFilter, type WorkItem } from "@/components/home/WorkFilter";

const TAGS = ["Explainer", "Anime", "2D", "Motion graphics", "3D", "SaaS/Tech", "Healthcare", "Education", "Entertainment"];
const label: Record<string, string> = { explainer: "Explainer", anime: "Anime", "2d": "2D", "3d": "3D", motion: "Motion graphics" };
const industry: Record<string, string> = { saas: "SaaS/Tech", healthcare: "Healthcare", education: "Education", entertainment: "Entertainment", gaming: "Entertainment" };

// Every approved case study + style-frame-only projects (labeled, no case study page).
export function PortfolioGrid() {
  const items: WorkItem[] = allWork().map((w) => ({
    title: w.title,
    tag: label[w.format],
    tags: [label[w.format], ...(industry[w.industry] ? [industry[w.industry]] : []), ...w.tags],
    href: w.path,
    img: w.video.poster,
    alt: `${w.title}: ${w.summary}`,
    preview: w.video.preview || undefined,
  }));
  items.push({
    title: "Lobee Learning: kids education series",
    tag: "2D",
    tags: ["2D", "Education"],
    img: "/video/lobee-video-01-poster.jpg",
    alt: "Lobee Learning episode 1: scientist and kids in a space lab",
    preview: "/video/lobee-video-01-preview.mp4",
  });
  const used = TAGS.filter((t) => items.some((i) => i.tag === t || i.tags?.includes(t)));
  return (
    <section className="mx-auto max-w-[1360px] px-4 pt-14 sm:px-8">
      <WorkFilter items={items} tags={used} />
    </section>
  );
}
