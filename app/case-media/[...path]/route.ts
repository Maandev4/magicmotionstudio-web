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
const NOT_FOUND = "Not found";
const notFoundHeaders = { "Content-Type": "text/plain;charset=UTF-8", "X-Robots-Tag": "noindex, nofollow" };
/** 404. For HEAD: the same headers as GET's 404, with no body. */
const notFound = (head = false) =>
  head
    ? new Response(null, { status: 404, headers: { ...notFoundHeaders, "Content-Length": String(NOT_FOUND.length) } })
    : new Response(NOT_FOUND, { status: 404, headers: notFoundHeaders });
type Params = { params: Promise<{ path: string[] }> };

/** The file a request names, or null (no preview, outside private-media/, or missing). */
async function lookup({ params }: Params) {
  if (!casePreview) return null;
  const rel = normalize((await params).path.join("/"));
  const file = join(ROOT, rel);
  if (!file.startsWith(ROOT + sep) || !existsSync(file)) return null;
  const size = statSync(file).size;
  const type = TYPES[file.split(".").pop() ?? ""] ?? "application/octet-stream";
  const headers = { "Content-Type": type, "Accept-Ranges": "bytes", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };
  return { file, size, headers };
}

/** Same status and headers as GET, no body, and the file is never opened (owner 2026-12-30). */
export async function HEAD(_req: Request, ctx: Params) {
  const found = await lookup(ctx);
  if (!found) return notFound(true);
  return new Response(null, { headers: { ...found.headers, "Content-Length": String(found.size) } });
}

export async function GET(req: Request, ctx: Params) {
  const found = await lookup(ctx);
  if (!found) return notFound();
  const { file, size, headers } = found;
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
