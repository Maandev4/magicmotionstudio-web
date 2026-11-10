"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

/** A button that opens one self-hosted video, with sound, in a lightbox. */
export function VideoLightboxButton({ src, title, className, children }: { src: string; title: string; className?: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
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
        className={className}
        onClick={() => {
          track("video_play", { label: title, location: "service_hero" });
          setOpen(true);
        }}
      >
        {children}
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.target === e.currentTarget && setOpen(false)} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4">
          <div className="relative w-full max-w-[1100px]">
            <button ref={close} type="button" aria-label="Close video" onClick={() => setOpen(false)} className="absolute -top-14 right-0 flex size-11 items-center justify-center rounded-full bg-white text-2xl text-ink">
              <span aria-hidden>×</span>
            </button>
            <video src={src} controls autoPlay playsInline className="aspect-video w-full rounded-[16px] bg-black" />
          </div>
        </div>
      )}
    </>
  );
}
