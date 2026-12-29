import { money, priceIndex } from "@/lib/priceIndex";
import { extraLine, lengths, multiPct, perMinute, priceFor, pricing, tier, tiers, upfront, upfrontPct, usd } from "@/lib/pricing";

/**
 * Copy for /explainer-video-pricing/ (owner spec 2026-12-11, prompt 2026-12-12). Every price is computed from
 * content/pricing.json, so the page, its FAQPage schema and /pricing.md never disagree.
 */
export const PRICING_PATH = "/explainer-video-pricing/";

const L = tier("launch");
const G = tier("growth");
const P = tier("premium");
/** Owner 2026-12-29 (claims cleanup): market figures come only from our 2027 Price Index (price-index/data.csv). */
const PI = priceIndex();
const piRange = `published 60-second starting prices at US studios ran from ${money(PI.min)} to ${money(PI.max)} (median ${money(PI.median)})`;
const at = (id: "launch" | "growth" | "premium", s: number) => usd(priceFor(id, s));

/**
 * Pricing hero lead (owner 2026-12-12: "arrange this text properly"): the answer line, the three prices as chips, then
 * one smaller line with what every plan includes. Still one sentence-by-sentence answer for search and AI readers
 * (the sr-only commas keep the price list readable as text).
 */
const chip = (price: number, text: string) =>
  `<span class="inline-flex items-baseline gap-1.5 rounded-full bg-white/[0.12] px-4 py-1.5 text-[17px] ring-1 lg:text-[19px] ring-white/25 backdrop-blur-sm"><strong>${usd(price)}</strong> ${text}</span>`;
export const heroAnswerHtml = () =>
  `<span class="block">A custom 60-second animated explainer from Magic Motion Studio costs </span>` +
  `<span class="mt-3.5 flex flex-wrap justify-center gap-2.5">${chip(L.price, "with your script")}<span class="sr-only">, </span>${chip(G.price, "if we write it")}<span class="sr-only">, or </span>${chip(P.price, `delivered in ${P.delivery.toLowerCase()}`)}<span class="sr-only">. </span></span>` +
  `<span class="mx-auto mt-4 block max-w-[700px] text-[16px] text-white/80 lg:text-[17px]">Every plan includes voiceover, SRT/VTT caption files, a 4K master and editable source files. </span>` +
  `<span class="mx-auto mt-2 block max-w-[700px] text-[15px] text-white/75">Extra length is ${usd(pricing.extraLength.price)} per ${pricing.extraLength.perSeconds} seconds, and paying upfront saves ${upfrontPct}. Across the industry, explainers range from about $1,000 with freelancers to $50,000+ at large agencies.</span>`;

/** Direct answer under the H1 of /animation-video-cost/ (owner 2026-12-16): two sentences and a link, prices from pricing.json. */
export const costAnswerHtml = () =>
  `<span class="block rounded-[18px] bg-white/[0.12] px-5 py-4 ring-1 ring-white/25 backdrop-blur-sm">A custom 60-second animated video from Magic Motion Studio costs <strong>${usd(L.price)}</strong> with your script, <strong>${usd(G.price)}</strong> if we write it, or <strong>${usd(P.price)}</strong> delivered in ${P.delivery.toLowerCase()}. Motion graphics without characters start at <strong>${usd(priceFor("launch", 60, "motion"))}</strong>. In our 2027 Price Index, ${piRange}. <a href="/explainer-video-pricing/">See our fixed explainer video pricing</a> or <a href="/explainer-video-price-index-2027/">what other US studios charge in 2027</a>.</span>`;

export const bestFitLine = () => `Best fit: healthcare, SaaS and education teams with a budget from ${usd(L.price)}.`;

const email = `<a href="mailto:info@magicmotionstudio.com">info@magicmotionstudio.com</a>`;

