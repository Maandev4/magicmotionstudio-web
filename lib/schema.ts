import "server-only";
import type { Doc } from "@/lib/content";
import { stripHeldClaims } from "@/lib/render";
import { founding } from "@/lib/founding";
import { resolve, canonicalKey } from "@/lib/redirects";
import { anchorPrice, publishedPrices } from "@/lib/anchor";
import site from "@/content/site.json";
import mediaFixes from "@/content/media-fixes.json";

type Node = Record<string, unknown>;

// One global Organization + WebSite live in the layout (SEO-AUDIT D1). LocalBusiness carried conflicting city addresses.
const SITEWIDE = new Set(["Organization", "WebSite", "LocalBusiness", "ProfessionalService"]);
const typesOf = (n: Node) => [n["@type"]].flat().map(String);

// Batch B-FIX (2026-11-24): the imported live structured data points at uploads that will not exist once the domain
// moves (WordPress is gone and every upload is served from the deployment's own public/). content/media-fixes.json
// repoints the dead logo and image URLs at files that do exist and names the videos with no file and no YouTube
// upload to point at, whose VideoObject is dropped rather than left with a 404 contentUrl. `npm run uploads` fails
// if either list stops covering the pages.
const REPLACE = Object.entries(mediaFixes.replaceUrl);
const DROP_VIDEO: string[] = mediaFixes.dropVideoObject;
const fixUrls = (s: string) => REPLACE.reduce((acc, [dead, live]) => acc.split(dead).join(live), s);
// Owner 2026-12-10: imported JSON-LD still names old URLs (/about/, /portfolio/…) that now 301. Point every own-site
// URL whose path is a redirect source at its final 200 URL, keeping any ?query and #fragment (e.g. #webpage).
const SITE_URL = /https:\/\/(?:www\.)?magicmotionstudio\.com(\/[^\s"'<>?#]*)?([?][^\s"'<>#]*)?(#[^\s"'<>]*)?/g;
const finalPath = (path: string) => {
  if (/\.[a-z0-9]{2,5}$/i.test(path) || path.startsWith("/wp-content/")) return path;
  const to = resolve(canonicalKey(path));
  return typeof to === "string" ? to : path;
};
const finalUrls = (s: string) =>
  /^\/[a-z0-9\-/]+\/$/i.test(s) ? finalPath(s) : s.replace(SITE_URL, (m, path: string | undefined, q = "", frag = "") => (path && path !== "/" ? `https://magicmotionstudio.com${finalPath(path)}${q}${frag}` : m));
const deadVideo = (n: Node) => typesOf(n).includes("VideoObject") && DROP_VIDEO.some((u) => String(n.contentUrl ?? "").includes(u));
/** A dead VideoObject, or the ListItem that carries one (live lists the 8 episodes as an ItemList of VideoObjects). */
const deadItem = (v: unknown): boolean => {
  if (!v || typeof v !== "object") return false;
  const n = v as Node;
  return deadVideo(n) || (typesOf(n).includes("ListItem") && deadItem(n.item));
};
/** Removes a dead VideoObject wherever it sits, and renumbers the list it came out of. */
function pruneDeadVideo(value: unknown): unknown {
  if (Array.isArray(value)) return value.filter((v) => !deadItem(v)).map(pruneDeadVideo);
  if (!value || typeof value !== "object") return value;
  const node: Node = {};
  for (const [k, v] of Object.entries(value as Node)) {
    if (deadItem(v)) continue;
    node[k] = pruneDeadVideo(v);
  }
  const list = node.itemListElement;
  if (Array.isArray(list)) {
    list.forEach((el, i) => {
      if (el && typeof el === "object" && (el as Node).position !== undefined) (el as Node).position = i + 1;
    });
    if (node.numberOfItems !== undefined) node.numberOfItems = list.length;
  }
  return node;
}
/** An ItemList left with nothing in it says nothing; it goes rather than publish an empty list. */
const emptyList = (n: Node) => typesOf(n).includes("ItemList") && Array.isArray(n.itemListElement) && !n.itemListElement.length;

/** finalUrls over every string, for nodes built after clean() (e.g. the re-attached Service catalog). */
const finalDeep = (v: unknown): unknown =>
  typeof v === "string" ? finalUrls(v) : Array.isArray(v) ? v.map(finalDeep) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, finalDeep(x)])) : v;

