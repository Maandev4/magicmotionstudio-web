import "server-only";
import type { Doc } from "@/lib/content";
import { stripHeldClaims } from "@/lib/render";

type Node = Record<string, unknown>;

// One global Organization + WebSite live in the layout (SEO-AUDIT D1). LocalBusiness carried conflicting city addresses.
const SITEWIDE = new Set(["Organization", "WebSite", "LocalBusiness", "ProfessionalService"]);
const typesOf = (n: Node) => [n["@type"]].flat().map(String);

function clean(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(clean);
  if (!value || typeof value !== "object") return value;
  const out: Node = {};
  for (const [k, v] of Object.entries(value)) {
    if (k === "aggregateRating" || k === "review") continue; // self-serving ratings: SEO-AUDIT 6.3
    out[k] = (value as Node)["@type"] === "Answer" && k === "text" ? stripHeldClaims(String(v)) : clean(v);
  }
  return out;
}

const validVideo = (n: Node) => Boolean(n.name && n.thumbnailUrl && n.uploadDate);

/** Page-level JSON-LD from the live page, deduped; references the layout's nodes by @id. */
export function pageSchema(doc: Doc, drop: string[] = []) {
  const nodes = doc.schemaLive.flat(2).flatMap((b) => ((b as Node)["@graph"] as Node[] | undefined) ?? [b as Node]);
  const seen = new Set<string>();
  const keep = nodes.filter((n) => {
    const t = typesOf(n);
    if (t.some((x) => SITEWIDE.has(x) || drop.includes(x) || x === "undefined")) return false;
    if (t.includes("AggregateRating") || (t.includes("VideoObject") && !validVideo(n))) return false;
    const key = String(n["@id"] ?? `${t.join()}|${n.name ?? n.url ?? JSON.stringify(n).slice(0, 200)}`);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  if (!keep.length) return null;
  const graph = keep.map((n) => {
    const node = clean(n) as Node;
    delete node["@context"];
    return node;
  });
  return { "@context": "https://schema.org", "@graph": graph };
}

export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
