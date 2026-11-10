"use client";

import Link from "next/link";
import { track } from "@/lib/track";

/** Footer "Get my estimate": opens the estimate quiz when this page has one (it marks <html data-estimate-quiz>), else goes to /contact/. */
export function FooterEstimate({ className }: { className?: string }) {
  return (
    <Link
      href="/contact/"
      className={className}
      onClick={(e) => {
        track("cta_click", { label: "estimate", location: "footer" });
        if (!document.documentElement.hasAttribute("data-estimate-quiz")) return;
        e.preventDefault();
        window.dispatchEvent(new Event("mms:estimate"));
      }}
    >
      Get my estimate <span aria-hidden className="ml-1.5">→</span>
    </Link>
  );
}
