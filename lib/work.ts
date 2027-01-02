import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { isProduction } from "@/lib/env";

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
  /** Same text as `approach` with in-text links, for display only (PR G, owner 2027-01-02); `approach` stays plain for every other use. */
  approachHtml?: string;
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
  /**
   * Permission switch (owner 2026-12-10), set on the standard case studies only. Until it is true the page, its media, its
   * cards and every link to it exist in the local preview only (CASE_STUDY_PREVIEW=1, never with SITE_ENV=production):
   * production builds leave the page out (404) and out of the sitemap, and the media stay in the gitignored private-media/.
   */
  approved?: boolean;
  /** Removes the client's name, logo, face and identifying frames from the page, metadata, schema and file names. */
  anonymous?: boolean;
  /** "standard": the case-study layout built from this file alone (components/case-study/StandardCaseStudy.tsx). */
  layout?: "standard";
  standard?: StandardCase;
  /** Work row for service pages that list this project (LiveServiceTemplate caseRows). */
  row?: { headline: string; story: string; stats?: { value: string; label: string }[] };
};
export type Clip = { title: string; poster: string; posterSm: string; preview: string; youtube: string; duration: string; alt?: string; tags?: string[]; /** false: case study page only, not the /animation-portfolio/ grid. */ portfolio?: boolean };

/** One film on a standard case study (a project can have several parts). File names never carry the client's name. */
export type Film = {
  title: string;
  file: string;
  poster: string;
  duration: string;
  durationISO: string;
  /** Real publication date of the hosted file or YouTube upload. Absent: no VideoObject is emitted. */
  uploadDate?: string;
  youtube?: string;
  captions: { file: string; lang: string; label: string; default?: boolean }[];
  /** Shows the client's name, logo or a person's face: removed in anonymous mode. */
  identifying?: boolean;
};

export type StandardCase = {
  /** Folder under private-media/ (preview) and public/work-assets/ (approved). Neutral: no client name. */
  mediaKey: string;
  h1: { lead: string; accent: string };
  eyebrow: string;
  quickFacts: { industry: string; audience: string; length: string; style: string; language: string; role: string };
  challenge: string[];
  approach: string[];
  script: string[];
  design: string[];
  finished: string[];
  /** Only real, sourced results. Empty: no Results section. */
  results: { text: string; source: string }[];
  films: Film[];
  gallery: { file: string; alt: string; caption: string; w: number; h: number; identifying?: boolean }[];
  transcript: { kind: "transcript" | "summary"; heading: string; note?: string; parts: { heading?: string; paragraphs: string[] }[] };
  links: { service: { href: string; label: string }; related: { href: string; label: string }; pricing: { href: string; label: string } };
  /** Anonymous mode: every [find, replace] pair is applied to all text (page, metadata, schema, transcript). */
  anonymize?: [string, string][];
  /** Facts the page leaves out because the source does not say them (shown to the owner, never on the page). */
  unknown?: string[];
};

/**
 * Local preview of unapproved case studies: on only with CASE_STUDY_PREVIEW=1 and never in a production build.
 * Staging deployments do not set it, so unapproved pages stay out of them too (owner 2026-12-10: "local preview only").
 */
export const casePreview = !isProduction && process.env.CASE_STUDY_PREVIEW === "1";

/** Legacy case studies carry no `approved` field and are published; the standard ones must be approved explicitly. */
const visible = (w: Work) => w.approved !== false || casePreview;

/** Where a standard case study's media is served: public/work-assets/ once approved, the preview-only route before. */
export const mediaSrc = (w: Pick<Work, "approved">, key: string, file: string) =>
  w.approved === true ? `/work-assets/${key}/${file}` : `/case-media/${key}/${file}`;

const smOf = (file: string) => file.replace(/\.webp$/, "-sm.webp");

/** Applies the anonymous replacements to every string in a value (file names are neutral already). */
function scrub<T>(value: T, pairs: [string, string][]): T {
  const fix = (s: string) => pairs.reduce((acc, [find, rep]) => acc.split(find).join(rep), s);
  const walk = (v: unknown): unknown =>
    typeof v === "string" ? fix(v) : Array.isArray(v) ? v.map(walk) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)])) : v;
  return walk(value) as T;
}

/** Fills the shared Work fields (poster, frames) from a standard case study, after the anonymous rules. */
function resolveStandard(raw: Work): Work {
  const s = raw.standard!;
  let w: Work = raw;
  if (raw.anonymous) {
    const { anonymize = [], ...rest } = s;
    const cleanStd: StandardCase = {
      ...scrub(rest, anonymize),
      anonymize,
      films: rest.films.filter((f) => !f.identifying).map((f) => scrub(f, anonymize)),
      gallery: rest.gallery.filter((g) => !g.identifying).map((g) => scrub(g, anonymize)),
    };
    w = { ...scrub({ ...raw, standard: undefined, client: undefined }, anonymize), standard: cleanStd };
  }
  const std = w.standard!;
  const src = (file: string) => mediaSrc(w, std.mediaKey, file);
  const poster = std.films[0]?.poster ?? std.gallery[0]?.file ?? "poster.webp";
  return {
    ...w,
    video: {
      ...w.video,
      youtube: std.films[0]?.youtube,
      poster: src(poster),
      heroPoster: src(poster),
      // No hover preview: a full film would load on hover. Cards show the poster and link to the case study.
      preview: "",
      durationISO: std.films[0]?.durationISO ?? w.video.durationISO,
      uploadDate: std.films[0]?.uploadDate,
    },
    frames: { gallery: std.gallery.map((g) => ({ src: src(g.file), alt: g.alt, w: g.w, h: g.h })) },
  };
}

export const standardSmSrc = (w: Work, file: string) => mediaSrc(w, w.standard!.mediaKey, smOf(file));
export const standardSrc = (w: Work, file: string) => mediaSrc(w, w.standard!.mediaKey, file);
/** The first film of a standard case study, for click-to-play rows (never preloaded). */
export const filmOf = (w: Work | null | undefined) => (w?.layout === "standard" && w.standard!.films[0] ? standardSrc(w, w.standard!.films[0].file) : undefined);

let cache: Work[] | null = null;

/** Case-study data files (content/work/*.json), one per project. */
function everyWork(): Work[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const dir = join(process.cwd(), "content/work");
  cache = readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")) as Work)
    .map((w) => (w.layout === "standard" ? resolveStandard(w) : w));
  return cache;
}

/** Every case study a visitor can reach in this build (unapproved standard ones only in the local preview). */
export const allWork = () => everyWork().filter((w) => !w.held && visible(w));
/** Legacy case studies by path (held ones stay reachable as noindex); standard ones only when visible. */
export const workByPath = (path: string) => everyWork().find((w) => w.path === path && (w.layout !== "standard" || visible(w))) ?? null;
export const workRoutes = () => everyWork().filter((w) => w.path.startsWith("/work/"));
/** Standard case studies that exist in this build (their routes are not WordPress docs). */
export const standardWork = () => allWork().filter((w) => w.layout === "standard");
/** Every standard case study, approved or not (validator and media scripts only). */
export const everyStandardWork = () => everyWork().filter((w) => w.layout === "standard");
