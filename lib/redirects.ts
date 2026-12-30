import redirects from "@/content/redirects.json";
import pagePaths from "@/content/page-paths.json";

const exact = redirects.exact as Record<string, string>;
const gone = new Set(redirects.gone);
const patterns = redirects.patterns.map((p) => ({ re: new RegExp(p.match), kind: p.kind }));
const explainerCities = new Set(redirects.citiesExplainer);
const animeCities = redirects.citiesAnime as Record<string, string>;
const pages = new Set(pagePaths.paths);
const citySlug = (rest: string) => rest.replace(/-(\d+)$/, "").replace(/-[a-z]{2}$/, "");

/** Single-hop target for a legacy URL, or null. */
export function resolve(key: string): string | 410 | null {
  if (gone.has(key)) return 410;
  if (exact[key]) return exact[key];
  // Old WordPress blog base: /blog/{slug}/ → /{slug}/ only when that page exists (exact rules above win). Else 404.
  const blog = key.match(/^\/blog\/([a-z0-9-]+)\/$/);
  if (blog && pages.has(`/${blog[1]}/`)) return `/${blog[1]}/`;
  for (const { re, kind } of patterns) {
    const m = key.match(re);
    if (!m) continue;
    if (kind === "gone") return 410;
    const c = citySlug(m[1] ?? "");
    if (kind === "explainer-city") return explainerCities.has(c) ? `/explainer-video-production-${c}/` : "/explainer-video-production/";
    if (kind === "anime-city") return animeCities[c] ? `/anime-animation-studio-${animeCities[c]}/` : "/anime-animation-studio/";
    if (kind === "2d-city") return "/2d-animation-studio/";
  }
  return null;
}

/** Lowercase + trailing slash: the canonical form of a page path. */
export const canonicalKey = (pathname: string) => (pathname.endsWith("/") ? pathname : pathname + "/").toLowerCase();