/** The 8 live questions (answers updated to the new plans; the year follows the page, 2027) plus the new ones. */
export function pricingFaq(): { q: string; a: string }[] {
  return [
    {
      q: "How much does an animated explainer video cost in 2027?",
      a: `<p>A 60-second animated explainer from Magic Motion Studio costs <strong>${usd(L.price)}</strong> with your script, <strong>${usd(G.price)}</strong> with ours, or <strong>${usd(P.price)}</strong> in about 2 weeks. Longer videos add ${usd(pricing.extraLength.price)} per ${pricing.extraLength.perSeconds} seconds, and paying upfront saves ${upfrontPct}. The market range runs from about $1,000 with a freelancer to $50,000 or more with a large agency; most brands working with a reliable boutique studio spend between $2,000 and $10,000.</p>`,
    },
    {
      q: `What is included in the ${L.name} plan at ${usd(L.price)}?`,
      a: `<p>${L.name} turns <strong>your approved script</strong> into a finished 60-second explainer for ${usd(L.price)}. It includes a full storyboard, professional voiceover, custom illustration and animation, music and sound design, SRT/VTT caption files, an HD and 4K master, editable source files with full rights, and ${L.revisions} revision rounds per stage. Delivery takes about 3 weeks.</p>`,
    },
    {
      q: `What extra do I get with the Growth plan at ${usd(G.price)}?`,
      a: `<p>Growth adds <strong>a strategy call and the script, written for you</strong>, plus <strong>15- and 30-second ad cutdowns</strong> and <strong>square and vertical versions</strong> for social, on top of everything in ${L.name}. You get ${G.revisions} revision rounds per stage and the fresh script promise. Delivery takes about 3 to 4 weeks.</p>`,
    },
    {
      q: "How long does it take to produce an explainer video?",
      a: `<p>A 60-second explainer takes <strong>about 3 weeks on ${L.name}, about 3 to 4 weeks on Growth, or about 2 weeks on Premium</strong>. Premium's timing depends on our schedule and is confirmed before payment. You approve the script and the storyboard before animation starts. Videos over 2 minutes may take longer.</p>`,
    },
    {
      q: "Do I own the video files after it's complete?",
      a: `<p>Yes. <strong>On every plan you get the final files, the editable source files and full rights.</strong> You receive the finished video in MP4 and MOV at HD and 4K. Third-party licences (music, stock and fonts) are included in your quote or invoiced separately. There are no ongoing fees and no usage limits: use it on your website, in ads, on social, at trade shows or anywhere else.</p>`,
    },
    {
      q: "How many revisions are included?",
      a: `<p><strong>${L.revisions} revision rounds per stage on ${L.name}, ${G.revisions} on Growth and ${P.revisions} on Premium</strong>, at the script, storyboard and animation stages. We don't move to the next stage without your written approval. We never offer unlimited revisions; extra rounds beyond your plan are quoted before we start them.</p>`,
    },
    {
      q: "What animation styles are available at these prices?",
      a: `<p>All three plans cover <strong>2D character animation and motion graphics</strong>. Motion graphics without characters is ${usd(-pricing.styleModifiers[0].delta)} less on every plan, from ${usd(priceFor("launch", 60, "motion"))}. Anime-style, 2.5D, detailed medical visuals and 3D are quoted per project. See every style in our <a href="/animation-portfolio/">animation portfolio</a>.</p>`,
    },
    {
      q: "Can I get a custom quote for a longer or more complex project?",
      a: `<p>Yes. Videos over 3 minutes, anime-style, 2.5D, detailed medical visuals, 3D or a series of videos get a custom quote. Email ${email} or <a href="/contact/">book a free strategy call</a>. Ordering 3 or more videos together saves ${multiPct}.</p>`,
    },
    {
      q: "How much does an explainer video cost per minute?",
      a: `<p>Our explainers cost <strong>${perMinute} per finished minute</strong>, or ${upfrontPct} less paid upfront. Longer videos cost less per minute: Growth is ${usd(G.price)} for 1 minute and ${usd(priceFor("growth", 180) / 3)} per minute at 3 minutes. See every plan and length in our <a href="#cost-per-minute">cost per minute table</a>.</p>`,
    },
    {
      q: "How much does a 90-second explainer video cost?",
      a: `<p>A 90-second explainer costs <strong>${at("launch", 90)}</strong> with your script, <strong>${at("growth", 90)}</strong> with ours, or <strong>${at("premium", 90)}</strong> on Premium. That is the 60-second price plus ${usd(pricing.extraLength.price)} for the extra 30 seconds. Paying upfront takes ${upfrontPct} off.</p>`,
    },
    {
      q: "How much does a 2-minute explainer video cost?",
      a: `<p>A 2-minute explainer costs <strong>${at("launch", 120)}</strong> with your script, <strong>${at("growth", 120)}</strong> with ours, or <strong>${at("premium", 120)}</strong> on Premium. Paying upfront takes ${upfrontPct} off.</p>`,
    },
    {
      q: "Can you deliver faster?",
      a: `<p>Yes: <strong>Premium delivers a 60-second explainer in about 2 weeks for ${usd(P.price)}</strong>, with storyboard and subtitles in 2 languages. It depends on our schedule and is confirmed before payment. Faster than 2 weeks is quoted only when the schedule allows.</p>`,
    },
    {
      q: "What payment terms do you offer?",
      a: `<p><strong>50% to start and 50% on delivery, or pay upfront and save ${upfrontPct}.</strong> Upfront, a 60-second video is ${usd(upfront(L.price))} on ${L.name}, ${usd(upfront(G.price))} on Growth and ${usd(upfront(P.price))} on Premium. Your price is fixed before we start.</p>`,
    },
    {
      q: "Do you offer a discount for several videos?",
      a: `<p><strong>Yes, ${multiPct} off when you order 3 or more videos together.</strong> For a series, we also plan the shared characters and backgrounds once, so later episodes move faster.</p>`,
    },
    {
      q: "Is there anything you charge extra for?",
      a: `<p><strong>Only what sits outside the plans:</strong> extra length (${extraLine}, the first ${pricing.extraLength.freeSeconds} extra seconds free), premium styles such as anime-style, 2.5D, detailed medical visuals or 3D, live action and broadcast rights. Third-party licences (music, stock and fonts) are included in your quote or invoiced separately. Source files, SRT/VTT caption files and the 4K master are never extra. The strategy call comes with ${G.name} and ${P.name}.</p>`,
    },
    {
      q: "Why is your price lower than many US studios?",
      a: `<p>We're a distributed studio with our main office in New York (see our <a href="/explainer-video-production-new-york/">New York explainer video studio</a>). Our animators, illustrators and writers work remotely, so we skip the overhead of a large office and pass the savings to you. On ${G.name} and ${P.name} you get the same full process (strategy call, script, storyboard, custom animation, voiceover) at a fixed price. Source files come with every plan. You can judge the quality yourself in the projects and reviews on this page.</p>`,
    },
    {
      q: "What happens if we don't like the script?",
      a: `<p><strong>On Growth and Premium, our fresh script promise applies:</strong> if the script still isn't right after your revision rounds, we write a new one from scratch at no extra cost. Nothing is animated until you approve the script and storyboard.</p>`,
    },
    {
      q: "Is the price fixed?",
      a: `<p>Yes. Every standard plan has a published fixed price, and we confirm your fixed price within one business day before production starts. There are no surprise add-ons unless you request scope changes after work begins. Planning a <a href="/startup-explainer-video/">startup explainer video</a> or product launch? Every tier follows the same fixed-price terms.</p>`,
    },
    {
      q: "What is included in every plan?",
      a: `<p>Every plan includes a full storyboard, professional voiceover, custom illustration and animation, music and sound design, SRT/VTT caption files, HD and 4K masters, editable source files with full commercial rights, and ${L.revisions} to ${P.revisions} revision rounds per stage. ${G.name} and ${P.name} also include a strategy call, scriptwriting, and ad and social cutdowns.</p>`,
    },
  ];
}

