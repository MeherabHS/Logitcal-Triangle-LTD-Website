import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TrustedByMarquee from "@/components/sections/TrustedByMarquee";
import StatsBar from "@/components/sections/StatsBar";
import IndustryVerticals from "@/components/sections/IndustryVerticals";
import WhyLT from "@/components/sections/WhyLT";
import CTASection from "@/components/sections/CTASection";

/* ============================================================
   PAGE-LEVEL METADATA
   ============================================================ */

export const metadata: Metadata = {
  title: "Logical Triangle Ltd — Innovative IT Solutions | Global Standards",
  description:
    "Logical Triangle Ltd is a UK–Bangladesh based IT company providing custom software development, ERP, healthcare IT, LMS, mobile applications and digital transformation solutions for public and private sector clients.",
  alternates: {
    canonical: "https://logicaltriangle.com",
  },
  openGraph: {
    title: "Logical Triangle Ltd — Innovative IT Solutions | Global Standards",
    description:
      "UK–Bangladesh IT company delivering custom software, ERP, healthcare IT, telemedicine, LMS and digital solutions to global standards.",
    url: "https://logicaltriangle.com",
    images: [
      {
        url: "/company_logo.png",
        width: 400,
        height: 150,
        alt: "Logical Triangle Ltd — Innovative IT Solutions | Global Standards",
      },
    ],
  },
};

/* ============================================================
   ISR CONFIGURATION — Revalidate every hour
   ============================================================ */
export const revalidate = 3600;

/* ============================================================
   HOMEPAGE — Server Component
   Section order:
   1. Hero
   2. Services (7 enterprise service cards)
   3. Trusted By (logo marquee)
   4. Stats Bar (counter)
   5. Industry Verticals (7 industries)
   6. Why Logical Triangle (credibility + proof + FAQ)
   7. CTA Section
   ============================================================ */

export default function HomePage() {
  return (
    <main id="main-content" role="main">
      <HeroSection />
      <ServicesSection />
      <TrustedByMarquee />
      <StatsBar />
      <IndustryVerticals />
      <WhyLT />
      <CTASection />
    </main>
  );
}

