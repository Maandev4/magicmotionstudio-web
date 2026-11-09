import { allDocs } from "@/lib/content";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const posts = [...allDocs().values()].filter((d) => d.type === "post").sort((a, b) => b.date.localeCompare(a.date)).slice(0, 20);
  const items = posts.map(
    (p) => `    <item><title>${esc(p.title)}</title><link>${SITE_URL}${p.path}</link><guid>${SITE_URL}${p.path}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${esc(p.seo.description)}</description></item>`,
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>Magic Motion Studio</title>\n    <link>${SITE_URL}/</link>\n    <description>Explainer video and animation guides from Magic Motion Studio.</description>\n${items.join("\n")}\n  </channel>\n</rss>\n`;
  return new Response(body, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
