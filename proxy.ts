import { NextResponse, type NextRequest } from "next/server";
import { isProduction } from "@/lib/env";
import { canonicalKey, resolve } from "@/lib/redirects";

const noindex = "noindex, nofollow";

// ISO 3166-1 alpha-2 country codes blocked at the Vercel Edge (overridable via GEO_BLOCK_COUNTRIES env var).
// Default: India (IN), Bangladesh (BD), Sri Lanka (LK).
const BLOCKED_COUNTRIES = new Set(
  (process.env.GEO_BLOCK_COUNTRIES ?? "IN,BD,LK")
    .split(",")
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean),
);

const CRAWLER_META = /^\/(robots\.txt|sitemap\.xml|sitemap_index\.xml|(?:page|post|local)-sitemap\.xml|locations\.kml)$/;

/** Constant-time string comparison to avoid timing leaks on staging basic auth. */
function safeEqual(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

function geoBlockedResponse(pathname: string) {
  const baseHeaders = {
    "Cache-Control": "private, no-store",
    "Vary": "cf-ipcountry, x-vercel-ip-country",
    "X-Robots-Tag": noindex,
    "X-Content-Type-Options": "nosniff",
  };
  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ ok: false, error: "Region unavailable" }, { status: 403, headers: baseHeaders });
  }
  return new NextResponse(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Access Restricted</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0d0d1e;color:#f5f5f7;font-family:system-ui,-apple-system,sans-serif;padding:24px;text-align:center}main{max-width:440px}h1{font-size:24px;margin:0 0 12px}p{margin:0;color:#a9a9bc;line-height:1.6;font-size:15px}</style></head><body><main><h1>Website Unavailable in Your Region</h1><p>This website is not available in your country or region.</p></main></body></html>`,
    {
      status: 403,
      headers: { "content-type": "text/html; charset=utf-8", ...baseHeaders },
    },
  );
}

function goneResponse() {
  return new NextResponse("<!doctype html><title>410 Gone</title><h1>Gone</h1><p>This page was removed. <a href=\"/\">Magic Motion Studio home</a></p>", {
    status: 410,
    headers: { "content-type": "text/html; charset=utf-8", ...(isProduction ? {} : { "X-Robots-Tag": noindex }) },
  });
}

export function proxy(req: NextRequest) {
  // Staging, previews and the *.vercel.app URL: basic auth on every response (fails closed if unset).
  // Local review only: `next dev` with LOCAL_NO_AUTH=1 skips basic auth (never applies to builds or deployments).
  const localReview = process.env.NODE_ENV === "development" && process.env.LOCAL_NO_AUTH === "1";
  if (!isProduction && !localReview) {
    const expected = process.env.STAGING_BASIC_AUTH;
    const provided = req.headers.get("authorization") ?? "";
    if (!expected || !safeEqual(provided, `Basic ${btoa(expected)}`)) {
      return new NextResponse("Authentication required", {
        status: 401,
        headers: { "X-Robots-Tag": noindex, "WWW-Authenticate": 'Basic realm="MMS staging", charset="UTF-8"' },
      });
    }
  }

  const { pathname, search } = req.nextUrl;
  // Block protocol-relative open redirects (e.g. //evil.com/path or /\evil.com) before canonicalization.
  const normalizedPath = "/" + pathname.replace(/^[/\\]+/, "");

  const rawHost = (req.headers.get("x-forwarded-host") || req.headers.get("host") || "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  const isWww = rawHost === "www.magicmotionstudio.com";
  const isCrmHost = rawHost === "crm.magicmotionstudio.com";
  const isCrmPath =
    normalizedPath === "/crm" || normalizedPath.startsWith("/crm/") || normalizedPath.startsWith("/api/crm");
  const isFile = /\.[a-z0-9]{2,5}$/i.test(normalizedPath);

  // Private Studio CRM subdomain (crm.magicmotionstudio.com):
  // Always noindex, never geo-blocked for the owner, and rewrites "/" -> "/crm/" and "/login" -> "/crm/login/".
  if (isCrmHost) {
    if (normalizedPath === "/robots.txt") {
      return new NextResponse("User-agent: *\nDisallow: /\n", {
        status: 200,
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "X-Robots-Tag": noindex,
          "Cache-Control": "private, no-store",
        },
      });
    }
    if (!normalizedPath.startsWith("/crm") && !normalizedPath.startsWith("/api/") && !normalizedPath.startsWith("/_next/") && !isFile) {
      const targetPath = normalizedPath === "/" ? "/crm/" : `/crm${normalizedPath.endsWith("/") ? normalizedPath : `${normalizedPath}/`}`;
      const res = NextResponse.rewrite(new URL(targetPath + search, req.url));
      res.headers.set("X-Robots-Tag", noindex);
      res.headers.set("Cache-Control", "private, no-store");
      return res;
    }
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", noindex);
    if (!normalizedPath.startsWith("/_next/") && !isFile) {
      res.headers.set("Cache-Control", "private, no-store");
    }
    return res;
  }

  // Edge geo-blocking using verified CDN headers: Cloudflare/Hostinger CDN (cf-ipcountry), Vercel (x-vercel-ip-country), or GeoIP proxy headers.
  // Skips crawler meta files and private CRM routes so the owner can manage leads from anywhere.
  const country = (
    req.headers.get("cf-ipcountry") ??
    req.headers.get("x-vercel-ip-country") ??
    req.headers.get("x-country-code") ??
    req.headers.get("geoip-country-code")
  )
    ?.trim()
    .toUpperCase();
  if (country && BLOCKED_COUNTRIES.has(country) && !CRAWLER_META.test(normalizedPath) && !isCrmPath) {
    return geoBlockedResponse(normalizedPath);
  }

  const isDomainTypo = /^\/magicmotionstudio\.com(\/|$)/i.test(normalizedPath);
  if (!normalizedPath.startsWith("/_next/") && !normalizedPath.startsWith("/api/") && (!isFile || isDomainTypo)) {
    const key = canonicalKey(normalizedPath);
    const target = resolve(key) ?? (key !== pathname ? key : null);
    if (target === 410) return goneResponse();
    if (target) {
      // Strictly guarantee redirects stay same-origin (blocks open redirect attacks).
      if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\")) {
        return new NextResponse("Bad Request", { status: 400 });
      }
      const origin = isWww ? "https://magicmotionstudio.com" : req.nextUrl.origin;
      const dest = new URL(target + search, origin);
      if (dest.origin !== origin) {
        return new NextResponse("Bad Request", { status: 400 });
      }
      const res = NextResponse.redirect(dest, 301);
      if (!isProduction || isCrmPath) res.headers.set("X-Robots-Tag", noindex);
      return res;
    }
  }

  // Force non-www canonical host in a single 301 hop (consolidates SEO equity onto https://magicmotionstudio.com).
  if (isWww && !normalizedPath.startsWith("/_next/") && !normalizedPath.startsWith("/api/")) {
    const dest = new URL(normalizedPath + search, "https://magicmotionstudio.com");
    if (dest.origin === "https://magicmotionstudio.com") {
      const res = NextResponse.redirect(dest, 301);
      if (!isProduction) res.headers.set("X-Robots-Tag", noindex);
      return res;
    }
  }

  const res = NextResponse.next();
  if (!isProduction || isCrmPath) res.headers.set("X-Robots-Tag", noindex);
  if (isCrmPath) res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export const config = {
  matcher: "/:path*",
};
