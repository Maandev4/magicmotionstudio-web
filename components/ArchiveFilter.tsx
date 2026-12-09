"use client";

import { useState, type ReactNode } from "react";

export type ArchiveItem = {
  path: string;
  bucket: "explainer" | "anime" | "pricing" | "guides";
  node: ReactNode;
};

const TABS: { id: "all" | ArchiveItem["bucket"]; label: string }[] = [
  { id: "all", label: "All articles" },
  { id: "explainer", label: "Explainers" },
  { id: "anime", label: "Anime" },
  { id: "pricing", label: "Pricing & Cost" },
  { id: "guides", label: "2D & Guides" },
];

const INITIAL = 12;

/**
 * Interactive category filter + "Show more" toggle for /blogs/ (2026-12-08).
 * Every post card stays in the SSR HTML DOM (visibility toggled via CSS) so crawlers and
 * seo:parity see 100% of links, images, and headings while visitors get a crisp 12-card view.
 */
export function ArchiveFilter({ items }: { items: ArchiveItem[] }) {
  const [tab, setTab] = useState<"all" | ArchiveItem["bucket"]>("all");
  const [expanded, setExpanded] = useState(false);

  const matching = items.filter((it) => tab === "all" || it.bucket === tab);
  const visibleCount = expanded ? matching.length : Math.min(INITIAL, matching.length);
  const visiblePaths = new Set(matching.slice(0, visibleCount).map((it) => it.path));
  const remaining = matching.length - visibleCount;

  return (
    <div>
      {items.length > INITIAL && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Filter articles by topic" className="flex flex-wrap gap-2">
            {TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setTab(t.id);
                    setExpanded(false);
                  }}
                  className={`inline-flex min-h-11 items-center rounded-full px-5 font-[family-name:var(--font-display)] text-[14px] font-bold transition ${
                    active ? "bg-ink text-white" : "border border-line-2 bg-white text-ink-2 hover:border-ink hover:text-ink"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <p className="text-[14px] font-medium text-muted">
            Showing {visibleCount} of {matching.length} articles
          </p>
        </div>
      )}

      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => {
          const shown = visiblePaths.has(it.path);
          return (
            <li key={it.path} className={shown ? "" : "hidden"}>
              {it.node}
            </li>
          );
        })}
      </ul>

      {remaining > 0 && (
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-ink px-8 font-[family-name:var(--font-display)] text-[16px] font-bold text-white transition hover:bg-ink-2"
          >
            Show all {matching.length} articles ({remaining} more)
          </button>
        </div>
      )}
    </div>
  );
}
