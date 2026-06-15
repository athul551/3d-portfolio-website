import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl = "https://aurelia-rings.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aurelia — Crafted for Eternity | Luxury Gold Rings",
    template: "%s · Aurelia",
  },
  description:
    "Aurelia crafts ultra-premium gold rings and diamond jewelry. Explore a cinematic 3D atelier — interactive ring viewer, live configurator, and virtual try-on. Crafted for Eternity.",
  keywords: [
    "luxury gold rings",
    "diamond engagement rings",
    "fine jewelry",
    "bespoke rings",
    "high jewelry",
    "Aurelia",
    "3D ring configurator",
  ],
  authors: [{ name: "Aurelia Maison" }],
  creator: "Aurelia Maison",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Aurelia — Crafted for Eternity",
    description:
      "An ultra-premium 3D jewelry experience. Interactive gold ring viewer, configurator, and virtual try-on.",
    siteName: "Aurelia",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurelia — Crafted for Eternity",
    description:
      "An ultra-premium 3D jewelry experience for high-end gold rings.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
