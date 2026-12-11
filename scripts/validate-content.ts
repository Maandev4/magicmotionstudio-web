/**
 * Content validator (docs/DEPLOYMENT.md §3.2). Exits non-zero on any error.
 * Checks content/pages/*.json and content/posts/*.json.
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

type Doc = {
  path?: string;
  h1?: string;
  seo?: { title?: string; description?: string };
  sections?: unknown[];
};

const SPAM = /vizebet|casino|bahis|betting|slot gacor|poker|jackpot/i;
const errors: string[] = [];
const warnings: string[] = [];
const docs: { file: string; doc: Doc }[] = [];

for (const dir of ["content/pages", "content/posts"]) {
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const file = join(dir, f);
    try {
      docs.push({ file, doc: JSON.parse(readFileSync(file, "utf8")) });
    } catch (e) {
      errors.push(`${file}: invalid JSON (${e})`);
    }
  }
}

const seen = { path: new Map<string, string>(), title: new Map<string, string>(), desc: new Map<string, string>() };
for (const { file, doc } of docs) {
  const p = doc.path;
  if (!p) errors.push(`${file}: missing path`);
  else {
    if (p !== p.toLowerCase()) errors.push(`${file}: path not lowercase (${p})`);
    if (!p.endsWith("/")) errors.push(`${file}: path missing trailing slash (${p})`);
    if (seen.path.has(p)) errors.push(`${file}: duplicate path ${p} (also ${seen.path.get(p)})`);
    seen.path.set(p, file);
  }
  const t = doc.seo?.title;
  const d = doc.seo?.description;
  if (!t) errors.push(`${file}: missing seo.title`);
  if (!d) errors.push(`${file}: missing seo.description`);
  if (!doc.h1) errors.push(`${file}: missing h1`);
  // Lengths and uniqueness are warnings: imported live values must stay byte-identical (CLAUDE.md rule 3).
  if (t && (t.length < 30 || t.length > 60)) warnings.push(`${file}: title ${t.length} chars`);
  if (d && (d.length < 70 || d.length > 160)) warnings.push(`${file}: description ${d.length} chars`);
  if (t && seen.title.has(t)) warnings.push(`${file}: duplicate title with ${seen.title.get(t)}`);
  if (d && seen.desc.has(d)) warnings.push(`${file}: duplicate description with ${seen.desc.get(d)}`);
  if (t) seen.title.set(t, file);
  if (d) seen.desc.set(d, file);
  const raw = JSON.stringify(doc);
  if (SPAM.test(raw)) errors.push(`${file}: contains betting/casino term (${raw.match(SPAM)![0]})`);
  const h1s = raw.match(/<h1[\s>]/gi)?.length ?? 0;
  if (h1s > 0) errors.push(`${file}: ${h1s} <h1> inside sections; the template renders the only H1`);
  for (const m of raw.matchAll(/<img\b[^>]*>/gi)) if (!/\balt=\\"[^"\\]/.test(m[0])) errors.push(`${file}: image without alt: ${m[0].slice(0, 80)}`);
}

// Standard case studies (content/work, layout "standard"; owner 2026-12-10). The permission switch is "approved".
// Unapproved: no media in public/ (the repo is public). Approved: every referenced file is in public/work-assets/.
// Every one: own path, unique title/description, no collision with an imported page, alt text on every frame.
for (const f of readdirSync("content/work").filter((f) => f.endsWith(".json"))) {
  const file = join("content/work", f);
  const w = JSON.parse(readFileSync(file, "utf8"));
  if (w.layout !== "standard") continue;
  const s = w.standard;
  if (typeof w.approved !== "boolean") errors.push(`${file}: "approved" must be true or false`);
  if (!w.seo?.title || !w.seo?.description) errors.push(`${file}: missing seo.title or seo.description`);
  if (seen.path.has(w.path)) errors.push(`${file}: path ${w.path} already used by ${seen.path.get(w.path)}`);
  if (seen.title.has(w.seo?.title)) errors.push(`${file}: duplicate title with ${seen.title.get(w.seo.title)}`);
  if (seen.desc.has(w.seo?.description)) errors.push(`${file}: duplicate description with ${seen.desc.get(w.seo.description)}`);
  seen.path.set(w.path, file); seen.title.set(w.seo?.title, file); seen.desc.set(w.seo?.description, file);
  if (`${s.h1.lead} ${s.h1.accent}`.trim() === w.seo?.title) errors.push(`${file}: H1 must differ from the title`);
  for (const g of s.gallery) if (!g.alt?.trim()) errors.push(`${file}: frame ${g.file} without alt text`);
  for (const k of ["challenge", "approach", "script", "design", "finished"]) if (!s[k]?.length) errors.push(`${file}: empty section ${k}`);
  for (const r of s.results ?? []) if (!r.source) errors.push(`${file}: result without a source`);
  const pub = join("public/work-assets", s.mediaKey);
  if (w.approved !== true && existsSync(pub)) errors.push(`${file}: not approved, but ${pub} exists (unapproved media must stay out of public/)`);
  if (w.approved === true) {
    const files = [...s.films.flatMap((x: { file: string; poster: string; captions: { file: string }[] }) => [x.file, x.poster, x.poster.replace(/\.webp$/, "-sm.webp"), ...x.captions.map((c) => c.file)]), ...s.gallery.flatMap((g: { file: string }) => [g.file, g.file.replace(/\.webp$/, "-sm.webp")])];
    for (const m of files) if (!existsSync(join(pub, m))) errors.push(`${file}: approved, but ${join(pub, m)} is missing (run npm run case-media -- publish ${w.slug})`);
  }
}

warnings.forEach((w) => console.warn("warn ", w));
errors.forEach((e) => console.error("error", e));
console.log(`content validator: ${docs.length} files, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