/** "Common concerns" table (spec), written from real client questions. */
export function pricingConcerns(): [string, string][] {
  return [
    ["“What if we don't like the direction?”", "Fresh script promise on Growth and Premium: if the script still isn't right after your revision rounds, we write a new one from scratch at no extra cost. Nothing is animated until you approve it."],
    ["“Why choose you over a cheaper studio?”", "Every video is custom-illustrated by our own team. See the projects above."],
    ["“Will the price change later?”", "No. Your quote is fixed before we start."],
    ["“What if we don't like a draft?”", `You get ${L.revisions} to ${P.revisions} revision rounds per stage, depending on the plan, and you approve the script and storyboard before animation starts.`],
    ["“It will take too long”", `About 3 weeks for ${L.name}, 3–4 weeks for Growth, or about 2 weeks with Premium.`],
    ["“Do we own the video?”", "Yes, on every plan. You get the final files, the editable source files and full rights."],
    ["“Can our medical or legal team review it?”", "Yes. We build their review rounds into the script and storyboard stages."],
    ["“How do we pay?”", `50% to start and 50% on delivery, or pay upfront and save ${upfrontPct}.`],
    ["“We need several videos”", `${multiPct} off when you order 3 or more videos together.`],
  ];
}

/** Price-by-length rows (50/50 terms) for the table, the calculator and /pricing.md. */
export const lengthRows = () =>
  tiers.map((t) => ({ id: t.id, name: t.name, note: t.id === "launch" ? "your script" : t.id === "premium" ? "about 2 weeks for 60 sec" : "", cells: lengths.map((l) => priceFor(t.id, l.seconds)) }));
