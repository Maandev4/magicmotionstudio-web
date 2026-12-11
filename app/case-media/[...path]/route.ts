import { createReadStream, existsSync, statSync } from "node:fs";
import { join, normalize, sep } from "node:path";
import { Readable } from "node:stream";
import { casePreview } from "@/lib/work";

/**
 * Media of unapproved case studies, for the local preview only (owner 2026-12-10). The files live in the gitignored
 * private-media/ folder, never in public/ and never in git. Anywhere else (production, staging, CI) this is a 404.
 */
export const dynamic = "force-dynamic";

const ROOT = join(process.cwd(), "private-media");
const TYPES: Record<string, string> = { webp: "image/webp", mp4: "video/mp4", vtt: "text/vtt; charset=utf-8", jpg: "image/jpeg", png: "image/png" };
const notFound = () => new Response("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex, nofollow" } });

export async function GET(req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  if (!casePreview) return notFound();
  const rel = normalize((await params).path.join("/"));
  const file = join(ROOT, rel);
  if (!file.startsWith(ROOT + sep) || !existsSync(file)) return notFound();
  const size = statSync(file).size;
  const type = TYPES[file.split(".").pop() ?? ""] ?? "application/octet-stream";
  const headers = { "Content-Type": type, "Accept-Ranges": "bytes", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };
  // Byte ranges, so the browser can seek a film without downloading all of it.
  const range = req.headers.get("range")?.match(/bytes=(\d*)-(\d*)/);
  if (range) {
    const start = range[1] ? Number(range[1]) : 0;
    const end = range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start >= size || start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    const body = Readable.toWeb(createReadStream(file, { start, end })) as ReadableStream;
    return new Response(body, { status: 206, headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) } });
  }
  return new Response(Readable.toWeb(createReadStream(file)) as ReadableStream, { headers: { ...headers, "Content-Length": String(size) } });
}
