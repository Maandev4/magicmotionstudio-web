import type { Metadata } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/env";
import "./globals.css";

// Self-hosted at build time by next/font (no Google Fonts request from the browser).
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-hanken", display: "optional" });
const newsreader = Newsreader({ subsets: ["latin"], style: "italic", weight: "400", variable: "--font-newsreader", display: "optional" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${hanken.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
