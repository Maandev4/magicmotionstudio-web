import "server-only";
import { existsSync, readdirSync, readFileSync } from "node:fs";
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
/** The sentence before `at` names the first plan (old name Launch, or its current name) and no other plan, so a single count there is Launch's. */
const aboutLaunch = (all: string, at: number) => {
  const before = all.slice(Math.max(0, at - 400), at).split(/[.!?]\s|<\/(?:p|li|h\d)>|<tr>/).pop() ?? "";
  return (/\bLaunch\b/.test(before) || before.includes(L.name)) && !/\b(Growth|Premium)\b/.test(before);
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
      `<tr><td>$1${P.name}</td>$2<td>Everything in ${G.name}, faster: ${P.delivery.toLowerCase()} for 60 seconds, subtitles in 2 languages and ${P.revisions} revision rounds per stage.</td></tr>`,
  ],
  // Two plans → three.
  [new RegExp(String.raw`\bBoth the (?:Launch|${L.name}) and Growth plans (include|cover)\b`, "g"), `${L.name}, ${G.name} and ${P.name} all $1`],
  [new RegExp(String.raw`\bboth the (?:Launch|${L.name}) and Growth plans\b`, "g"), `all three plans (${L.name}, ${G.name} and ${P.name})`],
  [new RegExp(String.raw`\brecommend (?:Launch|${L.name}) or Growth\b`, "g"), `recommend ${L.name}, ${G.name} or ${P.name}`],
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

/**
 * Social cuts (1:1 and 9:16) are Growth and Premium only (owner 2026-12-12). These run after a page's own edits
 * ("late"), because some live-page edits search for text that contains them.
 */
const GP = `${G.name} and ${P.name}`;
const LATE: [RegExp, string][] = [
  [/Every delivery package includes: MP4 \(web-optimized H\.264\), MOV \(broadcast quality ProRes\), 1:1 square cut for Instagram and Facebook, and 9:16 vertical cut/g, `Every delivery package includes MP4 (web-optimized H.264) and MOV (broadcast quality ProRes); ${GP} add a 1:1 square cut for Instagram and Facebook and a 9:16 vertical cut`],
  [/Every project includes MP4 \(web-optimised\), MOV \(broadcast quality\), 1:1 square cut for Instagram and Facebook, and 9:16 vertical cut/g, `Every project includes MP4 (web-optimised) and MOV (broadcast quality); ${GP} add a 1:1 square cut for Instagram and Facebook and a 9:16 vertical cut`],
  [/Final delivery includes all aspect ratio cuts: 16:9 for web and YouTube, 1:1 for Instagram and LinkedIn, and 9:16 vertical for TikTok, Reels, and YouTube Shorts\./g, `Final delivery includes the 16:9 master for web and YouTube; on ${GP} it also includes 1:1 for Instagram and LinkedIn and 9:16 vertical for TikTok, Reels, and YouTube Shorts.`],
  [/Final delivery includes 16:9, 1:1, and 9:16 formats plus the original project file\./g, `Final delivery includes the 16:9 master plus the original project file, with 1:1 and 9:16 formats on ${GP}.`],
  [/Every delivery includes 16:9 web, 1:1 social, and 9:16 vertical cuts/g, `Every delivery includes a 16:9 web master; ${GP} add 1:1 social and 9:16 vertical cuts`],
  [/Every production includes exports for all agreed platforms: 16:9 for web, 9:16 for social, 1:1 for Instagram, GIF for email, WebM for web performance\./g, `Every production includes exports for the agreed platforms: 16:9 for web, GIF for email and WebM for web performance, plus 9:16 for social and 1:1 for Instagram on ${GP}.`],
  [/(<td>Social cuts 1:1 \+ 9:16<\/td><td><span>)Included (?:in every package|on the Growth plan)(<\/span>)/g, `$1Included on ${GP}$2`],
  [/(<td>Social cuts included<\/td><td><span>)1:1 and 9:16 included(<\/span>)/g, `$11:1 and 9:16 on ${GP}$2`],
  [/Social cuts: 1:1 and 9:16 included/g, `Social cuts: 1:1 and 9:16 on ${GP}`],
  [/Script, voiceover, and social cuts all included\./g, `Script, voiceover, and social cuts all included on ${GP}.`],
  [/Every video includes a social cut for paid advertising/g, `${GP} include a social cut for paid advertising`],
  [/This is why all (<a href="\/motion-graphics-services\/">motion graphics<\/a>) and explainer video packages at Magic Motion Studio include all aspect ratios and a 15-second social cut as standard\./g, `This is why the ${GP} $1 and explainer video plans at Magic Motion Studio include all aspect ratios and a 15-second social cut as standard.`],
  [/(1:1, 9:16\)<\/td><td><span>Usually extra<\/span><\/td><td><span>)Included in every delivery(<\/span>)/g, `$1Included on ${GP}$2`],
];

/** `late`: also the social-cut rules (after a live page's own edits, or at load for pages without a live config). */
export function planWording(text: string, late = true) {
  const base = RULES.reduce((s, [re, to]) => s.replace(re, to as string), text);
  return late ? LATE.reduce((s, [re, to]) => s.replace(re, to), base) : base;
}

/** A page with a live service config (content/services): its own edits run later, so late rules wait for them. */
export function hasLiveConfig(path: string) {
  return existsSync(join(process.cwd(), "content/services", `${path.split("/").filter(Boolean).join("/")}.json`));
}

/** Deep version for a page document (head, H1, sections, schema). */
export function planWordingDeep(n: unknown, late = true): unknown {
  if (typeof n === "string") return planWording(n, late);
  if (Array.isArray(n)) return n.map((x) => planWordingDeep(x, late));
  if (n && typeof n === "object") return Object.fromEntries(Object.entries(n).map(([k, v]) => [k, planWordingDeep(v, late)]));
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
