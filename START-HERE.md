# Start here (for Usman)

This kit is the complete brief for Claude Code to rebuild magicmotionstudio.com in Next.js without losing SEO.

## 0. Do this first: security cleanup (see docs/SEO-AUDIT.md §7)
Your domain has ~39,600 spam backlinks with the anchor "vizebet" and ranks for that betting brand.
1. Run a Wordfence full scan and check Code Snippets for anything you didn't add. Change admin, hosting and database passwords and turn on 2FA.
2. Search Console → URL Inspection → `https://magicmotionstudio.com/` → *Test live URL* → *View tested page*, then search the HTML for "vizebet".
3. Search Console → Links → Top linking sites → *Export*, then have Claude Code build a disavow file from it and upload it in Google's Disavow tool.

## 0b. Projects for case studies
Put each project in `projects/{project-name}/` inside the Claude Code folder: the final video (highest quality), 5–10 stills
(styleframes, storyboard, final frames), and a `brief.txt` with client, industry, city, year, the problem, what you made,
results (only real numbers), a client quote, and **whether the client approved being named**. Claude Code builds the case studies from these.

## 1. Prepare (10 minutes)
1. **WordPress Application Password:** WP Admin → Users → Profile → *Application Passwords* → name it "nextjs-import" → copy it.
   (You can revoke it after launch. Don't paste it into any chat; put it only in `.env.local`.)
2. **Search Console export:** Performance → Search results → Last 16 months → Export → CSV. Save it into `baseline/` in the project.
3. Accounts: Vercel (hosting), Resend (contact-form email), Cloudflare Turnstile (spam protection). All have free tiers.

## 2. Start the project in Claude Code
```bash
mkdir magicmotionstudio && cd magicmotionstudio
# copy CLAUDE.md, START-HERE.md and docs/ from this kit into this folder
claude
```

## 3. Paste these prompts one at a time, and review after each

1. `Read CLAUDE.md and all docs/. Then ask me the "Questions to ask the owner" and anything else you need before starting.`
2. `Phase 1: scaffold the project and build scripts/seo-baseline.ts, then crawl the live site and show me a summary.`
3. `Phase 2 + 3: build the importer, media download and redirect builder. Run them and show me the text-parity report.`
4. `Phase 4: build the design system and all templates per docs/DESIGN.md. Start with the homepage and show me screenshots.`
5. `Phase 5: SEO layer. Then Phase 6: run every verification gate and fix until all pass.`
6. `Deploy to staging per docs/LAUNCH-RUNBOOK.md section B.`

Go live only when step 6 is fully green and you've reviewed staging yourself. Then follow section C of the runbook.
