import "server-only";
import { allWork, type Work } from "@/lib/work";
import { getDoc } from "@/lib/content";

/**
 * Hub-and-spoke internal links (2026-12-11, branch internal-linking).
 * Each blog post that clearly belongs to a commercial topic gets one cluster: its money page, an optional pricing page,
 * and matching published case studies. General reading (what is anime, studio lists, software comparisons) and the
 * Australian posts get no cluster, so no callout.
 *
 * Case studies come from allWork(), which only returns published work (and, once the case-studies branch is merged,
 * only approved standard case studies). A link target is used only if it exists in this build (getDoc or a work path),
 * so a page that is not on this branch yet (e.g. /product-demo-video-production/) is never linked.
 */

export type ClusterId = "healthcare" | "saas" | "startup" | "fintech" | "realestate" | "corporate" | "education" | "explainer" | "usCity" | "twoD" | "twoDCity" | "motion" | "anime";

type Link = { href: string; anchors: string[] };
type Cluster = {
  eyebrow: string;
  service: Link;
  pricing?: Link;
  /** Extra link used only when its page exists in this build. */
  extra?: Link;
  /** Labels for the post's sidebar and closing "Related service" link (default: the money page's title). */
  labels?: string[];
  /** Sentences with {service} and optional {pricing}/{extra} placeholders; one is picked per post. */
  lines: string[];
};

// Anchors are noun phrases that fit every sentence of their cluster ("our {x}", "see our {x}"). Pricing anchors are plural.
const PRICING: Link = { href: "/explainer-video-pricing/", anchors: ["published prices", "fixed-price plans", "explainer video prices"] };

