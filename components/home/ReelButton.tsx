"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

// Hero "Watch the reel": opens the studio reel in a modal (ESC/close, focus kept inside). Loads YouTube only on click.
export function ReelButton({
  embed,
  title,
  label,
  className = "inline-flex min-h-12 items-center rounded-full border border-line-3 bg-paper px-6 font-medium hover:border-ink",
  children,
}: {
  embed: string;
  title: string;
  label: string;
  className?: string;
  children?: React.ReactNode; // custom visual (e.g. an icon-only play control); label then becomes the accessible name
}) {
  const [open, setOpen] = useState(false);
  const close = useRef<HTMLButtonElement>(null);
  const id = embed.match(/embed\/([\w-]+)/)?.[1] ?? "";
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") {
        e.preventDefault();
        close.current?.focus();
      }
    };
    document.addEventListener("keydown", key);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.documentElement.style.overflow = "";
      prev?.focus();
    };
  }, [open]);
  return (
    <>
      <button
        type="button"
        onClick={() => {
          track("video_play", { label: "studio_reel", location: "hero" });
          setOpen(true);
        }}
        className={className}
        aria-label={children ? label : undefined}
      >
        {children ?? <>▶ {label}</>}
      </button>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-[1100px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex justify-end">
              <button
                ref={close}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close video"
                className="flex size-11 items-center justify-center rounded-full bg-paper/15 text-xl text-paper hover:bg-paper/25"
              >
                ✕
              </button>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-[20px] bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                title={title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
