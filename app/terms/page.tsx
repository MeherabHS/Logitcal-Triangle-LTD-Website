import type { Metadata } from "next";
import Link from "next/link";
import { colors } from "@/lib/site-data/brand";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of Service",
  description:
    "The terms that apply when you use the Logical Triangle Ltd website and contact us through it.",
};


export default function TermsOfServicePage() {
  return (
    <main id="main-content" role="main">
      <section
        className="relative overflow-hidden pt-32 pb-20"
        style={{
          background: `linear-gradient(180deg, ${colors.darkBg} 0%, ${colors.darkBgAlt} 100%)`,
        }}
        aria-label="Terms of Service Header"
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
            Terms of <span style={{ color: colors.accent }}>Service</span>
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

      <section className="py-16 bg-white" aria-label="Terms of Service Content">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none" style={{ color: colors.textSecondary, fontFamily: "var(--font-body)" }}>
            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              1. Informational Use
            </h2>
            <p className="mb-6 leading-relaxed">
              The content on the Logical Triangle Ltd website is provided for general informational purposes only. By accessing and using this website, you accept and agree to be bound by the terms and provisions of this agreement.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              2. Intellectual Property
            </h2>
            <p className="mb-6 leading-relaxed">
              All content, materials, trademarks, and logos on this website are the intellectual property of Logical Triangle Ltd unless otherwise stated. You may not reproduce, distribute, or otherwise use any materials without our prior written consent.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              3. Permitted Use
            </h2>
            <p className="mb-6 leading-relaxed">
              You are granted a limited license to access and make personal, non-commercial use of this website. You may not download (other than page caching) or modify the website or any portion of it without our express written consent.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              4. Prohibited Misuse
            </h2>
            <p className="mb-6 leading-relaxed">
              You must not use our website in any way that causes, or may cause, damage to the website or impairment of the availability or accessibility of the website. Unauthorised use of this website may give rise to a claim for damages and/or be a criminal offence.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              5. Third-Party Links
            </h2>
            <p className="mb-6 leading-relaxed">
              Our website may contain links to third-party websites or services that are not owned or controlled by Logical Triangle Ltd. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              6. Accuracy and Availability Disclaimer
            </h2>
            <p className="mb-6 leading-relaxed">
              While we strive to ensure the information on this website is correct, we do not warrant its completeness or accuracy; nor do we commit to ensuring that the website remains available or that the material on the website is kept up to date.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              7. Limitation of Liability
            </h2>
            <p className="mb-6 leading-relaxed">
              Logical Triangle Ltd will not be liable for any direct, indirect, special, or consequential loss or damage arising under these terms and conditions or in connection with our website.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              8. Changes to Terms
            </h2>
            <p className="mb-6 leading-relaxed">
              We reserve the right to revise these Terms of Service at any time. By using this website, you are expected to review these terms regularly to ensure you understand all terms and conditions governing the use of this website.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              9. Contact Information
            </h2>
            <p className="mb-6 leading-relaxed">
              If you have any questions regarding these Terms of Service, please contact us at:<br />
              Email: <Link href="mailto:info@logicaltriangle.co" style={{ color: colors.primary }} className="hover:underline">info@logicaltriangle.co</Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