const CLUSTERS: Record<ClusterId, Cluster> = {
  healthcare: {
    eyebrow: "Healthcare video production",
    service: { href: "/healthcare-explainer-video/", anchors: ["healthcare explainer videos", "medical animation videos", "animated healthcare videos", "patient education videos"] },
    labels: ["Healthcare explainer video production", "Medical animation for healthcare brands", "Animated videos for health tech and providers", "Patient education video production"],
    pricing: PRICING,
    lines: [
      "Planning a patient education or medical product video? We make {service} and we build review rounds for your medical or compliance team into the script and storyboard stages, and our {pricing} are online before you call.",
      "If your team needs to explain a condition, a procedure or a device, our {service} keep the science accurate and the tone calm. Compare our {pricing} to budget it.",
      "We produce {service} for providers, health tech and medical device teams, with every script checked before animation starts. See our {pricing}.",
      "Choosing a format for your patients? Our {service} pair plain-language scripts with clinical sign-off, and you can check our {pricing} first.",
    ],
  },
  saas: {
    eyebrow: "SaaS video production",
    service: { href: "/saas-explainer-video/", anchors: ["SaaS explainer videos", "animated software videos", "SaaS product videos"] },
    pricing: PRICING,
    extra: { href: "/product-demo-video-production/", anchors: ["animated product demos", "product demo videos"] },
    lines: [
      "Need to make a complex product click in 60 seconds? We make {service} for software teams{extra}, and our {pricing} are online before you talk to anyone.",
      "Our {service} turn feature lists into one clear story for your homepage, onboarding and sales calls{extra}. Check our {pricing} to plan the budget.",
      "From launch videos to onboarding, we make {service} in 3 to 4 weeks{extra}. Our {pricing} are listed in full.",
    ],
  },
  startup: {
    eyebrow: "Startup video production",
    service: { href: "/startup-explainer-video/", anchors: ["startup explainer videos", "explainer videos for founders", "launch and pitch videos"] },
    pricing: PRICING,
    lines: [
      "Raising a round or launching soon? We make {service} that explain the idea in under 90 seconds, and our {pricing} fit an early-stage budget.",
      "Our {service} are built for pitch decks, launch pages and investor follow-ups. See our {pricing} before booking a call.",
      "We help founders turn a pitch into a short animated story. See our {service} and compare our {pricing}.",
    ],
  },
  fintech: {
    eyebrow: "Fintech video production",
    service: { href: "/fintech-explainer-video/", anchors: ["fintech explainer videos", "financial services explainers", "animated fintech videos"] },
    pricing: PRICING,
    lines: [
      "Explaining a financial product without overpromising takes care. We make {service} with compliance review in the schedule, and our {pricing} are public.",
      "Our {service} make payments, lending and investing products easy to follow. Compare our {pricing} to plan the project.",
      "If your product needs trust before sign-up, our {service} can help. See our {pricing} first.",
    ],
  },
  realestate: {
    eyebrow: "Real estate video production",
    service: { href: "/real-estate-explainer-video/", anchors: ["real estate explainer videos", "animated property videos", "real estate animations"] },
    pricing: PRICING,
    lines: [
      "Marketing a development before it is built? We make {service} that show the finished place, and our {pricing} are online.",
      "Our {service} help buyers and investors understand a project in under two minutes. Compare our {pricing} to budget it.",
      "From off-plan launches to agency marketing, see our {service} and our {pricing} before the first call.",
    ],
  },
  corporate: {
    eyebrow: "Corporate video production",
    service: { href: "/corporate-explainer-video/", anchors: ["corporate explainer videos", "animated internal comms videos", "animated training videos"] },
    pricing: PRICING,
    lines: [
      "Rolling out a change, a policy or an onboarding program? We make {service} your team will actually watch, and our {pricing} are online.",
      "Our {service} turn long decks into short animated stories for staff and stakeholders. Compare our {pricing} to plan it.",
      "If a talking head is not landing, try animation. See our {service} and our {pricing}.",
    ],
  },
  education: {
    eyebrow: "Educational & training video production",
    service: { href: "/educational-video-production/", anchors: ["educational and training videos", "animated learning modules", "educational video production"] },
    pricing: PRICING,
    lines: [
      "Planning an animated lesson, eLearning module or corporate training series? We produce {service} with SRT/VTT captions and source files included, and our {pricing} are published upfront.",
      "Turn dense curriculum or SOP decks into clear visual modules with our {service}. Check our {pricing} to budget single videos or multi-episode series.",
      "We build repeatable {service} for schools, edtech teams and L&D departments. Compare our {pricing} before booking a call.",
    ],
  },
  explainer: {
    eyebrow: "Explainer video production",
    service: { href: "/explainer-video-production/", anchors: ["custom explainer videos", "animated explainer videos", "explainer videos"] },
    pricing: PRICING,
    lines: [
      "Ready to put this into practice? We make {service} from script to final cut, and our {pricing} are online before you book a call.",
      "Want a video built around these numbers? Our {service} come with a fixed price and a 3 to 4 week timeline. Compare our {pricing}.",
      "If you would rather hand this to a studio, see our {service} and our {pricing}.",
    ],
  },
  usCity: {
    eyebrow: "Explainer video production",
    service: { href: "/explainer-video-production/", anchors: ["explainer videos", "custom animated explainers", "animated explainer videos"] },
    pricing: PRICING,
    lines: [
      "We work with US teams remotely from script to delivery. See our {service} and our {pricing}.",
      "Comparing local studios? Our {service} come with a fixed price and a 3 to 4 week timeline, and our {pricing} are online.",
      "Every project is scripted, animated and voiced in-house. Learn about our {service} or compare our {pricing}.",
    ],
  },
  twoD: {
    eyebrow: "2D animation studio",
    service: { href: "/2d-animation-studio/", anchors: ["2D animation studio", "2D animation team", "2D studio"] },
    pricing: { href: "/2d-animation-cost/", anchors: ["2D animation cost guide", "2D animation pricing guide", "2D cost breakdown"] },
    lines: [
      "Planning a 2D project? Our {service} handles character design, animation and sound in-house. Read our {pricing} before you budget.",
      "Our {service} makes character-led and motion design work in-house, and our {pricing} explains each price factor.",
      "If you want this style for your brand, see our {service} and our {pricing}.",
    ],
  },
  twoDCity: {
    eyebrow: "2D animation studio",
    service: { href: "/2d-animation-studio/", anchors: ["2D animation studio", "2D animation team", "2D studio"] },
    pricing: { href: "/2d-animation-cost/", anchors: ["2D animation pricing guide", "2D animation cost guide", "2D cost breakdown"] },
    lines: [
      "We work with US teams remotely. See our {service} and our {pricing}.",
      "Comparing local options? Our {service} works fully remote with a fixed quote. Read our {pricing} first.",
      "Every project is designed and animated in-house. Learn about our {service} or read our {pricing}.",
    ],
  },
  motion: {
    eyebrow: "Motion graphics studio",
    service: { href: "/motion-graphics-services/", anchors: ["motion graphics services", "custom motion graphics", "motion design services"] },
    lines: [
      "Need motion graphics for a launch, a report or your social feed? See our {service}.",
      "We design and animate for brands, SaaS and agencies, from short social loops to full explainers. Explore our {service}.",
      "If you would rather hand this to a studio, our {service} cover design, animation and sound.",
    ],
  },
  anime: {
    eyebrow: "Anime animation studio",
    service: { href: "/anime-animation-studio/", anchors: ["anime animation studio", "anime studio", "anime production team"] },
    lines: [
      "Ready to commission your own project? Our {service} quotes every brief individually.",
      "We produce frame-by-frame work, from trailers to pilots. Tell our {service} your idea and runtime for a quote.",
      "If you want this made, send your brief to our {service}.",
    ],
  },
};