function clean(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(clean);
  if (typeof value === "string") return founding(finalUrls(fixUrls(value)));
  if (!value || typeof value !== "object") return value;
  const out: Node = {};
  for (const [k, v] of Object.entries(value)) {
    // Individual reviews stay out of the structured data (SEO-AUDIT 6.3). The aggregate rating is the owner's one
    // confirmed figure (2026-11-22): every live AggregateRating is normalised to it, wherever live carries one.
    if (k === "review") continue;
    // One founding year everywhere (owner 2026-12-10): some imported nodes still carried 2014.
    if (k === "foundingDate") {
      out[k] = "2016";
      continue;
    }
    if (k === "aggregateRating") {
      out[k] = { "@type": "AggregateRating", ratingValue: site.rating.value, reviewCount: String(site.rating.count), bestRating: String(site.rating.best), worstRating: "1" };
      continue;
    }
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
    if (t.includes("VideoObject") && (!validVideo(n) || deadVideo(n))) return false;
    const key = String(n["@id"] ?? `${t.join()}|${n.name ?? n.url ?? JSON.stringify(n).slice(0, 200)}`);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const service = serviceNode(doc, nodes);
  if (!keep.length && !service) return null;
  const graph = keep
    .map((n) => {
      const node = clean(pruneDeadVideo(n)) as Node;
      delete node["@context"];
      return node;
    })
    .filter((n) => !emptyList(n));
  // Live schema carried stale prices, some deep in offer catalogs: only prices published for this page survive.
  const published = publishedPrices(doc.path);
  for (const n of graph as Node[]) if (typesOf(n).includes("Service")) dropUnpublished(n, published);
  // A page's own Service node wins; only what it lacks is added, under one @id.
  const own = service && (graph as Node[]).find((n) => n["@id"] === service["@id"]);
  if (own) for (const [k, v] of Object.entries(service)) own[k] ??= v;
  return { "@context": "https://schema.org", "@graph": finalDeep(service && !own ? [...graph, service] : graph) as unknown[] };
}

/** Service details that lived on the removed LocalBusiness nodes, re-attached with provider = Organization. */
function serviceNode(doc: Doc, nodes: Node[]) {
  const source = nodes.find((n) => typesOf(n).includes("LocalBusiness") && (n.offers || n.hasOfferCatalog));
  if (!source) return null;
  const price = anchorPrice(doc.path);
  return {
    "@type": "Service",
    "@id": `${doc.seo.canonical}#service`,
    name: source.serviceType ?? doc.title,
    url: doc.seo.canonical,
    provider: { "@id": "https://magicmotionstudio.com/#organization" },
    ...(source.hasOfferCatalog ? { hasOfferCatalog: stripPrices(source.hasOfferCatalog) } : {}),
    ...(source.offers && price !== null ? { offers: { "@type": "Offer", price, priceCurrency: "USD", url: doc.seo.canonical } } : {}),
  };
}

const PRICE_KEY = /^(price|minPrice|maxPrice|lowPrice|highPrice)$/;

function dropUnpublished(value: unknown, published: number[]) {
  if (Array.isArray(value)) return value.forEach((v) => dropUnpublished(v, published));
  if (!value || typeof value !== "object") return;
  const node = value as Node;
  const old = Object.keys(node).filter((k) => PRICE_KEY.test(k)).map((k) => Number(String(node[k]).replace(/,/g, "")))[0];
  const stale = Object.keys(node).some((k) => PRICE_KEY.test(k) && !published.includes(Number(String(node[k]).replace(/,/g, ""))));
  if (stale) {
    for (const k of Object.keys(node)) if (/price/i.test(k)) delete node[k];
    // Nearest of today's Launch/Growth prices, so an old Pro price maps to today's Growth, not to Launch or Premium
    // (published = [starter, pro, premium], lib/anchor.ts).
    if (typesOf(node).includes("Offer") && published.length)
      Object.assign(node, { price: published.slice(0, 2).reduce((b, p) => (Math.abs(p - old) < Math.abs(b - old) ? p : b)), priceCurrency: "USD" });
  }
  Object.values(node).forEach((v) => dropUnpublished(v, published));
  // Stale tiers can collapse onto the same published price: keep one Offer per price.
  for (const [k, v] of Object.entries(node)) {
    if (!Array.isArray(v)) continue;
    const seen = new Set<string>();
    node[k] = v.filter((o) => {
      const offer = (o as Node)?.["@type"] === "Offer" ? (o as Node) : null;
      if (!offer || offer.price === undefined) return true;
      const key = String(offer.price);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
}

function stripPrices(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stripPrices);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).filter(([k]) => !/price/i.test(k)).map(([k, v]) => [k, stripPrices(v)]));
}

export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export type ServiceEnrich = {
  name: string;
  serviceType: string;
  currency?: "USD" | "AUD";
  plans?: { name: string; headline: string; who: string; price: number }[];
  city?: string;
};

/**
 * Ensures every money page and archive carries complete BreadcrumbList + US/AU Service + verified Offer schema
 * without stripping any existing live nodes.
 */
export function enrichSchema(
  schema: { "@context": string; "@graph": unknown[] } | null,
  doc: Doc,
  opts?: { service?: ServiceEnrich },
) {
  const url = doc.seo.canonical;
  const graph: Node[] = schema?.["@graph"] ? [...(schema["@graph"] as Node[])] : [];
  const hasType = (t: string) => graph.some((n) => typesOf(n).includes(t));

  if (doc.path !== "/" && !hasType("BreadcrumbList")) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://magicmotionstudio.com/" },
        { "@type": "ListItem", position: 2, name: doc.h1 || doc.title, item: url },
      ],
    });
  }

  if (opts?.service) {
    const s = opts.service;
    const areaServed: Node[] = s.currency === "AUD"
      ? [{ "@type": "Country", name: "Australia" }, { "@type": "Country", name: "United States" }]
      : [{ "@type": "Country", name: "United States" }, { "@type": "Country", name: "Australia" }];
    if (s.city) areaServed.unshift({ "@type": "City", name: s.city });

    const offers = s.plans?.length
      ? s.plans.map((p) => ({
          "@type": "Offer",
          name: `${p.name} plan`,
          description: `${p.headline}. ${p.who}`,
          price: p.price,
          priceCurrency: s.currency ?? "USD",
          url,
        }))
      : undefined;

    const existing = graph.find((n) => typesOf(n).includes("Service"));
    if (existing) {
      existing.provider ??= { "@id": "https://magicmotionstudio.com/#organization" };
      existing.areaServed ??= areaServed;
      if (offers && !existing.offers) existing.offers = offers;
    } else {
      graph.push({
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.name,
        serviceType: s.serviceType,
        url,
        description: doc.seo.description,
        provider: { "@id": "https://magicmotionstudio.com/#organization" },
        areaServed,
        ...(offers ? { offers } : {}),
      });
    }
  }

  return graph.length ? { "@context": "https://schema.org", "@graph": graph } : null;
}
