import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Monitor, Users, Award, BookOpen, Cpu, BarChart3 } from "lucide-react";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/products-services/it-based-training" },
  title: "IT Based Training",
  description:
    "Practical IT training from Logical Triangle: ERP and software user training, digital skills and IT fundamentals for teams and institutions.",
};


function ServiceImage({ alt, height = "h-64", priority = false }: { alt: string; height?: string; priority?: boolean }) {
  return (
    <div className={`relative w-full ${height} rounded-xl overflow-hidden`}>
      <Image
        src="/assets/services/it-training.jpg"
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}

const programmes = [
  { icon: Monitor, title: "Software Application Training", desc: "Hands-on training on ERP systems, office productivity tools, accounting software and business applications used in your organisation." },
  { icon: Cpu, title: "IT Fundamentals & Digital Skills", desc: "Foundation-level IT training covering computer operations, internet usage, digital communication and basic software skills." },
  { icon: BookOpen, title: "System User Training", desc: "Role-specific training for staff using Logical Triangle Ltd systems — ERP, LMS, training management and custom software platforms." },
  { icon: Users, title: "Corporate IT Workshops", desc: "Customised IT workshops for corporate teams covering specific tools, workflows and digital transformation topics." },
  { icon: Award, title: "Certification Preparation", desc: "Structured preparation programmes for professional IT certifications relevant to your team's roles and career development." },
  { icon: BarChart3, title: "Digital Literacy Programmes", desc: "Broad digital literacy training for organisations undergoing digital transformation or onboarding non-technical staff." },
];

const audiences = [
  "Corporate employees and management teams",
  "Government and public sector staff",
  "NGO and development organisation teams",
  "Healthcare professionals using digital systems",
  "Educational institution faculty and administrators",
  "New graduates entering the IT workforce",
  "Small business owners and entrepreneurs",
  "System users of Logical Triangle Ltd platforms",
];

const trainingFormats = [
  { title: "Classroom Training", desc: "Instructor-led sessions at our Dhaka training facilities or at your organisation's premises." },
  { title: "Online Training", desc: "Live virtual sessions and self-paced online modules accessible from anywhere." },
  { title: "Blended Learning", desc: "Combination of classroom instruction, online content and practical assignments." },
  { title: "On-Site Training", desc: "Training delivered at your workplace, tailored to your specific systems and workflows." },
];

const process = [
  { step: "01", title: "Training Needs Analysis", desc: "We assess your team's current skill levels, identify gaps and define the training objectives." },
  { step: "02", title: "Programme Design", desc: "A customised training curriculum is developed with appropriate content, exercises and assessments." },
  { step: "03", title: "Material Preparation", desc: "Training materials, guides, exercises and reference documents are prepared for participants." },
  { step: "04", title: "Training Delivery", desc: "Sessions are delivered by experienced IT trainers in your preferred format — classroom, online or on-site." },
  { step: "05", title: "Assessment", desc: "Participant knowledge is assessed through practical exercises, quizzes or skills demonstrations." },
  { step: "06", title: "Certification & Follow-Up", desc: "Certificates of completion are issued and follow-up support is provided to reinforce learning." },
];

export default function ITBasedTrainingPage() {
  return (
    <main id="main-content" role="main">
      <ServiceJsonLd href="/products-services/it-based-training" />
      <section
        className="relative overflow-hidden pt-32 pb-20"
        style={{ background: "linear-gradient(180deg, #071B2F 0%, #0B1F33 100%)" }}
        aria-label="IT Based Training hero"
      >
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(0,86,179,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,86,179,0.06) 1px, transparent 1px)", backgroundSize: "60px 60px" }} aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-white mb-5" style={{ fontFamily: "var(--font-heading)" }}>
                IT Based{" "}
                <span style={{ color: "#FFC400" }}>Training</span>
              </h1>
              <p className="text-base leading-relaxed mb-8" style={{ color: "rgba(234,244,255,0.78)", fontFamily: "var(--font-body)", maxWidth: "480px" }}>
                Professional IT training programmes for individuals, corporate teams and institutions — practical, structured and delivered by experienced trainers to build real digital skills and system competency.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "#FFC400", color: "#071B2F", fontFamily: "var(--font-heading)", boxShadow: "0 4px 14px rgba(255,196,0,0.3)" }}>
                  Enquire About Training <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:bg-white/10" style={{ color: "#ffffff", border: "2px solid rgba(255,255,255,0.3)", fontFamily: "var(--font-heading)" }}>
                  Get a Quote
                </Link>
              </div>
            </div>

            <ServiceImage
              alt="IT training classroom with participants learning software systems and digital skills"
              height="h-72"
              priority
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white" aria-label="Overview">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>Building Digital Capability Across Your Organisation</h2>
            <div className="h-[3px] rounded-full mb-5" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
            <p className="text-base text-gray-600 leading-relaxed mb-4" style={{ fontFamily: "var(--font-body)" }}>
              Logical Triangle Ltd&apos;s IT Based Training service helps organisations build the digital skills their teams need to work effectively with technology. From basic computer literacy to advanced system training, our programmes are practical, structured and tailored to your specific context.
            </p>
            <p className="text-base text-gray-600 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
              We work with corporate clients, government institutions, NGOs and educational organisations to design and deliver training that produces measurable improvements in staff capability and system adoption.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "#F4F8FF" }} aria-label="Training programmes">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-3" style={{ fontFamily: "var(--font-heading)" }}>What We Train</h2>
            <div className="h-[3px] rounded-full" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programmes.map(({ icon: Icon, title, desc }) => (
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

      <section className="py-16 bg-white" aria-label="Training formats and audiences">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>Flexible Delivery Options</h2>
              <div className="h-[3px] rounded-full mb-6" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
              <div className="space-y-4">
                {trainingFormats.map(({ title, desc }) => (
                  <div key={title} className="p-4 rounded-xl border border-[#D8E8FF] bg-[#F8FAFF]">
                    <h3 className="text-sm font-bold text-[#071B2F] mb-1" style={{ fontFamily: "var(--font-heading)" }}>{title}</h3>
                    <p className="text-sm text-gray-600" style={{ fontFamily: "var(--font-body)" }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>Our Training Audiences</h2>
              <div className="h-[3px] rounded-full mb-6" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
              <div className="space-y-3">
                {audiences.map((a) => (
                  <div key={a} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-[#0056B3] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm text-gray-700" style={{ fontFamily: "var(--font-body)" }}>{a}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "#F4F8FF" }} aria-label="Training process">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-3" style={{ fontFamily: "var(--font-heading)" }}>How We Deliver Training</h2>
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

      <section className="py-16" style={{ background: "linear-gradient(180deg, #071B2F 0%, #0B1F33 100%)" }} aria-label="Why Logical Triangle Ltd">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6" style={{ fontFamily: "var(--font-heading)" }}>Why Choose Logical Triangle Ltd</h2>
              <div className="space-y-4">
                {[
                  { title: "System-Specific Expertise", desc: "Our trainers have direct knowledge of the systems we build — ensuring training is accurate, practical and relevant." },
                  { title: "Customised to Your Context", desc: "Training content is adapted to your organisation's workflows, terminology and user roles." },
                  { title: "Dhaka-Based Delivery", desc: "Training is delivered from our Dhaka offices or at your premises, with online options available for remote teams." },
                  { title: "Certification Included", desc: "Participants receive certificates of completion that can be used for professional development records." },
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
              alt="IT trainer delivering hands-on software training to corporate participants"
              height="h-72"
            />
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: "linear-gradient(135deg, #0056B3 0%, #004494 100%)" }} aria-label="Get a quote">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Ready to Upskill Your Team?
          </h2>
          <p className="text-base mb-8" style={{ color: "rgba(234,244,255,0.82)", fontFamily: "var(--font-body)" }}>
            Contact Logical Triangle Ltd to discuss your training requirements and we will design a programme that fits your organisation.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "#FFC400", color: "#071B2F", fontFamily: "var(--font-heading)", boxShadow: "0 4px 18px rgba(255,196,0,0.35)" }}>
            Get a Quote <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}