/** Posts that clearly match one commercial cluster. Unlisted posts get no callout. Anime sub-services set their own money page. */
/** Sidebar and closing "Related service" labels: sentence case, one per money page. */
const SERVICE_LABELS: Record<string, string> = {
  "/healthcare-explainer-video/": "Healthcare explainer video production",
  "/saas-explainer-video/": "SaaS explainer video production",
  "/startup-explainer-video/": "Startup explainer video production",
  "/fintech-explainer-video/": "Fintech explainer video production",
  "/real-estate-explainer-video/": "Real estate explainer video production",
  "/corporate-explainer-video/": "Corporate explainer video production",
  "/educational-video-production/": "Educational & training video production",
  "/b2b-explainer-video/": "B2B explainer videos",
  "/explainer-video-production/": "Explainer video production",
  "/product-demo-video-production/": "Product demo video production",
  "/2d-animation-studio/": "2D animation studio",
  "/motion-graphics-services/": "Motion graphics studio",
  "/anime-animation-studio/": "Anime animation studio",
  "/anime-pilot-production-studio/": "Anime pilot production",
  "/manga-animation-studio/": "Manga animation studio",
  "/anime-trailer-production/": "Anime trailer production",
  "/anime-opening-animation-studio/": "Anime opening animation",
  "/anime-style-marketing-video/": "Anime-style marketing video production",
};

