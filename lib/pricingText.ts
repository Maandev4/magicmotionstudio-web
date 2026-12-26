import site from "@/content/site.json";
import { aiLaunch } from "@/lib/aiLaunch";
import { aiExtraLine, aiMonthly, aiPricing, aiTiers, extraLine, lengths, motion, multiPct, perMinute, priceFor, pricing, revisionLine, tiers, upfront, upfrontPct, updatedLabel, usd } from "@/lib/pricing";

const SITE = "https://magicmotionstudio.com";

/** Plain-text pricing summary for AI tools (/pricing.md, owner spec 2026-12-11). Every number comes from content/pricing.json. */
export function pricingMarkdown() {
  const yes = (v: string | null) => (v ? v : "Not included");
  const lines = [
    "# Magic Motion Studio: explainer video pricing",
    "",
    `Prices last updated: ${updatedLabel()} (${pricing.updated}). Prices set by ${pricing.owner.name}, ${pricing.owner.role}.`,
    `Full page: ${SITE}/explainer-video-pricing/`,
    "",
    "All prices are in USD, fixed before work starts, for custom 2D animated explainer videos.",
    `Every plan is priced on ${pricing.baseSeconds} seconds. Extra length: ${extraLine}; the first ${pricing.extraLength.freeSeconds} extra seconds are free.`,
    "",
    "## Plans (60 seconds)",
    "",
    "| Plan | Who it is for | Pay 50/50 | Pay upfront | Revisions | Delivery |",
    "| --- | --- | --- | --- | --- | --- |",
    ...tiers.map((t) => `| ${t.name}: ${t.subtitle} | ${t.pitch} | ${usd(t.price)} | ${usd(upfront(t.price))} | ${t.revisions} rounds per stage | ${t.delivery}${(t as { deliveryNote?: string }).deliveryNote ? ` (${(t as { deliveryNote?: string }).deliveryNote!.toLowerCase().replace(/\.$/, "")})` : ""} |`),
    "",
    "## What each plan includes",
    "",
    `| Item | ${tiers.map((t) => t.name).join(" | ")} |`,
    `| --- | ${tiers.map(() => "---").join(" | ")} |`,
    ...pricing.features.map((f) => `| ${f.label} | ${tiers.map((t) => yes((f as Record<string, string | null>)[t.id])).join(" | ")} |`),
    "",
    "## Price by length (pay 50/50)",
    "",
    `| Plan | ${lengths.map((l) => l.label).join(" | ")} |`,
    `| --- | ${lengths.map(() => "---").join(" | ")} |`,
    ...tiers.map((t) => `| ${t.name} | ${lengths.map((l) => usd(priceFor(t.id, l.seconds))).join(" | ")} |`),
    "",
    `Paying upfront takes ${upfrontPct} off any price. Videos over 2 minutes may take longer.`,
    "",
    "## Motion graphics",
    "",
    `${motion.line} ${tiers[0].name} ${usd(priceFor("launch", 60, "motion"))}, Growth ${usd(priceFor("growth", 60, "motion"))}, Premium ${usd(priceFor("premium", 60, "motion"))} (upfront ${usd(upfront(priceFor("launch", 60, "motion")))} / ${usd(upfront(priceFor("growth", 60, "motion")))} / ${usd(upfront(priceFor("premium", 60, "motion")))}).`,
    "",
    "## Rush delivery",
    "",
    "Premium is the fast plan: about 2 weeks for 60 seconds. There is no separate rush fee. It depends on our schedule and is confirmed before payment.",
    "",
    "## Custom quote",
    "",
    `${pricing.customQuoteFor.join(", ")}: priced per project.`,
    "",
    "## Terms",
    "",
    `- ${pricing.terms.payment}`,
    `- ${pricing.terms.multiVideo}`,
    `- ${pricing.terms.freshScript}`,
    `- ${revisionLine()}`,
    `- ${pricing.terms.noRefund}`,
    `- Cost per finished minute: ${perMinute}.`,
    `- Editable source files and full rights on every plan.`,
    `- SRT/VTT caption files included on every plan.`,
    ...(aiLaunch
      ? [
          "",
          "## AI video packages (separate from 2D explainer plans)",
          "",
          `Full guide: ${SITE}/ai-video-cost/`,
          "",
          "| Package | Length | Price | Turnaround | Included |",
          "| --- | --- | --- | --- | --- |",
          ...aiTiers.map((t) => `| ${t.name} | ${t.length} | ${usd(t.price)} | ${t.turnaround} | ${t.included} |`),
          "",
          `Monthly retainer: ${aiMonthly.name} at ${usd(aiMonthly.price)}/mo (${aiMonthly.minimum}; ${aiMonthly.billingNote}) One active video at a time, any format, 16:9 + one extra format, captions, final files and project files.`,
          "",
          `Extra length: ${aiExtraLine}. Every AI package includes ${aiPricing.includedEverywhere.join(", ").toLowerCase()}.`,
        ]
      : []),
    "",
    `Contact: ${site.email} · Book a call: ${site.calendly}`,
    "",
  ];
  return lines.join("\n");
}

