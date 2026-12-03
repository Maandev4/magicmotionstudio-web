import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type Frame = { src: string; alt: string; w: number; h: number };
export type Work = {
  slug: string;
  path: string;
  title: string;
  summary: string;
  seo?: { title: string; description: string };
  client?: string;
  industry: string;
  format: "explainer" | "anime" | "2d" | "3d" | "motion";
  tags: string[];
  location?: string;
  year: number;
  duration: string;
  source: string;
  challenge?: string;
  approach?: string;
  result?: string;
  metrics: { value: string; label: string }[];
  quote?: { text: string; who: string; source: string };
  facts?: string[];
  video: { youtube?: string; preview: string; poster: string; /** Case-study hero + portfolio card only (webp with a -sm size); `poster` stays for work rows elsewhere. */ heroPoster?: string; durationISO: string; uploadDate?: string; aspect?: "16/9" | "9/16" };
  frames?: Record<string, Frame[]>;
  credits: string[];
  services: string[];
  related: string[];
  /** Not approved by the owner: page stays reachable, noindex, listed nowhere. Delete the field to publish. */
  held?: boolean;
  /** Published, but only in the portfolio and on its own page: never auto-featured on service, city or home pages (Dolan, owner 2026-11-20). */
  notFeatured?: boolean;
  /** Extra footage groups on the case study (series episodes, animatic vs final). youtube is filled in after the owner's upload. */
  clips?: { id: string; title: string; accent: string; items: Clip[] }[];
};
export type Clip = { title: string; poster: string; posterSm: string; preview: string; youtube: string; duration: string; alt?: string; tags?: string[]; /** false: case study page only, not the /animation-portfolio/ grid. */ portfolio?: boolean };

let cache: Work[] | null = null;

/** Case-study data files (content/work/*.json), one per approved project. */
function everyWork(): Work[] {
  if (cache) return cache;
  const dir = join(process.cwd(), "content/work");
  cache = readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")) as Work);
  return cache;
}

export const allWork = () => everyWork().filter((w) => !w.held);
export const workByPath = (path: string) => everyWork().find((w) => w.path === path) ?? null;
export const workRoutes = () => everyWork().filter((w) => w.path.startsWith("/work/"));
