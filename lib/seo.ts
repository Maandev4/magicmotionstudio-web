import type { Metadata } from "next";
import type { Doc } from "@/lib/content";
import { aiLaunch, isAiPath } from "@/lib/aiLaunch";
import { rewriteText } from "@/lib/render";

// Head parity (CLAUDE.md golden rule 3): title, description, canonical, robots and OG/Twitter exactly as live.
export function toMetadata(doc: Doc): Metadata {
  const og = doc.seo.og;
  const robots = doc.seo.robots;
  const hideAi = !aiLaunch && isAiPath(doc.path);
  return {
    title: { absolute: doc.seo.title },
    description: rewriteText(doc.seo.description),
    alternates: { canonical: doc.seo.canonical },
    robots: hideAi
      ? "noindex,nofollow"
      : robots
      ? {
          index: !/noindex/.test(robots),
          follow: !/nofollow/.test(robots),
          ...(/max-snippet:-1/.test(robots) ? { "max-snippet": -1 } : {}),
          ...(/max-video-preview:-1/.test(robots) ? { "max-video-preview": -1 } : {}),
          ...(/max-image-preview:large/.test(robots) ? { "max-image-preview": "large" } : {}),
        }
      : undefined,
    openGraph: {
      locale: "en_US",
      type: (og["og:type"] as "website" | "article") ?? "website",
      title: og["og:title"],
      description: og["og:description"] && rewriteText(og["og:description"]),
      url: og["og:url"],
      siteName: og["og:site_name"],
      images: og["og:image"] ? [{ url: og["og:image"], width: Number(og["og:image:width"]) || undefined, height: Number(og["og:image:height"]) || undefined, alt: og["og:image:alt"] }] : undefined,
    },
    twitter: {
      card: (og["twitter:card"] as "summary_large_image") ?? "summary_large_image",
      title: og["twitter:title"],
      description: og["twitter:description"] && rewriteText(og["twitter:description"]),
      images: og["twitter:image"] ? [og["twitter:image"]] : undefined,
    },
  };
}
