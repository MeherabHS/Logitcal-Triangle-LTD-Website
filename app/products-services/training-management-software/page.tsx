import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, BookOpen, Users, BarChart3, Award, Monitor, ClipboardList } from "lucide-react";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/products-services/training-management-software" },
  title: "Training Management Software",
  description:
    "Plan, deliver and track training programmes, attendance, assessments and certificates in one system, from Logical Triangle Ltd.",
};


function ServiceImage({ alt, height = "h-64", priority = false }: { alt: string; height?: string; priority?: boolean }) {
  return (
    <div className={`relative w-full ${height} rounded-xl overflow-hidden`}>
      <Image
        src="/assets/services/training.jpg"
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
  { icon: BookOpen, title: "Course & Programme Management", desc: "Create, schedule and manage training courses, modules and learning pathways for different employee groups and departments." },
  { icon: Users, title: "Trainee Enrolment & Tracking", desc: "Manage participant registration, attendance tracking, progress monitoring and completion records across all training activities." },
  { icon: ClipboardList, title: "Assessment & Evaluation", desc: "Design online assessments, quizzes and practical evaluations with automated scoring and performance analytics." },
  { icon: Award, title: "Certification Management", desc: "Issue digital certificates upon course completion, track certification expiry and manage renewal workflows automatically." },
  { icon: BarChart3, title: "Training Analytics & Reporting", desc: "Generate comprehensive reports on training effectiveness, completion rates, skill gaps and ROI for management review." },
  { icon: Monitor, title: "Instructor & Resource Management", desc: "Manage trainer profiles, assign instructors to courses, track training venues, equipment and material resources." },
];

const useCases = [
  "Corporate employee onboarding and skills development",
  "Government and public sector staff training programmes",
  "Healthcare professional continuing education",
  "NGO and development organisation capacity building",
  "Educational institution faculty development",
  "IT and technical certification training centres",
  "Compliance and regulatory training management",
  "Sales and customer service team training",
];

const implementation = [
  { step: "01", title: "Needs Assessment", desc: "We analyse your training requirements, existing processes and organisational structure to design the right configuration." },
  { step: "02", title: "System Setup", desc: "Platform is configured with your course catalogue, user roles, assessment templates and certification workflows." },
  { step: "03", title: "Content Migration", desc: "Existing training materials, course content and historical records are imported and organised within the system." },
  { step: "04", title: "Admin Training", desc: "Training administrators, instructors and HR staff receive hands-on training on system management and reporting." },
  { step: "05", title: "Learner Onboarding", desc: "Learner accounts are created, courses assigned and the system is launched with guided support from our team." },
  { step: "06", title: "Ongoing Support", desc: "Continuous technical support, system updates and performance optimisation throughout your subscription." },
];

export default function TrainingManagementPage() {
  return (
    <main id="main-content" role="main">
      <ServiceJsonLd href="/products-services/training-management-software" />

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden pt-32 pb-20"
        style={{ background: "linear-gradient(180deg, #071B2F 0%, #0B1F33 100%)" }}
        aria-label="Training Management Software hero"
      >
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(0,86,179,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,86,179,0.06) 1px, transparent 1px)", backgroundSize: "60px 60px" }} aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-white mb-5" style={{ fontFamily: "var(--font-heading)" }}>
                Training Management{" "}
                <span style={{ color: "#FFC400" }}>Software</span>
              </h1>
              <p className="text-base leading-relaxed mb-8" style={{ color: "rgba(234,244,255,0.78)", fontFamily: "var(--font-body)", maxWidth: "480px" }}>
                A comprehensive platform for planning, delivering and tracking training programmes across your organisation — from employee onboarding to professional certification management.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "#FFC400", color: "#071B2F", fontFamily: "var(--font-heading)", boxShadow: "0 4px 14px rgba(255,196,0,0.3)" }}>
                  Request a Demo <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:bg-white/10" style={{ color: "#ffffff", border: "2px solid rgba(255,255,255,0.3)", fontFamily: "var(--font-heading)" }}>
                  Get a Quote
                </Link>
              </div>
            </div>

            <ServiceImage
              alt="Training management dashboard showing course progress, certifications and learner analytics"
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
            <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>Manage Every Aspect of Your Training Operations</h2>
            <div className="h-[3px] rounded-full mb-5" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
            <p className="text-base text-gray-600 leading-relaxed mb-4" style={{ fontFamily: "var(--font-body)" }}>
              Logical Triangle Ltd&apos;s Training Management Software provides organisations with a structured, digital approach to managing their entire training lifecycle — from programme design and scheduling to learner tracking, assessment and certification.
            </p>
            <p className="text-base text-gray-600 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
              Whether you are running internal staff development programmes, professional certification courses or government-mandated compliance training, our platform gives administrators, trainers and learners the tools they need to succeed.
            </p>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-16" style={{ backgroundColor: "#F4F8FF" }} aria-label="Key features">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-3" style={{ fontFamily: "var(--font-heading)" }}>Everything You Need to Run Effective Training</h2>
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

      {/* ── USE CASES ── */}
      <section className="py-16 bg-white" aria-label="Use cases">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ServiceImage
              alt="Training programme delivery across corporate, government and NGO sectors"
              height="h-72"
            />

            <div>
              <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>Who Uses Our Training Platform</h2>
              <div className="h-[3px] rounded-full mb-5" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
              <p className="text-base text-gray-600 leading-relaxed mb-6" style={{ fontFamily: "var(--font-body)" }}>
                Our training management system is used across a wide range of sectors where structured learning and certification tracking are essential.
              </p>
              <div className="space-y-3">
                {useCases.map((uc) => (
                  <div key={uc} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-[#0056B3] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm text-gray-700" style={{ fontFamily: "var(--font-body)" }}>{uc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IMPLEMENTATION ── */}
      <section className="py-16" style={{ backgroundColor: "#F4F8FF" }} aria-label="Implementation approach">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-3" style={{ fontFamily: "var(--font-heading)" }}>From Setup to Go-Live in Weeks</h2>
            <div className="h-[3px] rounded-full" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {implementation.map(({ step, title, desc }) => (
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
                  { title: "Configurable to Your Needs", desc: "Every organisation trains differently. We configure the platform to match your course structure, roles and reporting requirements." },
                  { title: "Bangladesh & UK Support", desc: "Local implementation support from our Dhaka offices with international service standards from our London team." },
                  { title: "Affordable Licensing", desc: "Flexible pricing models for organisations of all sizes — from small NGOs to large corporate enterprises." },
                  { title: "Continuous Improvement", desc: "Regular platform updates, new features and dedicated support ensure your training system stays current and effective." },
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
              alt="Logical Triangle Ltd training platform support and client success team"
              height="h-72"
            />
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16" style={{ background: "linear-gradient(135deg, #0056B3 0%, #004494 100%)" }} aria-label="Get a quote">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Ready to Modernise Your Training Operations?
          </h2>
          <p className="text-base mb-8" style={{ color: "rgba(234,244,255,0.82)", fontFamily: "var(--font-body)" }}>
            Contact Logical Triangle Ltd for a free consultation and platform demonstration tailored to your training requirements.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "#FFC400", color: "#071B2F", fontFamily: "var(--font-heading)", boxShadow: "0 4px 18px rgba(255,196,0,0.35)" }}>
            Get a Quote <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}