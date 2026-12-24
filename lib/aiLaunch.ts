/**
 * Launch flag for the 4 AI video pages (/ai-video-production/, /ai-commercial-production/,
 * /ai-video-cost/, /ai-animation-studio/).
 *
 * While false:
 * - Each /ai-*\/ page outputs <meta name="robots" content="noindex,nofollow">.
 * - All 4 pages stay out of all sitemaps, /llms.txt and /pricing.md.
 * - All 9 internal links (from /, /2d-animation-studio/, /explainer-video-pricing/,
 *   /saas-explainer-video/ and between the AI pages) stay hidden.
 *
 * Flip to true in this one file when real AI samples are uploaded and launch is approved.
 */
export const aiLaunch = false;

export const AI_PATHS = new Set<string>([
  "/ai-video-production/",
  "/ai-commercial-production/",
  "/ai-video-cost/",
  "/ai-animation-studio/",
]);

export const isAiPath = (path: string) => AI_PATHS.has(path);
