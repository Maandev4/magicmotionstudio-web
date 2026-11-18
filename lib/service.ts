import type { HeroVideoData } from "@/components/service/HeroVideo";
import type { WallTile } from "@/components/service/WorkWall";
import type { ProcessStep } from "@/components/service/ProcessSteps";
import "server-only";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import pricing from "@/content/pricing.json";
import site from "@/content/site.json";

type Accent = { before: string; accent: string };
type Card = { title: string; body: string; href?: string; tag?: string; cta?: string };
export type ServiceData = {
  path: string;
  pricingCategory: string;
  preselect: string;
  breadcrumb: string;
  hero: { eyebrow?: string; h1: Accent; sub: string; subHtml?: string; proof: string[]; video?: HeroVideoData; microcopy: string; wall: WallTile[] };
  inShort: string;
  trust: { label: string; heading: Accent; summary: string; stats: { value: string; label: string; count?: boolean }[] };
  featured: { work?: string; label: string; headline: string; story: string; facts: { value: string; label: string }[]; video: HeroVideoData; more: { label: string; href: string } };
  work: { industryLinks: { label: string; links: { label: string; href: string }[] }; eyebrow: string; h2: Accent; intro: string; filters: { id: string; label: string }[]; items: { work: string; chip: string; industry?: string; row: { headline: string; story: string; stats?: { value: string; label: string }[]; bullets?: string[] }; featured?: { label: string; headline: string; story: string; fact: { value: string; label: string } }; local?: { title: string; summary: string; video: HeroVideoData } }[]; more: { label: string; href: string } };
  pricing: { eyebrow: string; h2: Accent; intro: string; short: string; points: string[]; planTitles: Record<string, string>; more: { label: string; href: string } };
  types: { eyebrow: string; h2: Accent; intro: string; items: Card[] };
  why: {
    eyebrow: string;
    h2: Accent;
    paragraphs: string[];
    benefits: Card[];
    visible?: number[];
    numbers: {
      eyebrow: string;
      h2: Accent;
      intro: string;
      stats: { value: string; label: string; source: string }[];
      outperforms: { h3: string; paragraphs: string[] };
      does: { h3: string; items: Card[] };
    };
  };
  process: { h2: Accent; sub: string; steps: (ProcessStep & { scene: number })[] };
  reviews: { h2: Accent; videos: { youtube: string; title: string }[] };
  band: { text: string; cta: string };
  compare: { eyebrow: string; h2: Accent; before: { title: string; subhead: string; items: string[] }; after: { title: string; subhead: string; items: string[] } };
  quiz: { standardIncludes: string[]; proIncludes: string[] };
  faq: { eyebrow: string; h2: Accent; introHtml: string; top: number[]; items: { q: string; a: string }[] };
  articles: string[];
  book: { eyebrow: string; h2: Accent; sub: string; stats: string[] };
};

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Prices, plan names and revision policy for a service, all from content/pricing.json. */
export function servicePricing(category: string) {
  const cat = pricing.categories.find((c) => c.id === category)!;
  const plans = (pricing.plans as { name: string; category: string; tier: string; featured?: boolean; badge?: string; who: string; headline: string; summary: string; includes: string[]; note?: string }[])
    .filter((p) => p.category === category)
    .map((p) => ({ ...p, price: p.tier === "pro" ? cat.pro : cat.starter }));
  const tokens: Record<string, string> = { standard: usd(cat.starter), pro: usd(cat.pro), revisions: pricing.revisions };
  const fill = (s: string) => s.replace(/\{\{(\w+)\}\}/g, (m, k: string) => tokens[k] ?? m);
  return { plans, fill, usd };
}

/** Props for the estimate quiz: category prices, plan inclusions and the booking link. */
export function quizPricingFor(category: string) {
  const { plans } = servicePricing(category);
  return {
    categories: pricing.categories,
    revisions: pricing.revisions,
    standardIncludes: plans.find((p) => p.tier === "starter")?.includes ?? [],
    proIncludes: plans.find((p) => p.tier === "pro")?.includes ?? [],
    standardNote: plans.find((p) => p.tier === "starter")?.note,
    proNote: plans.find((p) => p.tier === "pro")?.note,
    calendly: site.calendly,
  };
}

const slugOf = (path: string) => path.split("/").filter(Boolean).join("/");

/** Per-page data for the service master template, or null when a page has not been moved to it yet. */
/** Live-content variant: layout from the template, every word from the live page (content/pages). */
export type LiveServiceData = {
  variant: "live";
  pricingCategory: string;
  preselect: string;
  sections: { hero: number; process: number; faq: number; decor: number[] };
  blocks: Record<string, { section: number; tone: "white" | "panel" | "ink"; cols?: 2 | 3 }>;
  order: string[];
  processImages: { image: string; alt: string }[];
};

export function getLiveService(path: string): LiveServiceData | null {
  const file = join(process.cwd(), "content/services", `${slugOf(path)}.json`);
  if (!existsSync(file)) return null;
  const raw = JSON.parse(readFileSync(file, "utf8"));
  return raw.variant === "live" ? (raw as LiveServiceData) : null;
}

export function getService(path: string): ServiceData | null {
  const file = join(process.cwd(), "content/services", `${slugOf(path)}.json`);
  if (!existsSync(file)) return null;
  const raw = JSON.parse(readFileSync(file, "utf8")) as ServiceData;
  if ((raw as unknown as { variant?: string }).variant === "live") return null;
  const { fill } = servicePricing(raw.pricingCategory);
  return JSON.parse(fill(JSON.stringify(raw))) as ServiceData;
}
