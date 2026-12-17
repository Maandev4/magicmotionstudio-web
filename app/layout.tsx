import type { Metadata } from "next";
import { DM_Sans, Pacifico, Roboto } from "next/font/google";
import { Header } from "@/components/Header";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Footer } from "@/components/Footer";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { isProduction, SITE_URL } from "@/lib/env";
import site from "@/content/site.json";
import "./globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "GT-MRMRHF57";

// Self-hosted at build time by next/font (no Google Fonts request from the browser).
// Brand type (matches magicmotionstudio.com): DM Sans (headings 900, nav/buttons 700; one variable file),
// Roboto (body 400/500), Pacifico (one accent per heading). Latin subset only; "optional" + metric-adjusted
// fallbacks keep CLS at 0 (a late font never swaps in mid-view).
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "optional" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-roboto", display: "optional" });
const pacifico = Pacifico({ subsets: ["latin"], weight: "400", variable: "--font-pacifico", display: "optional" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    // Preserves live Google Search Console HTML verification tag across WordPress -> Next.js cutover.
    google: "lyzuIMcy27zjH9-XLIgirx0s_iRZw0C6L25Tty3kWKk",
    // Pinterest domain claim (owner request 2026-12-11).
    other: { "p:domain_verify": "3eab6d8e92ecfdd9a5b6b888e418a5b7" },
  },
};

const ORGANIZATION = {
  "@type": "Organization",
  "@id": "https://magicmotionstudio.com/#organization",
  name: site.name,
  url: "https://magicmotionstudio.com",
  logo: `https://magicmotionstudio.com${site.logo}`,
  description:
    "Animated explainer video company and 2D, anime, motion graphics, and 3D animation studio serving brands across the United States and Australia.",
  email: site.email,
  // City only, no street address: a street line must match the Google Business Profile exactly (owner 2026-12-16).
  address: { "@type": "PostalAddress", addressLocality: site.address.locality, addressRegion: site.address.region, addressCountry: site.address.country },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating.value,
    reviewCount: String(site.rating.count),
    bestRating: String(site.rating.best),
    worstRating: "1",
  },
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "Australia" },
  ],
  contactPoint: { "@type": "ContactPoint", email: site.email, contactType: "sales" },
  // Schema-only profiles (site.profiles) sit beside the footer socials; real profiles only (owner 2026-12-17).
  sameAs: [...site.socials, ...site.profiles].map((s) => s.href),
};
const WEBSITE = {
  "@type": "WebSite",
  "@id": "https://magicmotionstudio.com/#website",
  url: "https://magicmotionstudio.com",
  name: site.name,
  publisher: { "@id": ORGANIZATION["@id"] },
};
const GRAPH = { "@context": "https://schema.org", "@graph": [ORGANIZATION, WEBSITE] };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${dmSans.variable} ${roboto.variable} ${pacifico.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(GRAPH).replace(/</g, "\\u003c") }} />
        <ScrollToTop />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {isProduction && GA_ID && <GoogleAnalytics id={GA_ID} />}
      </body>
    </html>
  );
}
