# Git + automated deployment

Goal: create or edit a page, push, and it goes live automatically, with checks that block anything that would hurt SEO.

## 1. Setup (Claude Code does this; the owner only clicks "Authorize")

1. **GitHub:** private repo `magicmotionstudio-web`. Branches: `main` = production, `staging` = staging.
   Protect `main`: changes arrive via pull request only, and the checks below must pass.
2. **Vercel:** import the repo.
   - Push/merge to `main` → deploys to **magicmotionstudio.com** (`SITE_ENV=production`).
   - Push to `staging` → **staging.magicmotionstudio.com** (noindex + basic auth).
   - Every pull request → its own private **preview URL** to review before merging.
   - Instant rollback: Vercel → Deployments → "Promote" the previous one (≈ 10 seconds).
3. Secrets live in Vercel's Environment Variables and GitHub Secrets, never in the repo.

## 2. Adding a page = adding one file

- Service, industry, city, landing page: `content/pages/{slug}.json` (or `.mdx`) using the page schema.
- Blog post: `content/posts/{slug}.mdx` with front-matter (title, description, date, category, author, cover).
- Case study: `content/work/{slug}.json` + video/stills (see CONTENT-STRATEGY §4).
- Automatic on build: route, metadata, canonical, breadcrumbs, schema, sitemap entry + `lastmod`, RSS, internal "related" links,
  OG image (generated with `next/og`), video sitemap entry.
- Helper: `npm run new:page -- --type=service --slug=government-explainer-video` scaffolds the file with required fields.

Optional for non-developers: a git-based CMS (**Keystatic** or **TinaCMS**) at `/admin`. Editors write in a visual editor,
and it saves by committing to git, so the same pipeline and checks apply. (Sanity/Payload work too but add a database.)

## 3. Checks on every push (GitHub Actions; a failure blocks the merge)

1. `npm run build` + TypeScript + lint
2. **Content validator:** required fields present; title 30–60 chars and unique; description 70–160 and unique; exactly one H1;
   slug lowercase with trailing slash; no duplicate slugs; images have alt text; every internal link resolves (no 404s, no redirect hops);
   no betting/casino terms or hidden outbound links (see SEO-AUDIT §7).
3. **URL safety:** fails if any URL that exists in production (or in `baseline/live.json`) disappears without a 301 entry in
   `content/redirects.json`. Renaming a slug therefore forces a redirect.
4. **Schema check:** JSON-LD validates (schema-dts types); VideoObject has all required fields.
5. **SEO parity** (on the preview URL) for the top-20 GSC pages: title/H1/canonical/robots unchanged unless listed in `content/changes.md`.
6. **Lighthouse CI** (mobile) on changed pages: Performance ≥ 90, SEO = 100, Accessibility ≥ 95.
7. Playwright smoke test: home, one service page, quote form submits on preview.

## 4. After a production deploy (automatic)

- Ping **IndexNow** (Bing, Yandex, and AI search engines that use it) with the new and changed URLs.
- Sitemaps update automatically. Google finds them through `sitemap_index.xml`. For important new pages, request indexing in
  GSC's URL Inspection, since Google offers no general instant-indexing API for normal pages.
- Post a deploy summary (changed URLs) to Slack/email if wanted.
- Weekly scheduled job: crawl production, flag 404s, broken links, missing meta, CWV regressions; open a GitHub issue if anything is found.

## 5. Day-to-day workflow

```
git checkout -b add-government-page
# create content/pages/government-explainer-video.json (or ask Claude Code to)
git push -u origin add-government-page   →  preview URL + all checks run
# review the preview, merge the PR          →  live on magicmotionstudio.com in ~1–2 minutes
```
Small text fixes can be made directly with Claude Code: "Update the pricing FAQ, open a PR." Then review and merge.

## 6. Free-plan safeguards (owner decision 2026-11-02, replaces branch protection)

- Flow: feature branch → PR into `staging` → PR `staging` → `main`. Never push to `main` directly.
- Merge into `main` only when every CI check is green **and** the owner has said "approve".
- `.husky/pre-push` blocks pushes to `main` and runs lint, types, content validator and build before any push.
- `.github/workflows/ci.yml` runs all checks on every PR; fix any failure before asking to merge.
- Vercel: production deploys only from `main`; `staging` and PRs get preview URLs; no auto-promote.
- Every PR into `main` carries the checklist in `.github/pull_request_template.md`.
