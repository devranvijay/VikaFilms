import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";

// Cinematic display — headlines, section titles, hero
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

// Modern UI — nav, body, labels, buttons, forms  (replaces Montserrat)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Italic accent — pull-quotes, testimonials, decorative
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "500", "600"],
  variable: "--font-accent",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vikafilms.com"),
  title: "VIKA FILMS — Cinematic Wedding & Commercial Filmmakers | Mumbai",
  description:
    "Mumbai's premier luxury filmmaking studio. Wedding films, corporate events, and commercial reels crafted with cinematic precision.",
  keywords: [
    "wedding videographer mumbai",
    "luxury wedding films india",
    "commercial video production",
    "VIKA FILMS",
  ],
  openGraph: {
    title: "VIKA FILMS",
    description: "Cinematic storytelling for luxury weddings, events & brands.",
    url: "https://vikafilms.com",
    images: [{ url: "/images/og/og-image.svg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${playfair.variable}`}
    >
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
