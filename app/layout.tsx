import type { Metadata } from "next";
import { DM_Sans, Pacifico, Roboto } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/env";
import "./globals.css";

// Self-hosted at build time by next/font (no Google Fonts request from the browser).
// Brand type (matches magicmotionstudio.com): DM Sans (headings 900, nav/buttons 700; one variable file),
// Roboto (body 400/500), Pacifico (one accent per heading). Latin subset only; "optional" + metric-adjusted
// fallbacks keep CLS at 0 (a late font never swaps in mid-view).
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "optional" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-roboto", display: "optional" });
const pacifico = Pacifico({ subsets: ["latin"], weight: "400", variable: "--font-pacifico", display: "optional" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${dmSans.variable} ${roboto.variable} ${pacifico.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
