import type { Metadata, Viewport } from "next";
import { Lexend, Source_Sans_3 } from "next/font/google";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { colors } from "@/lib/site-data/brand";

import "./globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://logicaltriangle.com";
const siteName = "Logical Triangle Ltd";
const defaultTitle =
  "Logical Triangle Ltd — Innovative IT Solutions | Global Standards";
const defaultDescription =
  "Logical Triangle Ltd is a UK–Bangladesh based IT company delivering custom software development, ERP, healthcare IT, telemedicine, LMS, web and mobile apps, and digital content creation to global standards.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },

  description: defaultDescription,

  keywords: [
    "Logical Triangle Ltd",
    "IT company Bangladesh",
    "software development UK",
    "custom software development",
    "ERP solutions Bangladesh",
    "healthcare IT Bangladesh",
    "telemedicine software",
    "LMS e-learning platform",
    "web development Dhaka",
    "mobile app development Bangladesh",
    "digital content creation",
    "business process outsourcing BPO",
    "Dhaka IT company",
    "London IT company",
    "UK Bangladesh IT company",
    "hospital management system",
    "NGO software Bangladesh",
    "government IT solutions",
  ],

  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  category: "technology",

  alternates: {
    canonical: "/",
    languages: {
      "en-GB": "/",
      "en-US": "/",
    },
  },

  openGraph: {
    type: "website",
    locale: "en_GB",
    alternateLocale: ["en_US"],
    url: siteUrl,
    siteName,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/company_logo.png",
        width: 400,
        height: 150,
        alt: `${siteName} — Innovative IT Solutions`,
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@logicaltriangle",
    creator: "@logicaltriangle",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/company_logo.png",
        alt: `${siteName} — Innovative IT Solutions`,
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/company_logo.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/company_logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: colors.primary },
    { media: "(prefers-color-scheme: dark)", color: colors.primary },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${lexend.variable} ${sourceSans3.variable} h-full scroll-smooth`}
    >
      <body
        className="flex min-h-full flex-col antialiased"
        style={{
          fontFamily: "var(--font-body)",
          backgroundColor: colors.white,
          color: colors.darkBgAlt,
        }}
      >
        <JsonLd />

        {/* Skip-to-content — keyboard accessibility */}
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-20 rounded-lg px-5 py-3 text-sm font-bold transition-transform duration-200 focus:translate-y-0"
          style={{
            backgroundColor: colors.accent,
            color: colors.darkBg,
            fontFamily: "var(--font-heading)",
            boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
          }}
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
