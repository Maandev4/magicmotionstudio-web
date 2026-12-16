"use client";

import { useState, type ReactNode } from "react";
import { Search, X } from "lucide-react";

export type ArchiveItem = {
  path: string;
  bucket: "pricing" | "healthcare" | "saas" | "education" | "anime" | "guides";
  searchText: string;
  node: ReactNode;
};

const TABS: { id: "all" | ArchiveItem["bucket"]; label: string }[] = [
  { id: "all", label: "All articles" },
  { id: "pricing", label: "Pricing & Cost" },
  { id: "healthcare", label: "Healthcare" },
  { id: "saas", label: "SaaS & Demos" },
  { id: "education", label: "Education & L&D" },
  { id: "anime", label: "Anime" },
  { id: "guides", label: "Explainer & 2D Guides" },
];

const INITIAL = 12;

/**
 * Interactive category filter + instant search + "Show more" toggle for /blogs/.
 * Every post card stays in the SSR HTML DOM (visibility toggled via CSS) so crawlers and
 * seo:parity see 100% of links, images, and headings while readers get fast filtering & search.
 */
export function ArchiveFilter({ items }: { items: ArchiveItem[] }) {
  const [tab, setTab] = useState<"all" | ArchiveItem["bucket"]>("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  const q = query.trim().toLowerCase();
  const matching = items.filter((it) => {
    const tabOk = tab === "all" || it.bucket === tab;
    const queryOk = !q || it.searchText.includes(q);
    return tabOk && queryOk;
  });
  const visibleCount = expanded || q ? matching.length : Math.min(INITIAL, matching.length);
  const visiblePaths = new Set(matching.slice(0, visibleCount).map((it) => it.path));
  const remaining = matching.length - visibleCount;

  // Hide category tabs that have zero items (e.g. on /category/anime/ pages)
  const activeTabs = TABS.filter((t) => t.id === "all" || items.some((it) => it.bucket === t.id));

  return (
    <div>
      {items.length > 6 && (
        <div className="mb-8 flex flex-col gap-4 rounded-[22px] border border-line bg-white p-4 shadow-[0_4px_16px_rgb(13_13_30/0.03)] sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {/* Search Input */}
            <div className="relative flex-1 md:max-w-[380px]">
              <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setExpanded(false);
                }}
                placeholder="Search articles (e.g. cost, healthcare, SaaS)..."
                aria-label="Search blog articles"
                className="min-h-11 w-full rounded-full border border-line-2 bg-panel/60 pl-10 pr-10 text-[15px] text-ink placeholder:text-muted focus:border-ink focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-panel hover:text-ink"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
            <p className="text-[14px] font-medium text-muted">
              Showing <strong className="text-ink">{visibleCount}</strong> of <strong className="text-ink">{matching.length}</strong> articles
            </p>
          </div>

          {activeTabs.length > 2 && (
            <div role="tablist" aria-label="Filter articles by topic" className="flex flex-wrap gap-2">
              {activeTabs.map((t) => {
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
                    className={`inline-flex min-h-11 items-center rounded-full px-4 font-[family-name:var(--font-display)] text-[13.5px] font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                      active
                        ? "bg-[#0d0d1e] text-[var(--color-lemon)]"
                        : "border border-line bg-panel/60 text-ink-2 hover:border-ink hover:bg-white hover:text-ink"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {matching.length === 0 ? (
        <div className="rounded-[22px] border border-line bg-white p-10 text-center">
          <p className="font-[family-name:var(--font-display)] text-[20px] font-bold text-ink">No matching articles found</p>
          <p className="mt-2 text-[15px] text-muted">Try another keyword or clear your topic filter.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTab("all");
            }}
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#0d0d1e] px-6 font-[family-name:var(--font-display)] text-[14px] font-bold text-white"
          >
            Reset filters
          </button>
        </div>
      ) : null}

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => {
          const shown = visiblePaths.has(it.path);
          return (
            <li key={it.path} className={shown ? "min-w-0" : "hidden"}>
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
            className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#0d0d1e] px-8 font-[family-name:var(--font-display)] text-[15px] font-bold text-white transition hover:bg-ink-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Show all {matching.length} articles ({remaining} more)
          </button>
        </div>
      )}
    </div>
  );
}
