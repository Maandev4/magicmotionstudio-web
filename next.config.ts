import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // URLs are frozen with a trailing slash (CLAUDE.md golden rule 1).
  trailingSlash: true,
  poweredByHeader: false,
};

export default nextConfig;
