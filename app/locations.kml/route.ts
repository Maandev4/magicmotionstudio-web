import { readFileSync } from "node:fs";
import { join } from "node:path";

const kml = readFileSync(join(process.cwd(), "content/locations.kml"), "utf8");

export const dynamic = "force-static";

export function GET() {
  return new Response(kml, { headers: { "content-type": "application/vnd.google-earth.kml+xml; charset=utf-8" } });
}
