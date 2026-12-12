# Logical Triangle Ltd — Frontend Codebase Documentation

> **Stack:** Next.js 16 · React 19 · TypeScript 5 · Tailwind CSS v4 · Lucide React
> **Project root:** `ltc/frontend/`

---

## Table of Contents

1. [Quick Start — Running Locally](#1-quick-start--running-locally)
2. [Project Structure](#2-project-structure)
3. [Tech Stack & Dependencies](#3-tech-stack--dependencies)
4. [Pages & Routes](#4-pages--routes)
5. [Components Reference](#5-components-reference)
   - [Layout Components](#layout-components)
   - [Section Components](#section-components)
6. [Design System & Tokens](#6-design-system--tokens)
7. [Global Styles](#7-global-styles)
8. [Configuration Files](#8-configuration-files)
9. [Image & Asset Replacement Guide](#9-image--asset-replacement-guide)
10. [Global Content Update System](#10-global-content-update-system)
11. [Known TODOs & Future Work](#11-known-todos--future-work)
12. [Deployment](#12-deployment)

---

## 1. Quick Start — Running Locally

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

### Install dependencies

```bash
cd ltc/frontend
npm install
```

### Start development server

```bash
cd ltc/frontend
npm run dev
```

Open **http://localhost:3000** in your browser.

> If port 3000 is already in use, Next.js will automatically use the next available port (e.g. 3001, 3002, 3003). The terminal output will show the exact URL.

### Other available commands

| Command | Description |
|---|---|
| `npm run dev` | Start local development server with hot reload (Turbopack) |
| `npm run build` | Create an optimised production build in `.next/` |
| `npm run start` | Serve the production build locally (run `build` first) |
| `npm run lint` | Run ESLint across the codebase |

### Stop a running dev server (Windows)

If you see "Another next dev server is already running", find and kill it:

```cmd
taskkill /PID <PID_NUMBER> /F
```

Replace `<PID_NUMBER>` with the PID shown in the terminal message, then run `npm run dev` again.

---

## 2. Project Structure

```
ltc/
└── frontend/                        ← Next.js app root
    ├── app/                         ← App Router pages & layouts
    │   ├── layout.tsx               ← Root layout (fonts, metadata, body)
    │   ├── page.tsx                 ← Homepage (/)
    │   ├── globals.css              ← Global styles + Tailwind v4 theme tokens
    │   ├── manifest.ts              ← Web app manifest route handler
    │   ├── favicon.ico
    │   ├── about-us/
    │   │   ├── layout.tsx
    │   │   └── page.tsx             ← About Us page (/about-us)
    │   ├── contact/
    │   │   ├── layout.tsx
    │   │   └── page.tsx             ← Contact page (/contact)
    │   ├── portfolio-clients/
    │   │   ├── layout.tsx
    │   │   └── page.tsx             ← Portfolio & Clients (/portfolio-clients)
    │   └── products-services/
    │       ├── layout.tsx           ← Shared layout (Navbar + Footer)
    │       ├── complete-erp-software/page.tsx
    │       ├── training-management-software/page.tsx
    │       ├── mobile-application-development/page.tsx
    │       ├── mobile-game-development/page.tsx
    │       ├── search-engine-optimization/page.tsx
    │       └── it-based-training/page.tsx
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.tsx           ← Fixed top navigation bar
    │   │   └── Footer.tsx           ← Site footer
    │   └── sections/
    │       ├── HeroSection.tsx      ← Homepage hero
    │       ├── ServicesSection.tsx  ← 6 service cards grid
    │       ├── TrustedByMarquee.tsx ← Client logo strip
    │       ├── StatsBar.tsx         ← Static stats counter (server component)
    │       ├── IndustryVerticals.tsx← 7 industry cards
    │       ├── WhyLT.tsx            ← Credibility cards + proof section
    │       ├── CTASection.tsx       ← Call-to-action banner
    │       └── SolutionsOverview.tsx← (unused — available for future pages)
    ├── public/                      ← Static assets served at /
    │   ├── assets/                  ← Place all real images here (see Section 9)
    │   ├── icon.svg
    │   └── site.webmanifest
    ├── next.config.ts
    ├── tsconfig.json
    ├── postcss.config.mjs
    ├── eslint.config.mjs
    ├── package.json
    ├── AGENTS.md
    ├── CLAUDE.md
    ├── DOCUMENTATION.md
    └── DOCUMENTATION1.md            ← This file
```

---

## 3. Tech Stack & Dependencies

### Runtime dependencies

| Package | Version | Purpose |
|---|---|---|
| `next` | 16.2.6 | React framework with App Router, SSG, image optimisation |
| `react` | 19.2.4 | UI library |
| `react-dom` | 19.2.4 | DOM rendering |
| `lucide-react` | ^1.16.0 | Icon library (SVG icons as React components) |

> **Note:** Framer Motion has been removed. No animation library is used. All animations are pure CSS transitions only.

### Dev dependencies

| Package | Version | Purpose |
|---|---|---|
| `typescript` | ^5 | Static typing |
| `tailwindcss` | ^4 | Utility-first CSS framework |
| `@tailwindcss/postcss` | ^4 | Tailwind PostCSS plugin (v4 integration) |
| `eslint` | ^9 | Linting |
| `eslint-config-next` | 16.2.6 | Next.js ESLint rules |
| `@types/react` | ^19 | React TypeScript types |
| `@types/node` | ^20 | Node.js TypeScript types |

### Key architectural decisions

- **App Router** (not Pages Router) — all routes live under `app/`
- **Tailwind CSS v4** — uses `@import "tailwindcss"` syntax and `@theme {}` for design tokens (no `tailwind.config.js` needed)
- **Turbopack** — used in development for fast HMR
- **Server Components by default** — only components that need interactivity or browser APIs are marked `"use client"`
- **No Framer Motion** — removed to prevent CPU/RAM overload on load
- **No requestAnimationFrame** — removed from StatsBar and Navbar scroll detection
- **Static StatsBar** — pure server component, no counters, no JS

---

## 4. Pages & Routes

### `/` — Homepage

**File:** [`app/page.tsx`](app/page.tsx)
**Type:** Server Component

Section render order:
1. `<HeroSection />` — full-width hero with world map graphic
2. `<ServicesSection />` — 6 enterprise service cards on dark navy background
3. `<TrustedByMarquee />` — CSS-only scrolling client logo strip
4. `<StatsBar />` — static stats (10+ years, 200+ professionals, 500+ projects, 30+ countries)
5. `<IndustryVerticals />` — 7 industry sector cards
6. `<WhyLT />` — credibility cards + proof section (FAQ removed)
7. `<CTASection />` — call-to-action banner with "Get a Quote" → `/contact`

---

### `/about-us` — About Us

**File:** [`app/about-us/page.tsx`](app/about-us/page.tsx)
**Type:** Server Component

---

### `/portfolio-clients` — Portfolio & Clients

**File:** [`app/portfolio-clients/page.tsx`](app/portfolio-clients/page.tsx)
**Type:** Server Component

---

### `/contact` — Contact Page

**File:** [`app/contact/page.tsx`](app/contact/page.tsx)
**Type:** Client Component (`"use client"` — uses `useState` for form submission)

---

### `/products-services/*` — Service Pages

All six service pages are Server Components:

| Route | File |
|---|---|
| `/products-services/complete-erp-software` | `app/products-services/complete-erp-software/page.tsx` |
| `/products-services/training-management-software` | `app/products-services/training-management-software/page.tsx` |
| `/products-services/mobile-application-development` | `app/products-services/mobile-application-development/page.tsx` |
| `/products-services/mobile-game-development` | `app/products-services/mobile-game-development/page.tsx` |
| `/products-services/search-engine-optimization` | `app/products-services/search-engine-optimization/page.tsx` |
| `/products-services/it-based-training` | `app/products-services/it-based-training/page.tsx` |

---

## 5. Components Reference

### Layout Components

#### [`Navbar.tsx`](components/layout/Navbar.tsx)

**Type:** Client Component
**Behaviour:**
- Fixed to top (`position: fixed`, `z-50`)
- Transparent → white with shadow on scroll (simple passive scroll listener, no rAF)
- Desktop: horizontal nav links + "Get A Quote" CTA button → `/contact`
- Mobile: hamburger menu with full-screen overlay panel
- **Products & Services** link has a dropdown with 6 service sub-links (no "All products & services" footer button)

**Nav items:**
- Home → `/`
- About Us → `/about-us`
- Products & Services → dropdown with 6 service links
- Portfolio / Clients → `/portfolio-clients`
- Contact Us → `/contact`
- Get A Quote button → `/contact`

---

#### [`Footer.tsx`](components/layout/Footer.tsx)

**Type:** Server Component
**Layout:** 4-column grid (Brand info | Company links | Products & Services | Offices)
**Background:** `#071B2F` (deep navy)

---

### Section Components

#### [`StatsBar.tsx`](components/sections/StatsBar.tsx)

**Type:** Server Component (no `"use client"`)
**Background:** Blue gradient
**Behaviour:** Pure static HTML — no animations, no useEffect, no useState, no requestAnimationFrame.

Stats:
- 10+ Years of Excellence
- 200+ Skilled Professionals
- 500+ Projects Delivered
- 30+ Countries Served

---

#### [`WhyLT.tsx`](components/sections/WhyLT.tsx)

**Type:** Server Component (FAQ section removed)
**Sections:**
1. **Credibility cards** (5 cards): Tested ERP, BD & UK Presence, Government Experience, Secure Solutions, Customer Support
2. **Proof points bar** — dark navy bar with 4 credential stats

> FAQ accordion has been permanently removed.

---

## 6. Design System & Tokens

All tokens are defined in [`app/globals.css`](app/globals.css) under `@theme {}` (Tailwind v4 syntax).

### Brand Colors

| Token | Hex | Usage |
|---|---|---|
| `--color-brand-blue` | `#0056B3` | Primary brand blue, buttons, links |
| `--color-brand-navy` | `#0B1F33` | Dark backgrounds, headings |
| `--color-brand-yellow` | `#FFC400` | Accent, CTA buttons, highlights |
| `--color-brand-light` | `#EAF4FF` | Light blue backgrounds, hover states |
| `--color-brand-slate` | `#475569` | Body text, secondary text |

### Typography

| Token | Value |
|---|---|
| `--font-heading` | `'Lexend', sans-serif` |
| `--font-body` | `'Source Sans 3', sans-serif` |

---

## 7. Global Styles

**File:** [`app/globals.css`](app/globals.css)

### Text wrapping fix (global)

```css
p, h1, h2, h3, h4, h5, h6 {
  max-width: 100%;
  word-break: normal;
  overflow-wrap: break-word;
  white-space: normal;
}
```

### Animations

- `@keyframes marquee` — used by `.animate-marquee` (TrustedByMarquee)
- `@keyframes marquee-reverse` — used by `.animate-marquee-reverse`
- Respects `prefers-reduced-motion` — marquee animations are paused

---

## 8. Configuration Files

### [`next.config.ts`](next.config.ts)

| Setting | Value | Notes |
|---|---|---|
| `reactStrictMode` | `true` | Catches potential React issues in dev |
| `images.formats` | `avif, webp` | Modern image formats |
| `images.deviceSizes` | `375–1920` | Responsive image breakpoints |
| Security headers | X-Content-Type-Options, X-Frame-Options, etc. | Applied to all routes |

---

## 9. Image & Asset Replacement Guide

This section explains how to replace all placeholder images and logos with real assets.

### 9.1 Where to Place Images

All real image assets must be placed in:

```
public/assets/
```

Create this directory if it does not exist:

```bash
mkdir public/assets
```

Next.js serves everything in `public/` at the root URL. A file at `public/assets/logo.png` is accessible at `https://yourdomain.com/assets/logo.png`.

---

### 9.2 Recommended Filenames

Use these exact filenames to match the paths referenced in components and data files:

| Asset | Recommended Filename | Location |
|---|---|---|
| Company logo | `logo.svg` or `logo.png` | `public/assets/logo.svg` |
| Hero background image | `hero-network.webp` | `public/assets/hero-network.webp` |
| ERP software screenshot | `erp-dashboard.webp` | `public/assets/erp-dashboard.webp` |
| Training management screenshot | `training-management.webp` | `public/assets/training-management.webp` |
| Mobile application screenshot | `mobile-application.webp` | `public/assets/mobile-application.webp` |
| Mobile game screenshot | `mobile-game.webp` | `public/assets/mobile-game.webp` |
| SEO dashboard screenshot | `seo-dashboard.webp` | `public/assets/seo-dashboard.webp` |
| IT training photo | `it-training.webp` | `public/assets/it-training.webp` |
| Client logo — ICT Division | `client-logo-ict.webp` | `public/assets/client-logo-ict.webp` |
| Client logo — LGED | `client-logo-lged.webp` | `public/assets/client-logo-lged.webp` |
| Client logo — BRAC | `client-logo-brac.webp` | `public/assets/client-logo-brac.webp` |
| Client logo — Grameen | `client-logo-grameen.webp` | `public/assets/client-logo-grameen.webp` |
| Client logo — Dutch-Bangla Bank | `client-logo-dbbl.webp` | `public/assets/client-logo-dbbl.webp` |
| Client logo — HelloDoctor Asia | `client-logo-hellodoctor.webp` | `public/assets/client-logo-hellodoctor.webp` |
| Open Graph social image | `og-image.png` | `public/og-image.png` |

---

### 9.3 How to Update Image Paths in Components

#### Replacing image placeholders in service pages

Each service page (`app/products-services/*/page.tsx`) contains an `ImagePlaceholder` component that renders a blue gradient card. Replace it with a real image using Next.js `<Image>`:

**Before (placeholder):**
```tsx
<ImagePlaceholder caption="ERP dashboard showing HRM, finance and inventory modules" height="h-72" />
```

**After (real image):**
```tsx
import Image from "next/image";

<div className="relative w-full h-72 rounded-xl overflow-hidden">
  <Image
    src="/assets/erp-dashboard.webp"
    alt="Logical Triangle Ltd ERP dashboard showing HRM, finance and inventory modules"
    fill
    className="object-cover"
    sizes="(max-width: 768px) 100vw, 50vw"
  />
</div>
```

#### Replacing client logos in TrustedByMarquee

**File:** [`components/sections/TrustedByMarquee.tsx`](components/sections/TrustedByMarquee.tsx)

Current logos are text-based SVG placeholders. Replace the `LogoCard` component with:

```tsx
import Image from "next/image";

function LogoCard({ logo }: { logo: LogoEntry }) {
  return (
    <div
      className="flex-shrink-0 flex items-center justify-center mx-4"
      style={{ height: "52px", minWidth: "110px" }}
      title={logo.name}
    >
      <Image
        src={`/assets/client-logo-${logo.id}.webp`}
        alt={logo.name}
        width={110}
        height={40}
        className="object-contain grayscale opacity-50 hover:opacity-80 transition-opacity"
      />
    </div>
  );
}
```

#### Replacing the logo in Navbar and Footer

**File:** [`components/layout/Navbar.tsx`](components/layout/Navbar.tsx) — replace `<LogoMark />` SVG with:

```tsx
import Image from "next/image";

<Image
  src="/assets/logo.svg"
  alt="Logical Triangle Ltd"
  width={36}
  height={36}
  priority
/>
```

---

### 9.4 Recommended Image Dimensions

| Asset | Dimensions | Format | Notes |
|---|---|---|---|
| Company logo | SVG preferred, or 512×512 px | SVG or PNG (transparent) | Use SVG for sharpness at all sizes |
| Hero background image | 1600×900 px | WebP | Used as full-width background |
| Service page images | 1200×800 px | WebP | Used in 2-column grid layouts |
| Client logos | 300×120 px | WebP, PNG or SVG (transparent) | Displayed at ~110×40 px |
| Open Graph image | 1200×630 px | PNG | Used for social sharing previews |
| Favicon | 32×32 px and 192×192 px | ICO + PNG | Already set in `app/favicon.ico` |

---

### 9.5 Image Compression Guidance

Follow these guidelines to keep the website fast:

| Asset type | Maximum file size | Tool |
|---|---|---|
| Hero image | **300 KB** | Squoosh, ImageOptim, cwebp |
| Service page images | **180 KB each** | Squoosh, cwebp |
| Client logos | **50 KB each** | SVGO (for SVG), Squoosh (for WebP/PNG) |
| Open Graph image | **200 KB** | Squoosh |

**Recommended compression tool:** [Squoosh](https://squoosh.app) — free, browser-based, supports WebP output.

**Command-line WebP conversion (cwebp):**
```bash
cwebp -q 82 input.jpg -o output.webp
```

**Key rules:**
- Always use **WebP** format for photographs and screenshots
- Use **SVG** for logos and icons where possible
- Never use large uncompressed PNG or JPG files for hero or service images
- Do not import images directly from `src/` — always place them in `public/assets/` and reference via `/assets/filename.webp`
- Avoid using CSS `background-image` for large assets — use Next.js `<Image>` instead

---

### 9.6 Next.js Image Component Usage

Always use Next.js `<Image>` (from `next/image`) instead of plain `<img>` tags for:
- Automatic WebP/AVIF conversion
- Responsive srcset generation
- Lazy loading by default
- Layout shift prevention (CLS)

**Basic usage:**
```tsx
import Image from "next/image";

<Image
  src="/assets/erp-dashboard.webp"
  alt="Logical Triangle Ltd ERP Software dashboard"
  width={1200}
  height={800}
  className="rounded-xl"
/>
```

**Fill mode (for containers with known height):**
```tsx
<div className="relative w-full h-72 rounded-xl overflow-hidden">
  <Image
    src="/assets/erp-dashboard.webp"
    alt="Logical Triangle Ltd ERP Software dashboard"
    fill
    className="object-cover"
    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
  />
</div>
```

**Priority loading (above-the-fold images only):**
```tsx
<Image
  src="/assets/hero-network.webp"
  alt="Logical Triangle Ltd global network"
  fill
  priority   {/* ← only for hero/above-fold images */}
  className="object-cover"
/>
```

---

### 9.7 Alt Text Naming Examples

Use descriptive, brand-consistent alt text:

| Image | Good alt text |
|---|---|
| ERP dashboard | `"Logical Triangle Ltd Complete ERP Software dashboard showing HRM and finance modules"` |
| Training management | `"Logical Triangle Ltd Training Management Software — course tracking and certification dashboard"` |
| Mobile app | `"Logical Triangle Ltd mobile application development — Android and iOS app screens"` |
| Mobile game | `"Logical Triangle Ltd mobile game development — educational game interface"` |
| SEO dashboard | `"Logical Triangle Ltd SEO service — keyword rankings and organic traffic analytics"` |
| IT training | `"Logical Triangle Ltd IT Based Training — classroom session with participants"` |
| Company logo | `"Logical Triangle Ltd — Trusted IT Solutions"` |
| Client logo | `"ICT Division Bangladesh — Logical Triangle Ltd client"` |

---

### 9.8 Warnings

> ⚠️ **Do NOT use large uncompressed PNG or JPG files.** They will significantly slow down page load times and hurt Core Web Vitals scores.

> ⚠️ **Do NOT import images directly** using `import heroImg from "./hero.jpg"` if the image is in `public/`. Reference public assets via their URL path: `src="/assets/hero-network.webp"`.

> ⚠️ **Do NOT use CSS `background-image`** for large hero or service images. Use Next.js `<Image fill>` inside a positioned container instead.

> ⚠️ **Do NOT skip the `alt` attribute.** Every `<Image>` must have a meaningful `alt` text for accessibility and SEO.

> ⚠️ **Do NOT add `priority` to every image.** Only use `priority` on images that are visible above the fold (hero section, logo). All other images should use the default lazy loading.

---

## 10. Global Content Update System

The website uses a centralized data system located in `/lib/site-data/`. This allows you to update content globally from a single location.

### Data Files Overview

| File | Purpose | Used By |
|------|---------|---------|
| [`lib/site-data/brand.ts`](lib/site-data/brand.ts) | Company info, logo, hero image, contact details, offices | HeroSection, Navbar, Footer, all pages |
| [`lib/site-data/clients.ts`](lib/site-data/clients.ts) | Client/partner data with logos and sectors | TrustedByMarquee, Portfolio page |
| [`lib/site-data/stats.ts`](lib/site-data/stats.ts) | Company statistics (years, modules, industries) | StatsCounter, StatsBar, Hero badges |
| [`lib/site-data/services.ts`](lib/site-data/services.ts) | Products & services data | ServicesSection, Navbar, Footer |
| [`lib/site-data/index.ts`](lib/site-data/index.ts) | Central export point for all data | All components |

### How to Update Content

#### 1. Change Hero Image

Edit [`lib/site-data/brand.ts`](lib/site-data/brand.ts):

```typescript
export const assets = {
  heroImage: "/ltc-hero.png",  // ← Change this path
  logo: "/company_logo.png",
  // ...
};
```

Then place your new image in `/public/` folder.

#### 2. Change Company Logo

Edit [`lib/site-data/brand.ts`](lib/site-data/brand.ts):

```typescript
export const assets = {
  logo: "/company_logo.png",  // ← Change this path
  // ...
};
```

The logo will update automatically in:
- Navbar
- Footer
- HeroSection (desktop and mobile)

#### 3. Add a New Client/Partner

Edit [`lib/site-data/clients.ts`](lib/site-data/clients.ts):

```typescript
export const clients: Client[] = [
  // ... existing clients
  {
    id: "new-client",
    name: "New Client Name",
    shortName: "NC",
    sector: "Corporate",  // Government | Healthcare | Education | Corporate | NGO | Apparel | Finance | Technology
    logo: "/assets/clients/new-client.png",  // Optional - uses fallback if not provided
    fallback: "NC",
    fallbackColor: "#0056B3",
    active: true,
    priority: 15,  // Lower = higher priority
    description: "Brief description of engagement",
    projectType: "ERP Software",
  },
];
```

The client will automatically appear in:
- Homepage TrustedByMarquee
- Portfolio/Clients page client grid

#### 4. Update Company Statistics

Edit [`lib/site-data/stats.ts`](lib/site-data/stats.ts):

```typescript
export const stats: Stat[] = [
  {
    id: "experience",
    value: "12",      // ← Change the number
    suffix: "+",
    label: "Years Experience",
    // ...
  },
  // ...
];
```

Stats will update automatically in:
- Homepage StatsBar
- About Us page stats
- Portfolio page stats
- Hero section floating badges

#### 5. Add/Remove a Service

Edit [`lib/site-data/services.ts`](lib/site-data/services.ts):

```typescript
export const services: Service[] = [
  {
    id: "new-service",
    title: "New Service Name",
    shortTitle: "New Service",
    description: "Service description...",
    icon: SomeIcon,  // Import from lucide-react
    href: "/products-services/new-service",
    features: ["Feature 1", "Feature 2", "Feature 3"],
    cta: "Explore New Service",
    imageBg: "linear-gradient(135deg, #0B1F33 0%, #0056B3 60%, #004494 100%)",
    active: true,
    order: 7,
    showInNav: true,
    showInFooter: true,
    showOnHomepage: true,
  },
];
```

The service will automatically appear in:
- Navbar dropdown
- Footer services list
- Homepage ServicesSection

#### 6. Update Contact Information

Edit [`lib/site-data/brand.ts`](lib/site-data/brand.ts):

```typescript
export const contact = {
  email: "info@logicaltriangle.com",
  phoneBD: "+880 1842-99-1971",
  phoneUK: "+44 0203 6171244",
  // ...
};

export const offices: Office[] = [
  {
    id: "bd-dhaka",
    city: "Dhaka",
    address: "Your new address here",
    phone: "+880 1842-99-1971",
    // ...
  },
];
```

### Image Asset Locations

Place images in the following directories:

```
public/
├── company_logo.png          # Company logo
├── ltc-hero.png              # Hero background image
├── assets/
│   ├── clients/              # Client/partner logos
│   │   ├── ict-division.png
│   │   ├── hellodoctor.png
│   │   └── ...
│   └── services/             # Service images (if needed)
```

### Import Examples

```typescript
// Import specific data
import { brand, assets, contact, offices } from "@/lib/site-data";

// Import client helpers
import { getActiveClients, getMarqueeClients } from "@/lib/site-data";

// Import stats helpers
import { getCompactStats, getHomepageStats } from "@/lib/site-data";

// Import services helpers
import { getNavServices, getFooterServices, getHomepageServices } from "@/lib/site-data";
```

### Components Using Global Data

| Component | Data Used |
|-----------|-----------|
| `HeroSection` | `brand`, `assets` |
| `Navbar` | `brand`, `assets`, `getNavServices()` |
| `Footer` | `brand`, `assets`, `contact`, `offices`, `getFooterServices()` |
| `TrustedByMarquee` | `getMarqueeClients()` |
| `StatsCounter` | `getCompactStats()` |
| `ServicesSection` | `getHomepageServices()` |

---

## 11. Known TODOs & Future Work

### Form API integration

**File:** [`app/contact/page.tsx`](app/contact/page.tsx)

The contact form currently shows a success state on submit without sending data anywhere. To activate:
1. Create `app/api/contact/route.ts` (Next.js Route Handler)
2. Replace the `setSubmitted(true)` call with a `fetch('/api/contact', ...)` call
3. Add form validation and error handling

### Google Maps embed

**File:** [`app/contact/page.tsx`](app/contact/page.tsx)

Replace the placeholder `<div>` with a Google Maps `<iframe>` embed using your API key.

### Real client logos

**File:** [`components/sections/TrustedByMarquee.tsx`](components/sections/TrustedByMarquee.tsx)

Current logos are text-based SVG placeholders. Replace with `<Image>` components pointing to real PNG/SVG/WebP assets in `public/assets/`.

### Open Graph image

**File:** [`app/page.tsx`](app/page.tsx)

Create and add `/public/og-image.png` (1200×630 px) for social sharing previews.

### External image domains

**File:** [`next.config.ts`](next.config.ts)

```ts
remotePatterns: [
  // Add external image domains here when needed
  // { hostname: "cdn.logicaltriangle.com" },
],
```

Add CDN hostname when using `<Image>` with external URLs.

---

## 11. Deployment

### Build for production

```bash
cd ltc/frontend
npm run build
npm run start
```

The production server runs on **http://localhost:3000** by default.

### Environment variables

No environment variables are required for the current static build. When the contact form API is implemented, add:

```env
# .env.local
CONTACT_API_SECRET=your_secret_here
SMTP_HOST=your_smtp_host
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_password
```

### Recommended deployment platforms

| Platform | Notes |
|---|---|
| **Vercel** | Zero-config Next.js deployment. Connect GitHub repo and deploy automatically. |
| **Netlify** | Supports Next.js via `@netlify/plugin-nextjs`. |
| **AWS / DigitalOcean** | Run `npm run build && npm run start` behind a reverse proxy (nginx/Caddy). |

### Vercel quick deploy

1. Push the `frontend/` directory to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Set **Root Directory** to `frontend`
4. Deploy — Vercel auto-detects Next.js

---

*Last updated: May 2026 — Logical Triangle Ltd Frontend v0.2.0*
