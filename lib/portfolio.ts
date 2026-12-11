import "server-only";
import { allWork } from "@/lib/work";
import portfolio from "@/content/portfolio.json";
import type { GridItem } from "@/components/portfolio/WorkGrid";

const FORMAT: Record<string, string> = { explainer: "Explainer", anime: "Anime", "2d": "2D", "3d": "3D", motion: "Motion graphics" };
const INDUSTRY: Record<string, string> = { saas: "SaaS", education: "Education", gaming: "Gaming", entertainment: "Entertainment", "real-estate": "Real estate", "home-services": "Corporate", healthcare: "Healthcare" };
const sm = (poster: string) => (/\/poster(-part-\d)?\.webp$/.test(poster) ? poster.replace(/\.webp$/, "-sm.webp") : poster.replace(/-poster\.(webp|jpg)$/, "-poster-sm.webp"));

/** Filter chips, in this order, shown only when an item carries them. */
export const PORTFOLIO_TAGS = ["Explainer", "SaaS", "Education", "Anime", "2D", "3D", "Motion graphics", "Gaming", "Entertainment", "Real estate", "Corporate", "Healthcare", "Product demo"];

/**
 * Every published video for /animation-portfolio/ (owner 2026-11-19: all case studies and videos, old and new):
 * case studies (link to their page), their extra footage (episodes, animatic), LLC Booster, and portfolio-only clips.
 */
/** Case studies first, strongest first; the rest follow in file order. */
const ORDER = ["bitbrawl", "larry-n-leonard", "bitzer-ag", "cataract-patient-education", "atrial-fibrillation-explainer", "saas-platform-explainer", "cybersecurity-explainer", "ideaboard-product-demo", "enter-tech", "homes-by-westbay", "bee-bot", "hyper-episode-2", "dolan-christmas-animation"];
const rank = (slug: string) => (ORDER.indexOf(slug) + 1 || ORDER.length + 1);

export function portfolioItems(): GridItem[] {
  const works = allWork().sort((a, b) => rank(a.slug) - rank(b.slug));
  const footage: GridItem[] = [];
  const items: GridItem[] = [];
  for (const w of works) {
    const tags = [FORMAT[w.format], INDUSTRY[w.industry], ...(w.tags.includes("Product demo") ? ["Product demo"] : [])].filter(Boolean);
    items.push({ title: w.title, sub: w.tags.join(" · "), tags, href: w.path, poster: w.video.heroPoster ?? w.video.poster, posterSm: sm(w.video.heroPoster ?? w.video.poster), preview: w.video.preview, youtube: w.video.youtube, alt: `${w.title}: ${w.summary}` });
    for (const g of w.clips ?? [])
      for (const c of g.items) {
        if (c.youtube && c.youtube === w.video.youtube) continue; // the case study's own film is already its card
        if (c.portfolio === false) continue; // owner 2026-12-03: kept on the case study page only
        footage.push({ title: `${w.title}: ${c.title}`, sub: `${g.title} ${g.accent}`, tags, poster: c.poster, posterSm: c.posterSm, preview: c.preview, youtube: c.youtube || undefined, alt: `${w.title}, ${c.title}`, duration: c.duration });
      }
  }
  items.splice(2, 0, {
    title: "LLC Booster",
    sub: "SaaS launch explainer",
    tags: ["Explainer", "SaaS"],
    poster: "/work/llc-booster/llc-booster-saas-launch-poster.webp",
    posterSm: "/work/llc-booster/llc-booster-saas-launch-poster.webp",
    preview: "/work/llc-booster/llc-booster-saas-launch-preview.mp4",
    full: "/work/llc-booster/llc-booster-saas-launch.mp4",
    alt: "LLC Booster SaaS product launch video: animated walkthrough of the LLC Booster dashboard",
    duration: "0:36",
  });
  for (const p of portfolio.items)
    items.push({ title: p.title, sub: p.tags.join(" · "), tags: p.tags, poster: p.poster, posterSm: p.posterSm, preview: p.preview, youtube: p.youtube || undefined, alt: p.alt, duration: p.duration || undefined });
  // Episodes and the animatic last, so the grid opens on finished films.
  return [...items, ...footage];
}

export const portfolioTags = (items: GridItem[]) => PORTFOLIO_TAGS.filter((t) => items.some((i) => i.tags.includes(t)));
