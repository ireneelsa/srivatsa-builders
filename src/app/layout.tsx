import type { Metadata, Viewport } from "next";

/* Self-hosted variable fonts.
   Deliberately NOT next/font/google: this site will be opened on
   patchy mobile data in tier-2 towns, and a third-party font round-trip
   is the slowest thing on an otherwise static page. These ship from
   your own domain.

   Fraunces - warm, slightly old-world serif. Carries "established 1987"
   without tipping into wedding-card script.
   Inter - boring on purpose, for everything that has to be read. */
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/inter";

import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import HydrationGuard from "@/components/providers/HydrationGuard";
import { company } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: `${company.nameFull} — Builders in ${company.city}`,
    template: `%s · ${company.name}`,
  },
  description: `${company.nameFull} has built commercial buildings, hospitals, schools, independent homes and apartments across ${company.state} since ${company.established}. RERA registered. On-schedule handover.`,
  keywords: [
    `builders in ${company.city}`,
    `construction company ${company.state}`,
    "hospital construction contractor",
    "school building contractor",
    "apartment builders",
    "RERA registered builder",
  ],
  openGraph: {
    title: `${company.nameFull} — ${company.tagline}`,
    description: `Commercial, healthcare, educational and residential construction across ${company.state} since ${company.established}.`,
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0E2B26",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <head>
        {/* Watchdog: if React has not come alive in 3s, CSS reveals
            everything Motion left hidden. See HydrationGuard. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'window.__hydrationWatch=setTimeout(function(){document.documentElement.classList.add("hydration-failed")},3000)',
          }}
        />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:bg-noir focus:px-5 focus:py-3 focus:text-on-dark"
        >
          Skip to content
        </a>
        <HydrationGuard />
        <SmoothScroll />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
