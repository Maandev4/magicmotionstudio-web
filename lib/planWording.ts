import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tier } from "@/lib/pricing";

/**
 * One plan description everywhere (owner 2026-12-12: "No page may describe a plan differently from the pricing page").
 * Imported copy and older approved edits still describe the two old plans ("both plans", "Standard"/"Pro",
 * "up to 3 revision rounds"). These exact-phrase rules bring that copy in line with content/pricing.json. They run
 * after the page edits (content/edits.json), like lib/founding.ts, and never on the AU pages, which keep their AUD
 * plans until the AU phase. scripts/check-plan-consistency.ts fails the build if any old wording is left.
 */
const L = tier("launch");
const G = tier("growth");
const P = tier("premium");
const span = `${L.revisions} to ${P.revisions}`;
/** The sentence before `at` names Launch (and no other plan), so a single count there is Launch's. */
const aboutLaunch = (all: string, at: number) => {
  const before = all.slice(Math.max(0, at - 400), at).split(/[.!?]\s|<\/(?:p|li|h\d)>|<tr>/).pop() ?? "";
  return /\bLaunch\b/.test(before) && !/\b(Growth|Premium)\b/.test(before);
};

const RULES: [RegExp, string | ((m: string, ...a: never[]) => string)][] = [
  // Old two-plan table on the /animation-studio-*/ city pages: Standard / Pro → Launch / Growth / Premium.
  [
    /<td>(Explainer, )?Standard<\/td>(<td>Published<\/td>)?<td>One complete 60 second animated (video|explainer)\. Script, storyboard, custom animation, professional voiceover, sound design and revisions, all included\.<\/td>/g,
    `<td>$1${L.name}</td>$2<td>One complete 60 second animated $3 from your approved script: storyboard, custom animation, professional voiceover, music and sound design, editable source files and ${L.revisions} revision rounds per stage.</td>`,
  ],
  [
    /<tr><td>(Explainer, )?Pro<\/td>(<td>Published<\/td>)?<td>Everything in Standard, plus 60 to 90 second runtime, (?:up to 3|3 to 5) revision rounds per stage, social resizes, cutdowns, animated GIFs, still images and source files\.<\/td><\/tr>/g,
    `<tr><td>$1${G.name}</td>$2<td>Everything done for you: the script written for you, storyboard, custom animation, professional voiceover, music and sound design, 15- and 30-second ad cutdowns, square and vertical versions, editable source files and ${G.revisions} revision rounds per stage.</td></tr>` +
      `<tr><td>$1${P.name}</td>$2<td>Everything in ${G.name}, faster: ${P.delivery.toLowerCase()} for 60 seconds, a dedicated project manager, subtitles in 2 languages and ${P.revisions} revision rounds per stage.</td></tr>`,
  ],
  // Two plans → three.
  [/\bBoth the Launch and Growth plans (include|cover)\b/g, `${L.name}, ${G.name} and ${P.name} all $1`],
  [/\bboth the Launch and Growth plans\b/g, `all three plans (${L.name}, ${G.name} and ${P.name})`],
  [/\brecommend Launch or Growth\b/g, `recommend ${L.name}, ${G.name} or ${P.name}`],
  [/\bBoth production plans\b/g, "All three production plans"],
  [/\bboth production plans\b/g, "all three production plans"],
  [/\bBoth plans\b/g, "All three plans"],
  [/\bboth plans\b/g, "all three plans"],
  // Revision rounds: 3, 4 or 5 per stage by plan, never a flat "up to 3" or "two rounds".
  // In a sentence about Launch, "up to 3" becomes Launch's own count.
  [/\b[Uu]p to 3 revision rounds\b/g, (_m: string, at: number, all: string) => (aboutLaunch(all, at) ? `${L.revisions} revision rounds` : `${span} revision rounds`)],
  [/\b[Uu]p to 3 rounds of revision(s?)\b/g, `${span} rounds of revision$1`],
  // A bare "3 revision rounds per stage" was the old flat rule; in a sentence about Launch it is right and stays.
  [/(?<!\bto |–)\b3 revision rounds per stage\b/g, (m: string, at: number, all: string) => (aboutLaunch(all, at) ? m : `${span} revision rounds per stage`)],
  [/\b[Tt]wo rounds of revisions(?= (?:are|included|at every))/g, `${span} rounds of revisions`],
  [/\bTwo revision rounds included\b/g, `${span} revision rounds included`],
  [/\bwith two included revision rounds at script and animation stages\b/g, `with ${span} included revision rounds per stage`],
];

export function planWording(text: string) {
  return RULES.reduce((s, [re, to]) => s.replace(re, to as string), text);
}

/** Deep version for a page document (head, H1, sections, schema). */
export function planWordingDeep(n: unknown): unknown {
  if (typeof n === "string") return planWording(n);
  if (Array.isArray(n)) return n.map(planWordingDeep);
  if (n && typeof n === "object") return Object.fromEntries(Object.entries(n).map(([k, v]) => [k, planWordingDeep(v)]));
  return n;
}

let au: Set<string> | null = null;
/** The AU pages (a service config with its own currency): their plan copy stays as published until the AU phase. */
export function isAuPage(path: string) {
  if (!au) {
    au = new Set();
    const dir = join(process.cwd(), "content/services");
    for (const f of readdirSync(dir)) {
      const d = JSON.parse(readFileSync(join(dir, f), "utf8")) as { currency?: string };
      if (d.currency) au.add(`/${f.replace(/\.json$/, "")}/`);
    }
  }
  return au.has(path);
}
