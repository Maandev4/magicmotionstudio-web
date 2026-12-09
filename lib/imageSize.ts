import "server-only";
import { openSync, readSync, closeSync } from "node:fs";

/**
 * The pixel size of a local image, read from its own header at build time (owner, 2026-11-24: blog hero images need a
 * real `height` so the box is reserved before anything loads, instead of coming from whichever srcset candidate
 * arrives first). JPEG, PNG and WebP, which is every format the blog heroes use. No dependency: the optimiser's own
 * image library is not something app code should reach into, and a stored dimensions file would drift from the files.
 */
export function imageSize(file: string): { width: number; height: number } | null {
  let fd: number | undefined;
  try {
    fd = openSync(file, "r");
    const head = Buffer.alloc(64 * 1024);
    const n = readSync(fd, head, 0, head.length, 0);
    const buf = head.subarray(0, n);

    // PNG: IHDR is always the first chunk, width and height big-endian at 16 and 20.
    if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };

    // WebP: RIFF container, then VP8X (extended), VP8L (lossless) or VP8 (lossy).
    if (buf.length > 30 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
      const kind = buf.toString("ascii", 12, 16);
      if (kind === "VP8X") return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
      if (kind === "VP8L") {
        const b = buf.readUInt32LE(21);
        return { width: 1 + (b & 0x3fff), height: 1 + ((b >> 14) & 0x3fff) };
      }
      if (kind === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
      return null;
    }

    // JPEG: walk the segments to the first start-of-frame, whose payload carries the size.
    if (buf.length > 4 && buf.readUInt16BE(0) === 0xffd8) {
      let i = 2;
      while (i + 9 < buf.length) {
        if (buf[i] !== 0xff) {
          i++;
          continue;
        }
        const marker = buf[i + 1];
        // Standalone markers carry no length.
        if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
          i += 2;
          continue;
        }
        const len = buf.readUInt16BE(i + 2);
        // Any SOFn except the four that are not frame headers (DHT, JPG, DAC, RSTn handled above).
        if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc)
          return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
        if (len < 2) return null;
        i += 2 + len;
      }
    }
    return null;
  } catch {
    return null;
  } finally {
    if (fd !== undefined) closeSync(fd);
  }
}
