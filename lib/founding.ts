// One founding year everywhere (owner 2026-12-10, SEO_FIXES §8): Magic Motion Studio was founded in 2016. Only the
// studio's own phrasing is matched, so third-party dates ("raised $878,000 on Kickstarter in 2014", "curriculum in
// England since 2014", "Under the Dog 2014–2016") stay as they are. Applied when content is loaded (lib/content.ts,
// lib/service.ts), so every render path, head tag and JSON-LD string sees the same year, and page-scoped edits written
// against the live "since 2014" copy still match (both sides go through the same rules).
export const FOUNDING: [RegExp, string][] = [
  [/\b([Ff]ounded (?:in New York )?in) 2014\b/g, "$1 2016"],
  [/(?<!England )\b([Ss]ince) 2014\b/g, "$1 2016"],
];

export const founding = (s: string) => FOUNDING.reduce((acc, [re, to]) => acc.replace(re, to), s);

export const foundingDeep = (n: unknown): unknown =>
  typeof n === "string"
    ? founding(n)
    : Array.isArray(n)
      ? n.map(foundingDeep)
      : n && typeof n === "object"
        ? Object.fromEntries(Object.entries(n).map(([k, v]) => [k, foundingDeep(v)]))
        : n;
