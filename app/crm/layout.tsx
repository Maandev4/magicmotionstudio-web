import type { Metadata, Viewport } from "next";
import "./crm.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio CRM | Magic Motion Studio",
  description: "Private lead pipeline, follow-ups, and inbox for Magic Motion Studio.",
  robots: { index: false, follow: false, nocache: true },
  manifest: "/crm-manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "MMS CRM",
  },
  icons: {
    icon: "/crm-icon.svg",
    apple: "/crm-icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0d1e",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function CrmLayout({ children }: { children: React.ReactNode }) {
  return <div data-crm-app="1">{children}</div>;
}