const POSTS: Record<string, { cluster: ClusterId; service?: Link; /** Fixed anchor/label slot, so posts in a small cluster never share one. */ n?: number }> = {
  "/explainer-videos-for-healthcare/": { cluster: "healthcare", n: 0 },
  "/healthcare-explainer-video-examples/": { cluster: "healthcare", n: 1 },
  "/medical-device-explainer-videos/": { cluster: "healthcare", n: 2 },
  "/patient-education-videos-animated-vs-live-action/": { cluster: "healthcare", n: 3 },
  "/explainer-videos-for-saas-companies/": { cluster: "saas" },
  "/how-to-explain-a-complex-saas-product/": { cluster: "saas" },
  "/saas-onboarding-vs-explainer-video/": { cluster: "saas" },
  "/explainer-videos-for-startups-and-investors/": { cluster: "startup" },
  "/startup-explainer-video-examples/": { cluster: "startup" },
  "/explainer-videos-for-fintech-and-financial-services/": { cluster: "fintech" },
  "/investor-relations-video/": { cluster: "fintech" },
  "/animated-real-estate-video/": { cluster: "realestate" },
  "/explainer-videos-for-property-developers/": { cluster: "realestate" },
  "/residential-vs-commercial-real-estate-video/": { cluster: "realestate" },
  "/explainer-videos-for-employee-onboarding/": { cluster: "corporate" },
  "/internal-comms-video-animated-vs-talking-head/": { cluster: "corporate" },
  "/animated-training-videos/": { cluster: "education" },
  "/educational-video-production-companies/": { cluster: "education" },
  "/best-training-video-production-companies/": { cluster: "education" },
  "/how-much-does-an-explainer-video-really-cost-in-2026/": { cluster: "explainer" },
  "/how-to-measure-explainer-video-roi/": { cluster: "explainer" },
  "/how-to-use-explainer-videos-in-a-sales-funnel/": { cluster: "explainer" },
  "/how-to-use-an-explainer-video-on-a-landing-page/": { cluster: "explainer" },
  // US city guides only (owner 2026-12-11: no new links on Australian pages).
  "/explainer-video-company-in-austin/": { cluster: "usCity" },
  "/explainer-video-company-in-chicago/": { cluster: "usCity" },
  "/explainer-video-company-in-los-angeles/": { cluster: "usCity" },
  "/explainer-video-company-in-miami/": { cluster: "usCity" },
  "/explainer-video-company-in-new-york/": { cluster: "usCity" },
  "/explainer-video-company-in-san-francisco/": { cluster: "usCity" },
  "/2d-animation-services-in-austin/": { cluster: "twoDCity" },
  "/2d-animation-services-in-chicago/": { cluster: "twoDCity" },
  "/2d-animation-services-in-los-angeles/": { cluster: "twoDCity" },
  "/2d-animation-services-in-miami/": { cluster: "twoDCity" },
  "/2d-animation-services-in-new-york/": { cluster: "twoDCity" },
  "/2d-animation-services-in-san-francisco/": { cluster: "twoDCity" },
  "/2d-animation-cost/": { cluster: "twoD" },
  "/how-long-does-2d-animation-take/": { cluster: "twoD" },
  // Owner 2027-01-02 (PR G): this guide's callout uses the anchor "2D animation services" (was "2D animation team").
  "/what-is-2d-animation/": { cluster: "twoD", service: { href: "/2d-animation-studio/", anchors: ["2D animation services"] } },
  "/2d-animation-for-marketing/": { cluster: "twoD" },
  "/2d-animation-styles/": { cluster: "twoD" },
  "/what-is-frame-by-frame-animation/": { cluster: "twoD" },
  "/what-are-motion-graphics/": { cluster: "motion" },
  "/how-much-do-motion-graphics-cost/": { cluster: "motion" },
  "/motion-graphics-for-social-media/": { cluster: "motion" },
  "/motion-graphics-for-corporate-communication/": { cluster: "motion" },
  "/motion-graphics-vs-animation/": { cluster: "motion" },
  "/how-much-does-anime-animation-cost/": { cluster: "anime" },
  "/anime-animation-studio-pricing-breakdown/": { cluster: "anime" },
  "/how-to-commission-anime-animation/": { cluster: "anime" },
  "/how-to-brief-an-anime-studio/": { cluster: "anime" },
  "/how-long-does-anime-animation-take/": { cluster: "anime" },
  "/vtuber-animation-cost/": { cluster: "anime" },
  "/vtuber-animation-studio-usa/": { cluster: "anime" },
  "/how-to-get-a-vtuber-model-made/": { cluster: "anime" },
  "/how-to-make-an-anime-pilot/": { cluster: "anime", service: { href: "/anime-pilot-production-studio/", anchors: ["anime pilot production studio", "anime pilot team", "pilot production studio"] } },
  "/how-to-get-your-manga-animated/": { cluster: "anime", service: { href: "/manga-animation-studio/", anchors: ["manga animation studio", "manga adaptation team", "manga-to-anime studio"] } },
  "/motion-manga-pv-vs-full-anime-trailer-cost/": { cluster: "anime", service: { href: "/anime-trailer-production/", anchors: ["anime trailer studio", "anime trailer team", "trailer and PV studio"] } },
  "/how-much-does-an-anime-opening-cost/": { cluster: "anime", service: { href: "/anime-opening-animation-studio/", anchors: ["anime opening animation studio", "anime opening team", "opening animation studio"] } },
  "/anime-style-video-for-brands/": { cluster: "anime", service: { href: "/anime-style-marketing-video/", anchors: ["anime-style marketing team", "anime marketing video studio", "anime-style video studio"] } },
};

/** Posts with the light "Need an animated video" box a third of the way in (owner 2026-12-16): the owner's list, then posts that mention explainer cost but had no link to the pricing page. /frame-by-frame-anime-animation/ is a service page and places it through `order`. */
export const VIDEO_BOX_POSTS = new Set([
  "/what-software-do-anime-studios-use/",
  "/how-much-does-anime-animation-cost/",
  "/2d-animation-styles/",
  "/what-is-anime-animation/",
  "/best-anime-animation-studios-usa/",
  "/how-long-does-anime-animation-take/",
  "/2d-animation-vs-3d-animation/",
  "/anime-vs-2d-animation/",
  "/best-explainer-video-examples-2026/",
  "/explainer-video-storyboard/",
  "/how-long-should-an-explainer-video-be/",
  "/how-to-write-an-explainer-video-script/",
  "/voiceover-for-explainer-videos/",
  "/2d-animation-services-in-chicago/",
  "/2d-animation-services-in-los-angeles/",
  "/2d-animation-services-in-new-york/",
]);

