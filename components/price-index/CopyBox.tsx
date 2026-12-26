"use client";

import { useState } from "react";

/** Read-only code box with a copy button (citation and embed code on the price index page). */
export function CopyBox({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-5 rounded-[18px] border-2 border-line bg-panel p-4">
      <label className="block text-[13px] font-bold uppercase tracking-[0.08em] text-muted">
        {label}
        <textarea readOnly value={text} rows={text.split("\n").length + 1} className="mt-2 block w-full resize-none rounded-lg bg-white p-3 font-mono text-[13px] leading-relaxed text-ink" />
      </label>
      <button
        type="button"
        onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true))}
        className="mt-3 min-h-11 rounded-full bg-ink px-5 font-[family-name:var(--font-display)] text-[15px] font-bold text-white hover:bg-ink-2"
      >
        {copied ? "Copied" : `Copy ${label.toLowerCase()}`}
      </button>
    </div>
  );
}
