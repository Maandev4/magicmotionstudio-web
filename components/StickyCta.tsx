"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import site from "@/content/site.json";
import { track } from "@/lib/track";

// Mobile sticky CTA bar: appears once the hero is scrolled past, hides while the booking section (#book) is on screen.
export function StickyCta({ href = "/#book", hideOn = ["book"], quiz = false }: { href?: string; hideOn?: string[]; quiz?: boolean }) {
  const ids = hideOn.join(" ");
  const [past, setPast] = useState(false);
  const [atBook, setAtBook] = useState(false);
  useEffect(() => {
    const on = () => setPast(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setAtBook(seen.size > 0);
    });
    for (const id of ids.split(" ")) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", on);
      io.disconnect();
    };
  }, [ids]);
  const show = past && !atBook;
  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-40 flex gap-2 transition duration-300 md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      aria-hidden={!show || undefined}
    >
      {quiz ? (
        <button
          type="button"
          tabIndex={show ? undefined : -1}
          onClick={() => {
            track("cta_click", { label: "estimate", location: "sticky_bar" });
            window.dispatchEvent(new Event("mms:estimate"));
          }}
          className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-yellow font-semibold text-ink shadow-[0_10px_30px_rgb(18_18_20/0.18)]"
        >
          Get my estimate
        </button>
      ) : (
      <Link
        href={href}
        tabIndex={show ? undefined : -1}
        onClick={(e) => {
          track("cta_click", { label: "get_price", location: "sticky_bar" });
          if (href === "/#book" || href === "#book") {
            const book = document.getElementById("book");
            if (book) {
              e.preventDefault();
              book.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                block: "start",
              });
            }
          }
        }}
        className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-yellow font-semibold text-ink shadow-[0_10px_30px_rgb(18_18_20/0.18)]"
      >
        Get a price
      </Link>
      )}
      <a
        href={site.calendly}
        tabIndex={show ? undefined : -1}
        onClick={() =>
          track("cta_click", { label: "book_call", location: "sticky_bar" })
        }
        className="flex min-h-12 flex-1 items-center justify-center rounded-full border border-[rgb(245_245_247/0.28)] bg-ink font-semibold text-paper shadow-[0_10px_30px_rgb(18_18_20/0.18)]"
      >
        {quiz ? "Book a call" : "Book call"}
      </a>
    </div>
  );
}
