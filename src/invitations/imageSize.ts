import { readFileSync } from "node:fs";
import path from "node:path";
import { cacheLife } from "next/cache";

export type Dims = { width: number; height: number };

/**
 * Width and height of an image, read from its file header. Works for WebP, PNG and JPEG.
 * Runs on the server while the page is built, so the gallery knows each photo's shape before it loads.
 * Returns null when the file can't be read (the caller then falls back to 3:2).
 */
export function readDims(buf: Buffer): Dims | null {
  // PNG
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  // WebP
  if (buf.length > 30 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const kind = buf.toString("ascii", 12, 16);
    if (kind === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (kind === "VP8L") {
      return {
        width: 1 + (((buf[22] & 0x3f) << 8) | buf[21]),
        height: 1 + (((buf[24] & 0x0f) << 10) | (buf[23] << 2) | ((buf[22] & 0xc0) >> 6)),
      };
    }
    if (kind === "VP8X") {
      return {
        width: 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16)),
        height: 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16)),
      };
    }
    return null;
  }
  // JPEG: walk the markers until the frame header
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) {
        i++;
        continue;
      }
      const marker = buf[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  return null;
}

/**
 * Dimensions of a file in /public, given its URL path like "/couples/demo/gallery-1.webp".
 * "use cache" tells Next 16 (Cache Components) that reading the file is safe to do while building,
 * and keeps the answer so each photo is only read once.
 */
export async function publicImageDims(src: string): Promise<Dims | null> {
  "use cache";
  cacheLife("max");
  try {
    const d = readDims(readFileSync(path.join(process.cwd(), "public", src)));
    return d && d.width > 0 && d.height > 0 ? d : null;
  } catch {
    return null;
  }
}