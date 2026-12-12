/**
 * Logical Triangle Ltd — Global Brand Configuration
 *
 * This file contains all global brand, asset, color, contact, office,
 * social, and certification data used across the website.
 *
 * Update values here to apply changes globally.
 *
 * @file /lib/site-data/brand.ts
 */

/* ============================================================
   BRAND IDENTITY
   ============================================================ */

export const brand = {
  /** Company legal name */
  companyName: "Logical Triangle Ltd",

  /** Short company name for compact displays */
  shortName: "LT",

  /** Company tagline */
  tagline: "Enterprise Software & Digital Solutions",

  /** Company description for meta tags and hero sections */
  description:
    "Logical Triangle Ltd delivers enterprise software, mobile applications, training systems, digital marketing and IT education services for organisations in Bangladesh, the UK and international markets.",

  /** Founded year */
  foundedYear: 2013,

  /** Dynamic years of experience calculated from founding year */
  yearsOfExperience: new Date().getFullYear() - 2013,
} as const;

/* ============================================================
   VISUAL ASSETS
   ============================================================ */

export const assets = {
  /** Company logo path */
  logo: "/company_logo.png",

  /** Hero section background image */
  heroImage: "/photos/dhaka-motijheel.jpg",

  /** Favicon path */
  favicon: "/icon.svg",

  /** Open Graph image for social sharing */
  ogImage: "/og.jpg",
} as const;

/* ============================================================
   BRAND COLORS
   ============================================================ */

export const colors = {
  /** Primary brand blue */
  primary: "#0056B3",

  /** Darker primary blue */
  primaryDark: "#004494",

  /** Lighter primary blue */
  primaryLight: "#1A7FE8",

  /** Light blue background */
  primarySoft: "#EAF4FF",

  /** Brand accent gold */
  accent: "#FFC400",

  /** Deep navy background */
  darkBg: "#071B2F",

  /** Alternative navy background */
  darkBgAlt: "#0B1F33",

  /** Light page background */
  lightBg: "#F4F8FF",

  /** White */
  white: "#FFFFFF",

  /** Card border color */
  cardBorder: "#D8E8FF",

  /** Primary dark text */
  textPrimary: "#071B2F",

  /** Secondary slate text */
  textSecondary: "#475569",

  /** Muted slate text */
  textMuted: "#94A3B8",

  /** Text used on dark backgrounds */
  textOnDark: "rgba(234,244,255,0.72)",

  /** Stronger text used on dark backgrounds */
  textOnDarkStrong: "rgba(234,244,255,0.82)",

  /** Light border used on dark backgrounds */
  borderOnDark: "rgba(255,255,255,0.12)",

  /** Button border used on dark backgrounds */
  borderOnDarkStrong: "rgba(255,255,255,0.35)",
} as const;

/* ============================================================
   GRADIENTS
   ============================================================ */

export const gradients = {
  /** Main CTA background */
  cta:
    "linear-gradient(135deg, #0056B3 0%, #0B1F33 60%, #004494 100%)",

  /** Stats bar gradient */
  statsBar:
    "linear-gradient(135deg, #0056B3 0%, #0B1F33 60%, #004494 100%)",

  /** Dark section background */
  darkSection:
    "linear-gradient(180deg, #071B2F 0%, #0B1F33 100%)",

  /** Hero overlay gradient */
  heroOverlay:
    "linear-gradient(135deg, rgba(11,31,51,0.6) 0%, rgba(0,86,179,0.4) 50%, rgba(11,31,51,0.5) 100%)",

  /** Bottom transition gradient */
  bottomFade:
    "linear-gradient(180deg, transparent 0%, rgba(7,27,47,0.3) 40%, rgba(7,27,47,0.7) 70%, #071B2F 100%)",
} as const;

/* ============================================================
   SHADOWS
   ============================================================ */

export const shadows = {
  /** Primary button shadow */
  primaryButton: "0 4px 14px rgba(0,86,179,0.3)",

  /** Accent button shadow */
  accentButton: "0 4px 18px rgba(255,196,0,0.35)",

  /** Navbar shadow */
  navbar: "0 2px 20px rgba(11,31,51,0.1)",

  /** Card shadow */
  card: "0 10px 40px rgba(15,23,42,0.15)",

  /** Card hover shadow */
  cardHover: "0 20px 60px rgba(15,23,42,0.25)",
} as const;

/* ============================================================
   CONTACT INFORMATION
   ============================================================ */

export const contact = {
  /** Primary email */
  email: "info@logicaltriangle.co",

  /** Sales email */
  salesEmail: "sales@logicaltriangle.co",

  /** Support email */
  supportEmail: "support@logicaltriangle.co",

  /** Bangladesh phone number */
  phoneBD: "+880 1842-99-1971",

  /** UK phone number */
  phoneUK: "+44 0203 6171244",

  /** Website URL */
  website: "https://logicaltriangle.co",
} as const;

/* ============================================================
   OFFICE LOCATIONS
   ============================================================ */

export interface Office {
  id: string;
  country: string;
  countryCode: string;
  flag: string;
  city: string;
  label: string;
  address: string;
  /** Street line and postcode, for structured data */
  street: string;
  postcode: string;
  phone: string;
  email: string;
  isPrimary: boolean;
}

export const offices: readonly Office[] = [
  {
    id: "bd-dhaka",
    country: "Bangladesh",
    countryCode: "BD",
    flag: "🇧🇩",
    city: "Dhaka",
    label: "Bangladesh Office",
    address: "1286/3 Begum Rokeya Sarani, Kazipara, Dhaka, Bangladesh",
    street: "1286/3 Begum Rokeya Sarani, Kazipara",
    postcode: "",
    phone: contact.phoneBD,
    email: contact.email,
    isPrimary: true,
  },
  {
    id: "uk-london",
    country: "United Kingdom",
    countryCode: "UK",
    flag: "🇬🇧",
    city: "London",
    label: "UK Office",
    address: "124 Whitechapel Road, London E1 1JE, United Kingdom",
    street: "124 Whitechapel Road",
    postcode: "E1 1JE",
    phone: contact.phoneUK,
    email: "uk@logicaltriangle.co",
    isPrimary: false,
  },
] as const;

/* ============================================================
   SOCIAL MEDIA LINKS
   ============================================================ */

export const social = {
  linkedin: "https://linkedin.com/company/logical-triangle-ltd",
  facebook: "https://facebook.com/logicaltriangle",
  twitter: "https://twitter.com/logicaltriangle",
} as const;

/* ============================================================
   CERTIFICATIONS & MEMBERSHIPS
   ============================================================ */

export const certifications = [
  {
    name: "BASIS Member",
    description: "Bangladesh Association of Software and Information Services",
    active: true,
  },
  {
    name: "IIT Certified",
    description: "Institute of Information Technology",
    active: true,
  },
] as const;

/* ============================================================
   SITE DATA EXPORT
   ============================================================ */

export const siteData = {
  brand,
  assets,
  colors,
  gradients,
  shadows,
  contact,
  offices,
  social,
  certifications,
} as const;

export default siteData;
