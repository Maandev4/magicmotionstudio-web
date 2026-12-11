import { llmsText } from "@/lib/pricingText";

// /llms.txt (CLAUDE.md Phase 5): services, key URLs and a link to /pricing.md, prices from content/pricing.json.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsText(), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
