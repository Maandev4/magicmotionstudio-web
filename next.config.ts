import type { NextConfig } from "next";

const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.ytimg.com https://www.google-analytics.com https://www.googletagmanager.com https://region1.google-analytics.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://stats.g.doubleclick.net",
  "media-src 'self' blob:",
  "frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com https://calendly.com https://challenges.cloudflare.com",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // Upgrade HTTP subresources to HTTPS on Vercel deployments without breaking local http://localhost testing.
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=(), payment=(), usb=(), browsing-topics=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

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
  // Keep Node-native CRM server packages external so Turbopack never tries to bundle raw TCP/TLS drivers.
  serverExternalPackages: ["pg", "imapflow", "nodemailer", "web-push"],
  async headers() {
    const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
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
