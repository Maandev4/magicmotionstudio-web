"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Every navigation to a new page starts at the top (owner 2026-11-24). Next's own scroll reset lost the race on some
 * routes, so this does it on the pathname change. Two cases keep their normal behaviour: a hash in the URL scrolls to
 * the anchor instead (html has scroll-padding-top for the fixed nav), and Back/Forward let the browser restore the
 * position it remembered, which is why history.scrollRestoration stays "auto".
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const first = useRef(true);
  const popped = useRef(false);
  useEffect(() => {
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (popped.current) {
      popped.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
