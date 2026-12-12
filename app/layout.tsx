import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL } from "./lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "My Chief — Good Food, Great Company",
  description: "Gather round at My Chief for freshly made favourites, thoughtful ingredients, and good food shared with great company.",
  applicationName: "My Chief",
  keywords: ["My Chief", "restaurant", "fresh food", "dining", "menu"],
  icons: { icon: "/icon.png", apple: "/apple-touch-icon.png" },
  openGraph: {
    type: "website",
    title: "My Chief — Good Food, Great Company",
    description: "Gather round at My Chief for freshly made favourites, thoughtful ingredients, and good food shared with great company.",
    siteName: "My Chief",
    locale: "en_US",
    url: SITE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "My Chief — Good Food, Great Company" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "My Chief — Good Food, Great Company",
    description: "Gather round at My Chief for freshly made favourites, thoughtful ingredients, and good food shared with great company.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#page-content">Skip to content</a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
