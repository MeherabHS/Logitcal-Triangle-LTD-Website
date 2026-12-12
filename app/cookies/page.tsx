import type { Metadata } from "next";
import Link from "next/link";
import { colors } from "@/lib/site-data/brand";

export const metadata: Metadata = {
  title: "Cookie Policy — Logical Triangle Ltd",
  description: "Cookie Policy for Logical Triangle Ltd. Find out how we use cookies on our website.",
};

export const revalidate = 3600;

export default function CookiePolicyPage() {
  return (
    <main id="main-content" role="main">
      <section
        className="relative overflow-hidden pt-32 pb-20"
        style={{
          background: `linear-gradient(180deg, ${colors.darkBg} 0%, ${colors.darkBgAlt} 100%)`,
        }}
        aria-label="Cookie Policy Header"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,86,179,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,86,179,0.06) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-white mb-5"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Cookie <span style={{ color: colors.accent }}>Policy</span>
          </h1>

          <p
            className="text-base leading-relaxed mx-auto"
            style={{
              color: colors.textOnDark,
              fontFamily: "var(--font-body)",
              maxWidth: "480px",
            }}
          >
            Last Updated: August 2026
          </p>
        </div>
      </section>

      <section className="py-16 bg-white" aria-label="Cookie Policy Content">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none" style={{ color: colors.textSecondary, fontFamily: "var(--font-body)" }}>
            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              1. Our Stance on Cookies
            </h2>
            <p className="mb-6 leading-relaxed">
              At Logical Triangle Ltd, we believe in a privacy-first approach. We are transparent about the technologies used on our website and strive to minimise any unnecessary tracking.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              2. No Third-Party Tracking
            </h2>
            <p className="mb-6 leading-relaxed">
              We want to state clearly that our website <strong>does not use</strong> analytics cookies, advertising cookies, tracking pixels, or third-party embeds. You will not find Google Analytics, Meta Pixel, or any other third-party tracking services running on this site.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              3. Technical & Infrastructure Cookies
            </h2>
            <p className="mb-6 leading-relaxed">
              Logical Triangle Ltd does not intentionally use analytics, advertising, profiling, or non-essential tracking cookies on this website. Certain hosting, reverse proxy (such as Nginx), or infrastructure security components may use strictly necessary technical headers or cookies where required for traffic routing and network security.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              4. No Non-Essential Cookies or Tracking
            </h2>
            <p className="mb-6 leading-relaxed">
              Because we do not use any non-essential, marketing, or behavioural tracking cookies, a cookie consent banner is not required. Your browsing experience remains private and un-tracked.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              5. Contact Us
            </h2>
            <p className="mb-6 leading-relaxed">
              If you have any questions or concerns about our use of cookies or our privacy practices, please do not hesitate to contact us at:<br />
              Email: <Link href="mailto:info@logicaltriangle.com" style={{ color: colors.primary }} className="hover:underline">info@logicaltriangle.com</Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