/** Stable small hash so each post keeps the same wording on every build. */
const pick = <T,>(arr: T[], key: string, salt = 0) => {
  let h = salt;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return arr[h % arr.length];
};

/** A page or case study that exists in this build (and so is never a 404). */
export const linkable = (href: string) => !!getDoc(href) || allWork().some((w) => w.path === href);

/** Published case studies for a money page: their own `services` list names it. Unapproved or held work never appears. */
export function casesForService(service: string, exclude: string[] = []): Work[] {
  return allWork().filter((w) => !w.notFeatured && w.services.includes(service) && !exclude.includes(w.path));
}

export type Callout = {
  eyebrow: string;
  /** Sentence split into text and link parts. */
  parts: ({ text: string } | { href: string; text: string })[];
  service: { href: string; label: string };
  caseStudy?: { href: string; title: string; lead: string };
  related: string[];
};

const CASE_LEADS = ["See how we handled a similar brief:", "A project from our portfolio:", "Case study:"];

/** The callout for a post, or null when the post has no clear commercial cluster. */
export function calloutFor(path: string): Callout | null {
  const entry = POSTS[path];
  if (!entry) return null;
  const c = CLUSTERS[entry.cluster];
  const service = entry.service ?? c.service;
  if (!linkable(service.href)) return null;
  const tokens: Record<string, { href: string; text: string } | null> = {
    service: { href: service.href, text: entry.n !== undefined ? service.anchors[entry.n % service.anchors.length] : pick(service.anchors, path) },
    pricing: c.pricing && c.pricing.href !== path && linkable(c.pricing.href) ? { href: c.pricing.href, text: entry.n !== undefined ? c.pricing.anchors[entry.n % c.pricing.anchors.length] : pick(c.pricing.anchors, path, 7) } : null,
    extra: c.extra && linkable(c.extra.href) ? { href: c.extra.href, text: pick(c.extra.anchors, path, 3) } : null,
  };
  // On the pricing guide itself (2D cost post) the pricing link would point at the page: use a service-only line.
  const line = tokens.pricing || !c.pricing ? (entry.n !== undefined ? c.lines[entry.n % c.lines.length] : pick(c.lines, path, 11)) : pick(["Planning a project like this? See our {service}.", "Want it made for you? Talk to our {service}.", "Ready for a quote? Start with our {service}."], path, 11);
  const parts: Callout["parts"] = [];
  for (const seg of line.split(/(\{\w+\})/)) {
    const m = seg.match(/^\{(\w+)\}$/);
    if (!m) { if (seg) parts.push({ text: seg }); continue; }
    const t = tokens[m[1]];
    if (m[1] === "extra") { if (t) parts.push({ text: ", including " }, t); continue; }
    if (t) parts.push(t);
  }
  // One matching case study, rotated per post so the cluster's posts spread their links across all its published work.
  const pool = casesForService(service.href, [path]);
  const fallback = entry.service ? casesForService(c.service.href, [path]) : [];
  const cs = pool.length ? pick(pool, path, 17) : fallback.length ? pick(fallback, path, 17) : undefined;
  const related = Object.entries(POSTS).filter(([p, e]) => p !== path && e.cluster === entry.cluster).map(([p]) => p).filter(linkable);
  return {
    eyebrow: c.eyebrow,
    parts,
    service: { href: service.href, label: c.labels && !entry.service ? (entry.n !== undefined ? c.labels[entry.n % c.labels.length] : pick(c.labels, path, 23)) : (SERVICE_LABELS[service.href] ?? getDoc(service.href)?.title ?? service.anchors[0]) },
    caseStudy: cs ? { href: cs.path, title: cs.client || cs.title, lead: pick(CASE_LEADS, path, 5) } : undefined,
    related,
  };
}
