import type { Metadata } from "next";
import Link from "next/link";
import LegalHeader from "@/components/page/LegalHeader";
import { colors } from "@/lib/site-data/brand";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy",
  description: "Privacy Policy for Logical Triangle Ltd. Learn how we handle and protect your data.",
};


export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" role="main">
      <LegalHeader title="Privacy Policy" updated="August 2026" />

      <section className="py-16 bg-white" aria-label="Privacy Policy Content">
        <div className="wrap"><div className="max-w-3xl">
          <div className="prose prose-lg max-w-none" style={{ color: colors.textSecondary, fontFamily: "var(--font-body)" }}>
            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              1. Introduction
            </h2>
            <p className="mb-6 leading-relaxed">
              Logical Triangle Ltd ("we", "us", or "our") respects your privacy and is committed to protecting your personal data. This Privacy Policy informs you about how we look after your personal data when you visit our website (https://logicaltriangle.co) and tells you about your privacy rights.
            </p>
            
            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              2. Data We Collect
            </h2>
            <p className="mb-4 leading-relaxed">
              We only collect data that you voluntarily provide to us when you fill out our contact form. This includes:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>Full Name</li>
              <li>Email Address</li>
              <li>Phone Number</li>
              <li>Organisation Name</li>
              <li>Message details</li>
            </ul>
            <p className="mb-6 leading-relaxed">
              Additionally, standard server logs are maintained for security and operational purposes, which may include your IP address, browser type, and timestamp of access.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              3. Purpose of Processing
            </h2>
            <p className="mb-6 leading-relaxed">
              We process the information you provide solely for the purpose of responding to your inquiries, providing quotes for our services, and communicating with you regarding your project requirements.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              4. Data Sharing and Third Parties
            </h2>
            <p className="mb-6 leading-relaxed">
              We do not sell, trade, or rent your personal information to third parties. Our contact form submissions are processed and sent securely via our third-party email hosting provider (Brevo SMTP).
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              5. Data Security &amp; Retention
            </h2>
            <p className="mb-6 leading-relaxed">
              We have implemented appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorised way. We retain your personal data only for as long as necessary to fulfil the purposes for which we collected it.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              6. User Inquiries About Privacy
            </h2>
            <p className="mb-6 leading-relaxed">
              If you have any questions about this Privacy Policy or our privacy practices, please contact us.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              7. Policy Changes
            </h2>
            <p className="mb-6 leading-relaxed">
              We may update this policy from time to time. Any changes will be posted on this page with an updated revision date.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: colors.textPrimary, fontFamily: "var(--font-heading)" }}>
              8. Contact Information
            </h2>
            <p className="mb-6 leading-relaxed">
              For any privacy-related matters, you can reach Logical Triangle Ltd at:<br />
              Email: <Link href="mailto:info@logicaltriangle.co" style={{ color: colors.primary }} className="hover:underline">info@logicaltriangle.co</Link>
            </p>
          </div>
        </div>
      </div>
      </section>
    </main>
  );
}
