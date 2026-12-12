import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Schibsted_Grotesk, Tiro_Bangla } from "next/font/google";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import DoorReveal from "@/components/brand/DoorReveal";
import { brand, contact } from "@/lib/site-data/brand";

import "./globals.css";

const heading = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const body = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const bangla = Tiro_Bangla({
  subsets: ["bengali"],
  weight: "400",
  variable: "--font-bangla",
  display: "swap",
});

const siteUrl = contact.website;
const siteName = brand.companyName;
const defaultTitle = "Logical Triangle Ltd: ERP and business software, built in Dhaka";
const defaultDescription =
  "ERP, training-management and mobile software for government offices, NGOs and companies in Bangladesh and the UK, from Logical Triangle Ltd in Dhaka.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: defaultTitle, template: `%s | ${siteName}` },
  description: defaultDescription,
  keywords: [
    "Logical Triangle Ltd",
    "IT company Bangladesh",
    "ERP software Bangladesh",
    "Dhaka IT company",
    "training management software",
    "mobile app development Bangladesh",
    "UK Bangladesh IT company",
    "government IT solutions Bangladesh",
    "NGO software Bangladesh",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName,
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Logical Triangle: we write the software behind the paperwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "any" }], apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0056B3",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: DoorReveal's inline script may add .lt-seen to <html> before React hydrates
    <html lang="en-GB" className={`${heading.variable} ${body.variable} ${bangla.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <DoorReveal />
        <JsonLd />
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-20 rounded-md bg-yellow px-5 py-3 text-sm font-semibold text-ink transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