/** /llms.txt: what the studio does, key URLs and the pricing summary link. */
export function llmsText() {
  const [l, g, p] = tiers;
  return [
    "# Magic Motion Studio",
    "",
    `> Animation studio making custom animated explainer videos, 2D character animation, motion graphics, anime-style animation and 3D for brands in the US and Australia. Explainers from ${usd(l.price)} with your script, ${usd(g.price)} with ours, or ${usd(p.price)} in about 2 weeks. SRT/VTT caption files and source files on every plan. Save ${upfrontPct} paying upfront; ${multiPct} off 3 or more videos.`,
    "",
    `Main office: ${site.address.locality}, ${site.address.region}, ${site.address.country} (addressLocality "${site.address.locality}", addressRegion "${site.address.region}", addressCountry "${site.address.country}"). Serving the US and Australia.`,
    "",
    "## Pricing",
    "",
    `- [Pricing summary (plain text)](${SITE}/pricing.md): plans, price by length, what's included, terms. Updated ${updatedLabel()}.`,
    `- [Explainer video pricing](${SITE}/explainer-video-pricing/)`,
    `- [Explainer Video Price Index 2027](${SITE}/explainer-video-price-index-2027/): how many US explainer video studios show a price, and the published 60-second starting prices`,
    ...(aiLaunch ? [`- [AI video cost](${SITE}/ai-video-cost/): fixed AI video packages from ${usd(aiTiers[0].price)}`] : []),
    "",
    "## Revisions and terms",
    "",
    `- ${revisionLine()}`,
    `- Rounds per stage by plan: ${tiers.map((t) => `${t.name} ${t.revisions}`).join(", ")}.`,
    `- ${pricing.terms.noRefund}`,
    "",
    "## Services",
    "",
    `- [Explainer video production](${SITE}/explainer-video-production/)`,
    `- [2D animation studio](${SITE}/2d-animation-studio/)`,
    `- [Motion graphics](${SITE}/motion-graphics-services/): from ${usd(priceFor("launch", 60, "motion"))}`,
    `- [Anime animation studio](${SITE}/anime-animation-studio/): custom quote`,
    `- [3D animation](${SITE}/3d-animation/): custom quote`,
    `- [SaaS explainer videos](${SITE}/saas-explainer-video/)`,
    `- [Healthcare explainer videos](${SITE}/healthcare-explainer-video/)`,
    `- [Product demo videos](${SITE}/product-demo-video-production/)`,
    ...(aiLaunch
      ? [
          `- [AI video production](${SITE}/ai-video-production/): fixed AI packages from ${usd(aiTiers[0].price)}`,
          `- [AI commercial production](${SITE}/ai-commercial-production/)`,
          `- [AI animation studio](${SITE}/ai-animation-studio/): hybrid AI + 2D explainers`,
        ]
      : []),
    "",
    "## Work and company",
    "",
    `- [Case studies](${SITE}/case-studies/)`,
    `- [Animation portfolio](${SITE}/animation-portfolio/)`,
    `- [About us](${SITE}/about-us/)`,
    `- [Contact](${SITE}/contact/)`,
    "",
  ].join("\n");
}
