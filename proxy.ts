import { NextResponse, type NextRequest } from "next/server";
import { isProduction } from "@/lib/env";
import { canonicalKey, resolve } from "@/lib/redirects";

const noindex = "noindex, nofollow";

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
    if (!expected || req.headers.get("authorization") !== `Basic ${btoa(expected)}`) {
      return new NextResponse("Authentication required", {
        status: 401,
        headers: { "X-Robots-Tag": noindex, "WWW-Authenticate": 'Basic realm="MMS staging", charset="UTF-8"' },
      });
    }
  }

  const { pathname, search } = req.nextUrl;
  const isFile = /\.[a-z0-9]{2,5}$/i.test(pathname);
  const isDomainTypo = /^\/magicmotionstudio\.com(\/|$)/i.test(pathname);
  if (!pathname.startsWith("/_next/") && !pathname.startsWith("/api/") && (!isFile || isDomainTypo)) {
    const key = canonicalKey(pathname);
    const target = resolve(key) ?? (key !== pathname ? key : null);
    if (target === 410) return goneResponse();
    if (target) {
      const res = NextResponse.redirect(new URL(target + search, req.url), 301);
      if (!isProduction) res.headers.set("X-Robots-Tag", noindex);
      return res;
    }
  }

  const res = NextResponse.next();
  if (!isProduction) res.headers.set("X-Robots-Tag", noindex);
  return res;
}

export const config = {
  matcher: "/:path*",
};
