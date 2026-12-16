"use client";

import { useState } from "react";
import { Check, Link2, Mail } from "lucide-react";

const BTN =
  "flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink-2 shadow-[0_2px_8px_rgb(13_13_30/0.04)] transition hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/** Sticky left gutter share rail on desktop; compact horizontal row on mobile/tablet if rendered inline. */
export function ShareRail({ url, title, horizontal = false }: { url: string; title: string; horizontal?: boolean }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in non-secure context; ignore gracefully
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div
      aria-label="Share this article"
      className={horizontal ? "flex items-center gap-2.5" : "sticky top-32 flex flex-col items-center gap-2.5"}
    >
      {!horizontal && (
        <span className="mb-1 font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
          Share
        </span>
      )}
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Link copied" : "Copy article link"}
        title={copied ? "Copied!" : "Copy link"}
        className={`${BTN} ${copied ? "!border-ink !bg-[var(--color-lemon)] !text-ink" : ""}`}
      >
        {copied ? <Check className="size-[18px]" strokeWidth={2.5} /> : <Link2 className="size-[18px]" strokeWidth={2} />}
      </button>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        title="Share on LinkedIn"
        className={BTN}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-[17px]" fill="currentColor">
          <path d="M4 9h3.5v11H4V9Zm1.8-5.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM10 9h3.3v1.5h.1c.5-.9 1.6-1.8 3.3-1.8 3.5 0 4.3 2.3 4.3 5.3v6h-3.5v-5.3c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20H10V9Z" />
        </svg>
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
        title="Share on X"
        className={BTN}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-[16px]" fill="currentColor">
          <path d="M17.5 3h3.2l-7 8 8.3 10h-6.5l-5-6.2L4.8 21H1.6l7.5-8.6L1.2 3h6.6l4.6 5.7L17.5 3Zm-1.1 16.2h1.8L6.7 4.7H4.8l11.6 14.5Z" />
        </svg>
      </a>
      <a
        href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
        aria-label="Share via email"
        title="Share via email"
        className={BTN}
      >
        <Mail className="size-[17px]" strokeWidth={2} />
      </a>
    </div>
  );
}
