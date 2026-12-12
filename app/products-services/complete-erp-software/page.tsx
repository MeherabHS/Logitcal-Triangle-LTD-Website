import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Database,
  Users,
  BarChart3,
  ShoppingCart,
  Factory,
  DollarSign,
} from "lucide-react";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/products-services/complete-erp-software" },
  title: "Complete ERP Software",
  description:
    "One ERP for HR and payroll, accounts, purchase, inventory, production and sales. Built in Dhaka and tested by IIT, University of Dhaka.",
};


function ServiceImage({
  src = "/assets/services/erp.jpg",
  alt,
  height = "h-64",
  priority = false,
}: {
  src?: string;
  alt: string;
  height?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative w-full ${height} rounded-xl overflow-hidden`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}

const modules = [
  { icon: Users, title: "HRM & Payroll", desc: "Employee records, attendance, leave management, payroll processing and salary disbursement with full audit trails." },
  { icon: DollarSign, title: "Financial Accounts", desc: "General ledger, accounts payable/receivable, bank reconciliation, financial reporting and tax management." },
  { icon: ShoppingCart, title: "Purchase & Inventory", desc: "Purchase orders, supplier management, goods receipt, stock tracking, warehouse management and reorder alerts." },
  { icon: BarChart3, title: "Commercial Management", desc: "Sales orders, customer management, pricing, discounts, export documentation and commercial reporting." },
  { icon: Factory, title: "Production Management", desc: "Bill of materials, production planning, work orders, quality control and manufacturing cost tracking." },
  { icon: Database, title: "Sales Management", desc: "Sales pipeline, invoicing, delivery management, customer accounts and revenue analytics." },
];

const challenges = [
  "Disconnected spreadsheets and siloed departmental data",
  "Manual payroll and HR processes prone to errors",
  "Lack of real-time inventory visibility across warehouses",
  "Difficulty generating consolidated financial reports",
  "No centralised production planning and tracking",
  "Compliance and audit trail gaps in financial operations",
];

const industries = [
  "Apparel & Garment Manufacturing",
  "Pharmaceutical Companies",
  "Healthcare Organisations",
  "Educational Institutions",
  "NGOs & Development Organisations",
  "Retail & Distribution Companies",
  "Construction & Real Estate",
  "Corporate Enterprises",
];

const implementation = [
  { step: "01", title: "Requirement Analysis", desc: "Our team conducts structured workshops to map your existing workflows, data structures and reporting needs." },
  { step: "02", title: "System Configuration", desc: "We configure the ERP modules to match your organisational structure, chart of accounts and operational processes." },
  { step: "03", title: "Data Migration", desc: "Existing data from legacy systems and spreadsheets is cleaned, validated and migrated into the new platform." },
  { step: "04", title: "User Training", desc: "Role-based training sessions are conducted for all user groups — from data entry staff to senior management." },
  { step: "05", title: "Go-Live & Support", desc: "Supervised go-live with dedicated support team on standby. Post-deployment monitoring and issue resolution." },
  { step: "06", title: "Ongoing Maintenance", desc: "Regular system updates, performance optimisation and long-term technical support partnership." },
];

export default function CompleteERPPage() {
  return (
    <main id="main-content" role="main">
      <ServiceJsonLd href="/products-services/complete-erp-software" />
      <section
        className="relative overflow-hidden pt-32 pb-20"
        style={{ background: "linear-gradient(180deg, #071B2F 0%, #0B1F33 100%)" }}
        aria-label="Complete ERP Software hero"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(0,86,179,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,86,179,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-white mb-5" style={{ fontFamily: "var(--font-heading)" }}>
                Complete ERP <span style={{ color: "#FFC400" }}>Software</span>
              </h1>
              <p className="text-base leading-relaxed mb-8" style={{ color: "rgba(234,244,255,0.78)", fontFamily: "var(--font-body)", maxWidth: "480px" }}>
                A fully integrated enterprise resource planning platform that unifies your HRM, finance, inventory, production and sales operations into one secure, scalable system — tested and deployed across Bangladesh and international markets.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "#FFC400", color: "#071B2F", fontFamily: "var(--font-heading)", boxShadow: "0 4px 14px rgba(255,196,0,0.3)" }}>
                  Request a Demo
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:bg-white/10" style={{ color: "#ffffff", border: "2px solid rgba(255,255,255,0.3)", fontFamily: "var(--font-heading)" }}>
                  Get a Quote
                </Link>
              </div>
            </div>

            <ServiceImage
              alt="ERP dashboard showing HRM, finance, inventory and production modules"
              height="h-72"
              priority
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white" aria-label="ERP overview">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              One Platform. Every Department.
            </h2>
            <div className="h-[3px] rounded-full mb-5" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
            <p className="text-base text-gray-600 leading-relaxed mb-4" style={{ fontFamily: "var(--font-body)" }}>
              Logical Triangle Ltd&apos;s Complete ERP Software is designed for production-oriented and service-sector organisations that need a reliable, integrated system to manage their people, finances, materials and operations. The platform has been tested by the Institute of Information Technology (IIT) at the University of Dhaka and is deployed across apparel, healthcare, education and enterprise clients.
            </p>
            <p className="text-base text-gray-600 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
              Unlike generic off-the-shelf ERP products, Logical Triangle Ltd&apos;s system is configured around your actual workflows, user roles and reporting requirements — ensuring practical adoption and measurable operational improvement from day one.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "#F4F8FF" }} aria-label="Business challenges">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                Challenges Organisations Face Without ERP
              </h2>
              <div className="h-[3px] rounded-full mb-5" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
              <p className="text-base text-gray-600 leading-relaxed mb-6" style={{ fontFamily: "var(--font-body)" }}>
                Growing organisations often struggle with fragmented systems, manual processes and data inconsistencies that slow down decision-making and increase operational risk.
              </p>
              <ul className="space-y-3">
                {challenges.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                    </div>
                    <span className="text-sm text-gray-700" style={{ fontFamily: "var(--font-body)" }}>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ServiceImage
              alt="Fragmented business operations without integrated ERP system"
              height="h-80"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white" aria-label="ERP modules">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              Integrated ERP Modules
            </h2>
            <div className="h-[3px] rounded-full mb-4" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
            <p className="text-gray-600" style={{ fontFamily: "var(--font-body)", maxWidth: "40rem" }}>
              Each module is designed to work independently or as part of the full integrated suite, giving your organisation flexibility in deployment.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map(({ icon: Icon, title, desc }) => (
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

      <section className="py-16" style={{ backgroundColor: "#F4F8FF" }} aria-label="Industries served">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                Industries We Serve
              </h2>
              <div className="h-[3px] rounded-full mb-5" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
              <p className="text-base text-gray-600 leading-relaxed mb-6" style={{ fontFamily: "var(--font-body)" }}>
                Our ERP platform is deployed across diverse sectors, each configured to match industry-specific workflows and compliance requirements.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {industries.map((ind) => (
                  <div key={ind} className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-[#0056B3] flex-shrink-0" aria-hidden="true" />
                    <span className="text-sm text-gray-700" style={{ fontFamily: "var(--font-body)" }}>{ind}</span>
                  </div>
                ))}
              </div>
            </div>

            <ServiceImage
              alt="ERP deployment across apparel, healthcare and education sectors"
              height="h-72"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white" aria-label="Implementation approach">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              Structured Deployment Process
            </h2>
            <div className="h-[3px] rounded-full" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {implementation.map(({ step, title, desc }) => (
              <div key={step} className="relative p-6 rounded-xl border border-[#D8E8FF] bg-white">
                <div className="text-4xl font-extrabold mb-3" style={{ color: "rgba(0,86,179,0.12)", fontFamily: "var(--font-heading)" }}>
                  {step}
                </div>
                <h3 className="text-base font-bold text-[#071B2F] mb-2" style={{ fontFamily: "var(--font-heading)" }}>{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: "linear-gradient(180deg, #071B2F 0%, #0B1F33 100%)" }} aria-label="Why choose Logical Triangle Ltd">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                Why Choose Logical Triangle Ltd
              </h2>
              <div className="space-y-4">
                {[
                  { title: "Tested & Verified", desc: "Our ERP system has been independently tested by the Institute of Information Technology (IIT), University of Dhaka." },
                  { title: "Bangladesh & UK Presence", desc: "With offices in Dhaka and London, we provide local implementation support with international service standards." },
                  { title: "Affordable & Scalable", desc: "Designed for organisations of all sizes — from SMEs to large enterprises — with pricing that fits your budget." },
                  { title: "Long-Term Support", desc: "We don't disappear after go-live. Our team provides continuous technical support and system maintenance." },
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
              alt="Logical Triangle Ltd ERP support team and client partnership"
              height="h-72"
            />
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: "linear-gradient(135deg, #0056B3 0%, #004494 100%)" }} aria-label="Get a quote">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Ready to Implement ERP in Your Organisation?
          </h2>
          <p className="text-base mb-8" style={{ color: "rgba(234,244,255,0.82)", fontFamily: "var(--font-body)" }}>
            Contact Logical Triangle Ltd for a free consultation and system demonstration tailored to your industry and operational requirements.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "#FFC400", color: "#071B2F", fontFamily: "var(--font-heading)", boxShadow: "0 4px 18px rgba(255,196,0,0.35)" }}>
            Get a Quote
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}