"use client";

import { useState } from "react";

// Equal-height review card: long reviews clamp to 3 lines with "Read more" (full text stays in the DOM).
export function ReviewCard({
  name,
  role,
  text,
}: {
  name: string;
  role: string;
  text: string;
}) {
  const [open, setOpen] = useState(false);
  const long = text.length > 180;
  return (
    <div className="flex w-full flex-col gap-4 rounded-[20px] border border-line bg-panel p-6">
      <span aria-label="5 out of 5 stars" className="tracking-[2px] text-star">
        ★★★★★
      </span>
      <p
        className={`text-[15px] leading-relaxed ${long && !open ? "line-clamp-3" : ""}`}
      >
        {text}
      </p>
      {long && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="self-start text-sm font-semibold underline underline-offset-4"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
      <p className="mt-auto text-sm">
        <strong className="font-semibold">{name}</strong>
        <span className="block text-faint">{role}</span>
      </p>
    </div>
  );
}
