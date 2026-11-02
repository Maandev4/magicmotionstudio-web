import { NextResponse, type NextRequest } from "next/server";
import { isProduction } from "@/lib/env";

// Staging, previews and the *.vercel.app URL: basic auth + noindex on every response.
// Production: untouched.
export function proxy(req: NextRequest) {
  if (isProduction) return NextResponse.next();

  const noindex = { "X-Robots-Tag": "noindex, nofollow" };
  const expected = process.env.STAGING_BASIC_AUTH;
  const given = req.headers.get("authorization");

  if (!expected || given !== `Basic ${btoa(expected)}`) {
    return new NextResponse("Authentication required", {
      status: 401,
      headers: { ...noindex, "WWW-Authenticate": 'Basic realm="MMS staging", charset="UTF-8"' },
    });
  }

  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", noindex["X-Robots-Tag"]);
  return res;
}

export const config = {
  // Every path, including static files and robots.txt.
  matcher: "/:path*",
};
