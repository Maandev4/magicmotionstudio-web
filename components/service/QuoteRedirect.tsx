"use client";

import { useEffect } from "react";

/**
 * Custom-quote pages (3D, anime: no published prices): every "Get a price in 24h" button opens the quote form instead of
 * the price quiz. Listens for the same event the quiz listens for, scrolls to #book and focuses the first field.
 */
export function QuoteRedirect() {
  useEffect(() => {
    const open = () => {
      const book = document.getElementById("book");
      if (!book) return;
      book.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      window.setTimeout(() => book.querySelector<HTMLElement>("button, input, textarea, select")?.focus({ preventScroll: true }), 500);
    };
    window.addEventListener("mms:estimate", open);
    document.documentElement.setAttribute("data-quote-redirect", "");
    return () => {
      window.removeEventListener("mms:estimate", open);
      document.documentElement.removeAttribute("data-quote-redirect");
    };
  }, []);
  return null;
}
