"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import site from "@/content/site.json";
import { track } from "@/lib/track";

// Mobile sticky CTA bar: appears once the hero is scrolled past, hides while the booking section (#book)
// or a hero quote card (#hero-quote) is on screen.
export function StickyCta({ href = "/#book" }: { href?: string }) {
  const [past, setPast] = useState(false);
  const [atBook, setAtBook] = useState(false);
  const [atQuote, setAtQuote] = useState(false);
  useEffect(() => {
    const on = () => setPast(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const book = document.getElementById("book");
    const io = book
      ? new IntersectionObserver(([e]) => setAtBook(e.isIntersecting))
      : null;
    if (book) io!.observe(book);
    const quote = document.getElementById("hero-quote");
    const qo = quote ? new IntersectionObserver(([e]) => setAtQuote(e.isIntersecting)) : null;
    if (quote) qo!.observe(quote);
    return () => {
      window.removeEventListener("scroll", on);
      io?.disconnect();
      qo?.disconnect();
    };
  }, []);
  const show = past && !atBook && !atQuote;
  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-40 flex gap-2 transition duration-300 md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      aria-hidden={!show || undefined}
    >
      <Link
        href={href}
        tabIndex={show ? undefined : -1}
        onClick={() =>
          track("cta_click", { label: "get_price", location: "sticky_bar" })
        }
        className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-yellow font-semibold text-ink shadow-[0_10px_30px_rgb(18_18_20/0.18)]"
      >
        Get a price
      </Link>
      <a
        href={site.calendly}
        tabIndex={show ? undefined : -1}
        onClick={() =>
          track("cta_click", { label: "book_call", location: "sticky_bar" })
        }
        className="flex min-h-12 flex-1 items-center justify-center rounded-full border border-[rgb(245_245_247/0.28)] bg-ink font-semibold text-paper shadow-[0_10px_30px_rgb(18_18_20/0.18)]"
      >
        Book call
      </a>
    </div>
  );
}
