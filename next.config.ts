import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // URLs are frozen with a trailing slash (CLAUDE.md golden rule 1).
  trailingSlash: true,
  // proxy.ts adds the slash itself with a single 301 (matches live; Next's default is a 308 that would chain).
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  // AVIF first, then WebP (CLAUDE.md Phase 5: "Images: explicit width/height, AVIF/WebP"). Local files under
  // public/wp-content/uploads keep their paths; only the bytes the browser downloads change.
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 31536000 },
  // Inline critical CSS directly into static HTML to eliminate render-blocking stylesheet round-trips (~1s LCP/FCP win on mobile).
  experimental: { inlineCss: true },
  async headers() {
    const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      { source: "/wall/:path*", headers: immutable },
      { source: "/video/:path*", headers: immutable },
      { source: "/work/:path*", headers: immutable },
      { source: "/work-assets/:path*", headers: immutable },
      { source: "/process/:path*", headers: immutable },
      { source: "/brand/:path*", headers: immutable },
      { source: "/blog-img/:path*", headers: immutable },
      { source: "/wp-content/uploads/:path*", headers: immutable },
    ];
  },
  // Lets a local production build (Lighthouse) live next to the dev server: NEXT_DIST_DIR=.next-prod.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
