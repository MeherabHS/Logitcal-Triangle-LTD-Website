import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Smartphone, Code2, Shield, Zap, RefreshCw, BarChart3 } from "lucide-react";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/products-services/mobile-application-development" },
  title: "Mobile Application Development",
  description:
    "Custom Android, iOS and cross-platform apps for businesses, NGOs, health programmes and government, built by Logical Triangle in Dhaka.",
};


function ServiceImage({ alt, height = "h-64", priority = false }: { alt: string; height?: string; priority?: boolean }) {
  return (
    <div className={`relative w-full ${height} rounded-xl overflow-hidden`}>
      <Image
        src="/assets/services/mobile-app.jpg"
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}

const features = [
  { icon: Smartphone, title: "Android & iOS Development", desc: "Native Android and iOS applications built with platform-specific best practices for optimal performance and user experience." },
  { icon: Code2, title: "Cross-Platform Development", desc: "Single codebase solutions using React Native or Flutter that deploy to both Android and iOS, reducing cost and time to market." },
  { icon: Shield, title: "Secure Architecture", desc: "End-to-end encryption, secure authentication, data protection and compliance with mobile security standards." },
  { icon: Zap, title: "Performance Optimisation", desc: "Fast loading times, smooth interactions, efficient battery usage and optimised network requests for the best user experience." },
  { icon: RefreshCw, title: "API & Backend Integration", desc: "Seamless integration with REST APIs, third-party services, payment gateways, maps, notifications and cloud backends." },
  { icon: BarChart3, title: "Analytics & Monitoring", desc: "In-app analytics, crash reporting, user behaviour tracking and performance monitoring to continuously improve your application." },
];

const appTypes = [
  "Enterprise workforce management apps",
  "Healthcare patient and clinic apps",
  "E-commerce and retail mobile platforms",
  "Field service and logistics applications",
  "NGO beneficiary management apps",
  "Educational and e-learning mobile apps",
  "Government service delivery applications",
  "Banking and financial service apps",
];

const process = [
  { step: "01", title: "Discovery & Planning", desc: "We define app objectives, user personas, feature scope, technical requirements and project timeline." },
  { step: "02", title: "UI/UX Design", desc: "Wireframes, prototypes and visual designs are created and reviewed before any development begins." },
  { step: "03", title: "Development", desc: "Agile development sprints with regular builds, code reviews and client demonstrations at each milestone." },
  { step: "04", title: "Quality Assurance", desc: "Comprehensive testing across devices, OS versions and network conditions to ensure reliability." },
  { step: "05", title: "App Store Submission", desc: "We handle Google Play and Apple App Store submission, review processes and compliance requirements." },
  { step: "06", title: "Post-Launch Support", desc: "Bug fixes, OS updates, feature enhancements and performance monitoring after your app goes live." },
];

export default function MobileAppDevelopmentPage() {
  return (
    <main id="main-content" role="main">
      <ServiceJsonLd href="/products-services/mobile-application-development" />

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden pt-32 pb-20"
        style={{ background: "linear-gradient(180deg, #071B2F 0%, #0B1F33 100%)" }}
        aria-label="Mobile Application Development hero"
      >
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(0,86,179,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,86,179,0.06) 1px, transparent 1px)", backgroundSize: "60px 60px" }} aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-white mb-5" style={{ fontFamily: "var(--font-heading)" }}>
                Mobile Application{" "}
                <span style={{ color: "#FFC400" }}>Development</span>
              </h1>
              <p className="text-base leading-relaxed mb-8" style={{ color: "rgba(234,244,255,0.78)", fontFamily: "var(--font-body)", maxWidth: "480px" }}>
                Custom Android, iOS and cross-platform mobile applications designed for real-world business operations — built with clean UI, secure architecture and reliable performance for organisations in Bangladesh, the UK and beyond.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "#FFC400", color: "#071B2F", fontFamily: "var(--font-heading)", boxShadow: "0 4px 14px rgba(255,196,0,0.3)" }}>
                  Discuss Your App <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:bg-white/10" style={{ color: "#ffffff", border: "2px solid rgba(255,255,255,0.3)", fontFamily: "var(--font-heading)" }}>
                  Get a Quote
                </Link>
              </div>
            </div>

            <ServiceImage
              alt="Mobile app screens showing Android and iOS application interfaces for enterprise use"
              height="h-72"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section className="py-16 bg-white" aria-label="Overview">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>Mobile Solutions Built for Real Business Needs</h2>
            <div className="h-[3px] rounded-full mb-5" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
            <p className="text-base text-gray-600 leading-relaxed mb-4" style={{ fontFamily: "var(--font-body)" }}>
              Logical Triangle Ltd develops mobile applications that help organisations extend their services, improve field operations and engage users on the devices they use every day. Our mobile development team has experience building applications for healthcare, enterprise, NGO, government and commercial clients across Bangladesh and international markets.
            </p>
            <p className="text-base text-gray-600 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
              Every application we build is designed around your users&apos; actual workflows — not generic templates. We focus on practical usability, reliable performance and long-term maintainability.
            </p>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-16" style={{ backgroundColor: "#F4F8FF" }} aria-label="Key features">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-3" style={{ fontFamily: "var(--font-heading)" }}>Full-Cycle Mobile Development Capabilities</h2>
            <div className="h-[3px] rounded-full" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white border border-[#D8E8FF] rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                <div className="w-11 h-11 rounded-lg bg-[#EAF4FF] flex items-center justify-center mb-4">
                  <Icon size={20} className="text-[#0056B3]" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#071B2F] mb-2" style={{ fontFamily: "var(--font-heading)" }}>{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APP TYPES ── */}
      <section className="py-16 bg-white" aria-label="Application types">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>Applications We Build</h2>
              <div className="h-[3px] rounded-full mb-5" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
              <p className="text-base text-gray-600 leading-relaxed mb-6" style={{ fontFamily: "var(--font-body)" }}>
                Our mobile development experience spans a wide range of application types across multiple sectors.
              </p>
              <div className="space-y-3">
                {appTypes.map((type) => (
                  <div key={type} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-[#0056B3] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm text-gray-700" style={{ fontFamily: "var(--font-body)" }}>{type}</span>
                  </div>
                ))}
              </div>
            </div>

            <ServiceImage
              alt="Mobile app portfolio showing healthcare, enterprise and NGO application screens"
              height="h-80"
            />
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-16" style={{ backgroundColor: "#F4F8FF" }} aria-label="Development process">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-3" style={{ fontFamily: "var(--font-heading)" }}>From Concept to App Store</h2>
            <div className="h-[3px] rounded-full" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map(({ step, title, desc }) => (
              <div key={step} className="relative p-6 rounded-xl border border-[#D8E8FF] bg-white">
                <div className="text-4xl font-extrabold mb-3" style={{ color: "rgba(0,86,179,0.12)", fontFamily: "var(--font-heading)" }}>{step}</div>
                <h3 className="text-base font-bold text-[#071B2F] mb-2" style={{ fontFamily: "var(--font-heading)" }}>{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY LOGICAL TRIANGLE LTD ── */}
      <section className="py-16" style={{ background: "linear-gradient(180deg, #071B2F 0%, #0B1F33 100%)" }} aria-label="Why Logical Triangle Ltd">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6" style={{ fontFamily: "var(--font-heading)" }}>Why Choose Logical Triangle Ltd</h2>
              <div className="space-y-4">
                {[
                  { title: "Experienced Development Team", desc: "Our mobile developers have built applications for healthcare, enterprise, NGO and government clients across multiple platforms." },
                  { title: "User-Centred Design", desc: "We prioritise usability and practical workflow design so your users actually adopt and benefit from the application." },
                  { title: "Secure & Scalable", desc: "Applications are built with security best practices and scalable architecture to grow with your organisation." },
                  { title: "Full Post-Launch Support", desc: "We provide ongoing maintenance, OS compatibility updates and feature development after your app launches." },
                ].map(({ title, desc }) => (
                  <div key={title} className="flex gap-3">
                    <CheckCircle2 size={18} className="text-[#FFC400] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-white mb-0.5" style={{ fontFamily: "var(--font-heading)" }}>{title}</p>
                      <p className="text-sm leading-relaxed" style={{ color: "rgba(234,244,255,0.72)", fontFamily: "var(--font-body)" }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <ServiceImage
              alt="Mobile development team working on Android and iOS applications"
              height="h-72"
            />
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16" style={{ background: "linear-gradient(135deg, #0056B3 0%, #004494 100%)" }} aria-label="Get a quote">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Ready to Build Your Mobile Application?
          </h2>
          <p className="text-base mb-8" style={{ color: "rgba(234,244,255,0.82)", fontFamily: "var(--font-body)" }}>
            Share your requirements with Logical Triangle Ltd and we will provide a detailed proposal and development timeline.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "#FFC400", color: "#071B2F", fontFamily: "var(--font-heading)", boxShadow: "0 4px 18px rgba(255,196,0,0.35)" }}>
            Get a Quote <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}