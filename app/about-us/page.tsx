import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Globe,
  Shield,
  Users,
  Award,
  HeadphonesIcon,
  MapPin,
} from "lucide-react";
import StatsCounter from "@/components/sections/StatsCounter";

export const metadata: Metadata = {
  title: "About Us — Logical Triangle Ltd",
  description:
    "Logical Triangle Ltd is a UK–Bangladesh based IT company delivering custom software, ERP, mobile applications, healthcare IT, training systems and digital solutions to global standards.",
};

export const revalidate = 3600;

function ServiceImage({
  alt,
  height = "h-64 sm:h-80 lg:h-[420px]",
  priority = false,
  src = "/assets/hero/hero-bg-v2.jpeg",
  imageClassName = "object-cover object-center",
}: {
  alt: string;
  height?: string;
  priority?: boolean;
  src?: string;
  imageClassName?: string;
}) {
  return (
    <div
      className={`relative w-full ${height} overflow-hidden rounded-2xl bg-[#071B2F]/5 shadow-xl transition-all duration-300`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className={`${imageClassName} rounded-2xl`}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
      />
      <div className="absolute inset-0 rounded-2xl ring-1 ring-black/10 pointer-events-none" />
    </div>
  );
}

const values = [
  {
    icon: Shield,
    title: "Quality & Security",
    desc: "Every system we build is designed with security, reliability and quality assurance as core requirements — not afterthoughts.",
  },
  {
    icon: Users,
    title: "Client Partnership",
    desc: "We work as long-term technology partners, not one-off vendors. Our success is measured by the success of our clients.",
  },
  {
    icon: Award,
    title: "Proven Excellence",
    desc: "Our ERP platform has been independently tested by the Institute of Information Technology (IIT), University of Dhaka.",
  },
  {
    icon: Globe,
    title: "Global Standards",
    desc: "With offices in both Bangladesh and the UK, we apply international service standards to every project we deliver.",
  },
  {
    icon: HeadphonesIcon,
    title: "Continuous Support",
    desc: "We provide post-deployment technical support, system maintenance and ongoing client communication as standard.",
  },
  {
    icon: CheckCircle2,
    title: "Practical Solutions",
    desc: "We focus on systems that actually work in the real world — user-friendly, affordable and built around your workflows.",
  },
];

const services = [
  "Complete ERP Software",
  "Training Management Software",
  "Mobile Application Development",
  "Mobile Game Development",
  "Search Engine Optimization",
  "IT Based Training",
  "Custom Software Development",
  "Healthcare IT & Telemedicine",
  "Web Application Development",
  "Digital Content Creation",
];

export default function AboutUsPage() {
  return (
    <main id="main-content" role="main">
      <section
        className="relative overflow-hidden pt-32 pb-20"
        style={{
          background: "linear-gradient(180deg, #071B2F 0%, #0B1F33 100%)",
        }}
        aria-label="About Logical Triangle Ltd"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,86,179,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,86,179,0.06) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1
                className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-white mb-5"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                About Logical Triangle{" "}
                <span style={{ color: "#FFC400" }}>Ltd</span>
              </h1>

              <p
                className="text-base leading-relaxed mb-8"
                style={{
                  color: "rgba(234,244,255,0.78)",
                  fontFamily: "var(--font-body)",
                  maxWidth: "480px",
                }}
              >
                A UK–Bangladesh based IT company delivering custom software, ERP
                systems, mobile applications, healthcare IT, training platforms
                and digital solutions to organisations across Bangladesh, the UK
                and internationally.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: "#FFC400", color: "#071B2F" }}
                >
                  Get in Touch <ArrowRight size={15} aria-hidden="true" />
                </Link>

                <Link
                  href="/products-services/complete-erp-software"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:bg-white/10"
                  style={{
                    color: "white",
                    border: "1px solid rgba(234,244,255,0.3)",
                  }}
                >
                  Our Products
                </Link>
              </div>
            </div>

            <ServiceImage
              alt="Logical Triangle Ltd team and office — UK and Bangladesh presence"
              priority
              src="/assets/hero/hero-bg-v2.jpeg"
              imageClassName="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <StatsCounter animate={true} />

      <section className="py-16 bg-white" aria-label="Company introduction">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-3xl font-bold text-[#071B2F] mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                A Trusted Technology Partner for Over a Decade
              </h2>

              <div
                className="h-[3px] rounded-full mb-5"
                style={{
                  background: "linear-gradient(90deg, #0056B3, #FFC400)",
                  maxWidth: "160px",
                }}
                aria-hidden="true"
              />

              <p
                className="text-base text-gray-600 leading-relaxed mb-4"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Logical Triangle Ltd is an IT company with offices in Dhaka,
                Bangladesh and London, United Kingdom. We have been delivering
                technology solutions to government institutions, corporate
                clients and international organisations since 2013.
              </p>

              <p
                className="text-base text-gray-600 leading-relaxed mb-4"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Our team of over 200 skilled professionals combines technical
                expertise with deep domain knowledge across multiple sectors —
                enabling us to build systems that are not just technically
                sound, but deeply aligned with real-world business needs.
              </p>

              <p
                className="text-base text-gray-600 leading-relaxed"
                style={{ fontFamily: "var(--font-body)" }}
              >
                We are a BASIS member organisation and our ERP platform has been
                independently tested and verified by the Institute of
                Information Technology (IIT) at the University of Dhaka —
                ensuring quality and reliability to international standards.
              </p>
            </div>

            <ServiceImage
              alt="Logical Triangle Ltd corporate office in Dhaka, Bangladesh"
              src="/assets/hero/room.jpeg"
              imageClassName="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section
        className="py-16"
        style={{ backgroundColor: "#F4F8FF" }}
        aria-label="Vision and mission"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-[#D8E8FF] shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#EAF4FF] flex items-center justify-center mb-5">
                <Globe
                  size={22}
                  className="text-[#0056B3]"
                  aria-hidden="true"
                />
              </div>

              <h2
                className="text-2xl font-bold text-[#071B2F] mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Our Vision
              </h2>

              <p
                className="text-base text-gray-600 leading-relaxed"
                style={{ fontFamily: "var(--font-body)" }}
              >
                To be the most trusted technology partner for organisations in
                Bangladesh and the UK — delivering innovative, practical and
                affordable digital solutions that drive real operational impact.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-[#D8E8FF] shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#EAF4FF] flex items-center justify-center mb-5">
                <Award
                  size={22}
                  className="text-[#0056B3]"
                  aria-hidden="true"
                />
              </div>

              <h2
                className="text-2xl font-bold text-[#071B2F] mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Our Mission
              </h2>

              <p
                className="text-base text-gray-600 leading-relaxed"
                style={{ fontFamily: "var(--font-body)" }}
              >
                To design and deliver user-friendly, secure and scalable
                technology solutions that help organisations improve
                productivity, streamline operations and achieve their strategic
                objectives.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white" aria-label="What we do">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <ServiceImage
              alt="Logical Triangle Ltd product and service portfolio overview"
              src="/assets/hero/room2.jpeg"
              imageClassName="object-cover object-[52%_center]"
            />

            <div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#071B2F] leading-tight tracking-[-0.03em] mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                End-to-End Technology Solutions
              </h2>

              <div
                className="h-[3px] rounded-full mb-6"
                style={{
                  background: "linear-gradient(90deg, #0056B3, #FFC400)",
                  maxWidth: "180px",
                }}
                aria-hidden="true"
              />

              <p
                className="text-base sm:text-[17px] leading-[1.85] text-[#475569] mb-8"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Logical Triangle Ltd provides a comprehensive range of IT
                products and services — from enterprise software and mobile
                applications to training systems, digital marketing and IT
                education.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4">
                {services.map((s) => (
                  <div key={s} className="flex items-start gap-3">
                    <CheckCircle2
                      size={17}
                      className="mt-[3px] text-[#0056B3] flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span
                      className="text-[15px] leading-relaxed text-[#1E293B]"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {s}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-16"
        style={{ backgroundColor: "#F4F8FF" }}
        aria-label="Our values"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2
              className="text-3xl font-bold text-[#071B2F] mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              What Drives Us
            </h2>

            <div
              className="h-[3px] rounded-full"
              style={{
                background: "linear-gradient(90deg, #0056B3, #FFC400)",
                maxWidth: "120px",
              }}
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white border border-[#D8E8FF] rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-lg bg-[#EAF4FF] flex items-center justify-center mb-4">
                  <Icon
                    size={20}
                    className="text-[#0056B3]"
                    aria-hidden="true"
                  />
                </div>

                <h3
                  className="text-base font-bold text-[#071B2F] mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {title}
                </h3>

                <p
                  className="text-sm text-gray-600 leading-relaxed"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white" aria-label="Our offices">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2
              className="text-3xl font-bold text-[#071B2F] mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Bangladesh &amp; UK Offices
            </h2>

            <div
              className="h-[3px] rounded-full mb-4"
              style={{
                background: "linear-gradient(90deg, #0056B3, #FFC400)",
                maxWidth: "120px",
              }}
              aria-hidden="true"
            />

            <p
              className="text-gray-600"
              style={{
                fontFamily: "var(--font-body)",
                maxWidth: "40rem",
              }}
            >
              With offices in Dhaka and London, we provide local implementation
              support while maintaining international service standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                flag: "🇧🇩",
                label: "Dhaka Office",
                city: "Dhaka, Bangladesh",
                address:
                  "1286/3 Begum Rokeya Sarani, Kazipara, Dhaka, Bangladesh",
              },
              {
                flag: "🇬🇧",
                label: "UK Office",
                city: "London, United Kingdom",
                address: "124 Whitechapel Road, London E1 1JE, United Kingdom",
              },
            ].map(({ flag, label, city, address }) => (
              <div
                key={label}
                className="bg-white border border-[#D8E8FF] rounded-xl p-6 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl" aria-hidden="true">
                    {flag}
                  </span>

                  <div>
                    <p
                      className="text-xs font-bold uppercase tracking-widest text-[#0056B3]"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {label}
                    </p>

                    <p
                      className="text-sm font-semibold text-[#071B2F]"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {city}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <MapPin
                    size={14}
                    className="text-[#0056B3] flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />

                  <p
                    className="text-sm text-gray-600 leading-relaxed"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {address}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-16"
        style={{
          background: "linear-gradient(180deg, #071B2F 0%, #0B1F33 100%)",
        }}
        aria-label="Quality and support philosophy"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-3xl font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Our Commitment to Quality and Customer Support
              </h2>

              <p
                className="text-base leading-relaxed mb-6"
                style={{
                  color: "rgba(234,244,255,0.78)",
                  fontFamily: "var(--font-body)",
                }}
              >
                At Logical Triangle Ltd, quality is not a department — it is a
                culture. Every system we build goes through structured testing,
                user acceptance review and quality assurance before deployment.
              </p>

              <p
                className="text-base leading-relaxed mb-6"
                style={{
                  color: "rgba(234,244,255,0.78)",
                  fontFamily: "var(--font-body)",
                }}
              >
                Our customer support philosophy is built on responsiveness,
                transparency and long-term commitment. We maintain active
                communication with clients after deployment, provide timely
                technical support and continuously monitor system performance.
              </p>

              <div className="space-y-3">
                {[
                  "BASIS member organisation",
                  "ERP tested by IIT, University of Dhaka",
                  "Structured QA process on all projects",
                  "Post-deployment support as standard",
                  "Long-term client relationship focus",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <CheckCircle2
                      size={16}
                      className="text-[#FFC400] flex-shrink-0"
                      aria-hidden="true"
                    />

                    <span
                      className="text-sm"
                      style={{
                        color: "rgba(234,244,255,0.85)",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <ServiceImage
              alt="Logical Triangle Ltd quality assurance and customer support team"
              src="/assets/hero/hero-bg-v2.jpeg"
              imageClassName="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section
        className="py-16"
        style={{
          background: "linear-gradient(135deg, #0056B3 0%, #004494 100%)",
        }}
        aria-label="Contact us"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-3xl font-extrabold text-white mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Ready to Work With Logical Triangle Ltd?
          </h2>

          <p
            className="text-base mb-8"
            style={{
              color: "rgba(234,244,255,0.82)",
              fontFamily: "var(--font-body)",
            }}
          >
            Contact our team to discuss your technology requirements and find
            out how Logical Triangle Ltd can help your organisation.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5"
            style={{ backgroundColor: "#FFC400", color: "#071B2F" }}
          >
            Get a Quote <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
