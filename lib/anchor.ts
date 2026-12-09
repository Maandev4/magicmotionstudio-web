import pricing from "@/content/pricing.json";

/** Starter price for a page in USD, or null for custom-quote formats (anime, 3D). */
export function anchorPrice(path: string): number | null {
  if (/anime|3d|vtuber|manga/.test(path)) return null;
  return category(path).starter;
}

/** Service name for a price line (owner 2026-11-20: every price names its service, so 2D/motion prices are never read as the explainer plan). */
export function anchorLabel(path: string): string {
  const c = category(path).id;
  return c === "2d" ? "2D character animation" : c === "motion" ? "Motion graphics" : "Explainer video";
}

function category(path: string) {
  const cat =
    /2d-animation|animation-studio-/.test(path) ? "2d" : /saas|tech|app/.test(path) ? "saas" : /motion-graphics/.test(path) ? "motion" : /fintech|healthcare|medical|government/.test(path) ? "regulated" : "explainer";
  return pricing.categories.find((c) => c.id === cat)!;
}

/** Every price published for a page's category. Empty for custom-quote formats. */
export function publishedPrices(path: string): number[] {
  if (anchorPrice(path) === null) return [];
  const { starter, ...rest } = category(path);
  return [starter, ...Object.values(rest).filter((v): v is number => typeof v === "number")];
}
