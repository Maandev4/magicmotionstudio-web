"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Mobile sticky CTA bar, shown after 30% scroll (CONVERSION §2).
export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > (document.documentElement.scrollHeight - window.innerHeight) * 0.3);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className={`fixed inset-x-3 bottom-3 z-40 flex gap-2 transition duration-300 md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
      <Link href="/#book" className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-yellow font-semibold text-ink shadow-[0_10px_30px_rgb(18_18_20/0.18)]">
        Get a price in 24h
      </Link>
      <Link href="/#book" aria-label="Book a call" className="flex size-12 items-center justify-center rounded-full bg-ink text-paper shadow-[0_10px_30px_rgb(18_18_20/0.18)]">
        <span aria-hidden>☎</span>
      </Link>
    </div>
  );
}
