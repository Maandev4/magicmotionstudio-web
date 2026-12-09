import { readFileSync } from "node:fs";
import { join } from "node:path";
import { isProduction } from "@/lib/env";

// Production serves the live robots.txt verbatim; staging blocks everything.
const production = readFileSync(join(process.cwd(), "content/robots.production.txt"), "utf8");

export const dynamic = "force-static";

export function GET() {
  return new Response(isProduction ? production : "User-agent: *\nDisallow: /\n", {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
