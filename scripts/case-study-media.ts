/**
 * Media for the standard case studies (content/work, layout "standard"). Originals stay in private-media/ (git-ignored).
 *   npm run case-media -- publish <slug>   copy an APPROVED case study's media to public/work-assets/<mediaKey>/
 *   npm run case-media -- unpublish <slug> remove it from public/ again
 *   npm run case-media -- status           list each case study, its switch and where its media is
 * Anonymous case studies publish only the frames and films not marked "identifying".
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";

type Std = { mediaKey: string; films: { file: string; poster: string; identifying?: boolean; captions: { file: string }[] }[]; gallery: { file: string; identifying?: boolean }[] };
type W = { slug: string; layout?: string; approved?: boolean; anonymous?: boolean; standard?: Std };

const works = readdirSync("content/work")
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync(join("content/work", f), "utf8")) as W)
  .filter((w) => w.layout === "standard");
const [cmd, slug] = process.argv.slice(2);
const sm = (f: string) => f.replace(/\.webp$/, "-sm.webp");

if (cmd === "status" || !cmd) {
  for (const w of works) console.log(`${w.slug.padEnd(32)} approved=${w.approved === true}  anonymous=${w.anonymous === true}  public=${existsSync(join("public/work-assets", w.standard!.mediaKey))}`);
  process.exit(0);
}
const w = works.find((x) => x.slug === slug);
if (!w) throw new Error(`No standard case study "${slug}". Known: ${works.map((x) => x.slug).join(", ")}`);
const s = w.standard!;
const dest = join("public/work-assets", s.mediaKey);
if (cmd === "unpublish") {
  rmSync(dest, { recursive: true, force: true });
  console.log(`removed ${dest}`);
} else if (cmd === "publish") {
  if (w.approved !== true) throw new Error(`${slug} is not approved: set "approved": true in content/work/${slug}.json first.`);
  const keep = (x: { identifying?: boolean }) => !(w.anonymous && x.identifying);
  const files = [
    ...s.films.filter(keep).flatMap((f) => [f.file, f.poster, sm(f.poster), ...f.captions.map((c) => c.file)]),
    ...s.gallery.filter(keep).flatMap((g) => [g.file, sm(g.file)]),
  ];
  rmSync(dest, { recursive: true, force: true });
  mkdirSync(dest, { recursive: true });
  for (const f of new Set(files)) copyFileSync(join("private-media", s.mediaKey, f), join(dest, f));
  console.log(`copied ${new Set(files).size} files to ${dest}`);
} else throw new Error(`Unknown command ${cmd}`);
