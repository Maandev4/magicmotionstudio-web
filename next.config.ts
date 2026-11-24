import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // URLs are frozen with a trailing slash (CLAUDE.md golden rule 1).
  trailingSlash: true,
  // proxy.ts adds the slash itself with a single 301 (matches live; Next's default is a 308 that would chain).
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  // AVIF first, then WebP (CLAUDE.md Phase 5: "Images: explicit width/height, AVIF/WebP"). Local files under
  // public/wp-content/uploads keep their paths; only the bytes the browser downloads change.
  images: { formats: ["image/avif", "image/webp"] },
  // Lets a local production build (Lighthouse) live next to the dev server: NEXT_DIST_DIR=.next-prod.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
