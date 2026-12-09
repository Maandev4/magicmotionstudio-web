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

warnings.forEach((w) => console.warn("warn ", w));
errors.forEach((e) => console.error("error", e));
console.log(`content validator: ${docs.length} files, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
