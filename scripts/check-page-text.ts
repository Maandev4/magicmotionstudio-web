/**
 * Page leak gate (owner 2026-12-22). Shared components and shared JSON (for example the explainer page's trust band,
 * which the live service template reuses) can change many pages at once. PR #44 changed one page on purpose and 45 by
 * accident, and no other check noticed.
 *
 * For every built page in .next/server/app this hashes, inside <main> only (site header, menu and footer are ignored):
 *   - text:   the visible text (scripts and styles removed, whitespace collapsed)
 *   - markup: the HTML without scripts, styles and hashed /_next/static asset URLs
 * and compares them with baseline/page-text.json, the snapshot of the last release.
 *
 * A changed page fails the build unless baseline/approved-text-changes.json lists it:
 *   { "changes": [ { "path": "/explainer-video-production/", "reason": "...", "source": "owner 2026-12-22" } ] }
 * "path" may end in * to cover a prefix (e.g. "/explainer-video-production-*").
 *
 * Release step (after staging → main): `npm run page-text -- --update` writes the new snapshot and empties the approvals.
 * Runs after `next build` (npm "postbuild"); skips with a note when there is no snapshot yet.
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = ".next/server/app";
const SNAP = "baseline/page-text.json";
const APPROVED = "baseline/approved-text-changes.json";
const update = process.argv.includes("--update");

type Snap = Record<string, { text: string; markup: string }>;
type Approval = { path: string; reason: string; source?: string };

if (!existsSync(ROOT)) {
  console.error("page-text: no build output, run next build first");
  process.exit(1);
}

const files: string[] = [];
const walk = (d: string) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) files.push(p);
  }
};
walk(ROOT);

const sha = (s: string) => createHash("sha1").update(s).digest("hex").slice(0, 16);
const strip = (html: string) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
const pathOf = (f: string) => {
  const r = relative(ROOT, f).replace(/\.html$/, "");
  return r === "index" ? "/" : `/${r}/`;
};

const now: Snap = {};
for (const f of files) {
  const path = pathOf(f);
  if (/^\/(_not-found|_global-error|404|500)\/$/.test(path)) continue;
  // Only the page's own content: <main>. The header, menu and footer are shared site chrome, so a nav or footer link
  // would otherwise "change" every page and push PRs into a blanket "/*" approval, which hides real leaks (2026-12-26).
  const full = readFileSync(f, "utf8");
  const m = full.match(/<main[\s>][\s\S]*<\/main>/);
  const html = strip(m ? m[0] : full);
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  // React's empty text separators (<!-- -->) sit between adjacent text nodes and can appear or not from one build to the
  // next with no code or content change (/anime-animation-studio/ compare table, 2026-12-27). They carry no text, and the
  // text hash above is unaffected, so dropping them only removes build noise from the markup hash.
  const markup = html.replace(/\/_next\/static\/[^"'\s)]+/g, "").replace(/<!-- -->/g, "").replace(/\s+/g, " ");
  now[path] = { text: sha(text), markup: sha(markup) };
}

if (update) {
  const sorted = Object.fromEntries(Object.entries(now).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(SNAP, JSON.stringify(sorted, null, 1) + "\n");
  writeFileSync(APPROVED, JSON.stringify({ changes: [] }, null, 1) + "\n");
  console.log(`page-text: snapshot written for ${Object.keys(now).length} pages; approvals cleared`);
  process.exit(0);
}

if (!existsSync(SNAP)) {
  console.log("page-text: no snapshot yet (run `npm run page-text -- --update` on a release build); skipped");
  process.exit(0);
}

const snap: Snap = JSON.parse(readFileSync(SNAP, "utf8"));
const approvals: Approval[] = existsSync(APPROVED) ? JSON.parse(readFileSync(APPROVED, "utf8")).changes ?? [] : [];
const approved = (p: string) =>
  approvals.find((a) => (a.path.endsWith("*") ? p.startsWith(a.path.slice(0, -1)) : a.path === p));

const fails: string[] = [];
const ok: string[] = [];
for (const [path, h] of Object.entries(now)) {
  const before = snap[path];
  if (!before) {
    ok.push(`${path} (new page)`);
    continue;
  }
  const what = [before.text !== h.text && "text", before.markup !== h.markup && "markup"].filter(Boolean).join("+");
  if (!what) continue;
  if (approved(path)) ok.push(`${path} (${what}, approved)`);
  else fails.push(`${path} (${what})`);
}
const gone = Object.keys(snap).filter((p) => !now[p]);

console.log(`page-text: ${Object.keys(now).length} pages vs last release; ${ok.length} approved/new, ${fails.length} unapproved changes${gone.length ? `, ${gone.length} pages gone` : ""}`);
for (const x of ok) console.log(`  ok    ${x}`);
for (const x of gone) console.log(`  gone  ${x}`);
for (const x of fails) console.log(`  FAIL  ${x}`);
if (fails.length || gone.length) {
  console.error(
    "page-text: pages changed that this PR does not list. If a shared component or shared JSON changed, it leaked;" +
      " otherwise add each page to baseline/approved-text-changes.json with a reason.",
  );
  process.exit(1);
}
