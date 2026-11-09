import pricing from "@/content/pricing.json";

/** Starter price for a page in USD, or null for custom-quote formats (anime, 3D). */
export function anchorPrice(path: string): number | null {
  if (/anime|3d|vtuber|manga/.test(path)) return null;
  return category(path).starter;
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
