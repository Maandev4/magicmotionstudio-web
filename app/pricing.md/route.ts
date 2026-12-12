import { pricingMarkdown } from "@/lib/pricingText";

// Machine-readable pricing for AI tools (owner spec 2026-12-11), built from content/pricing.json.
export const dynamic = "force-static";

export function GET() {
  return new Response(pricingMarkdown(), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
