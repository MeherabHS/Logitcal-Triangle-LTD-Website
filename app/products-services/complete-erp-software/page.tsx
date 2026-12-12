import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import PageHero from "@/components/page/PageHero";
import SectionHead from "@/components/page/SectionHead";
import Cta from "@/components/home/Cta";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/products-services/complete-erp-software" },
  title: "Complete ERP Software",
  description:
    "One ERP for HR and payroll, accounts, purchase, inventory, production and sales. Built in Dhaka and tested by IIT, University of Dhaka.",
};

// The same seven modules the homepage lists
const modules = [
  { title: "HR & payroll", text: "Employee records, attendance, leave, payroll processing and salary disbursement, with full audit trails." },
  { title: "Financial accounts", text: "General ledger, payables and receivables, bank reconciliation, financial reports and tax." },
  { title: "Purchase", text: "Purchase orders, supplier records and goods received." },
  { title: "Inventory", text: "Stock levels across warehouses, transfers and reorder alerts, so nothing runs out unnoticed." },
  { title: "Commercial", text: "Customer records, pricing and discounts, export documents and commercial reports." },
  { title: "Production", text: "Bills of materials, production plans, work orders, quality checks and manufacturing costs." },
  { title: "Sales", text: "Sales pipeline, invoices, deliveries, customer accounts and revenue reports." },
];

const problems = [
  "Each department keeps its own spreadsheets, and the numbers never quite agree",
  "Payroll and HR are done by hand, and mistakes cost time every month",
  "Nobody can see stock levels across warehouses without phoning around",
  "Month-end reports take days of copying figures between files",
  "Production is planned on whiteboards and tracked from memory",
  "Auditors ask for a trail the current system can't show",
];

const industries = [
  "Apparel and garment manufacturing",
  "Pharmaceutical companies",
  "Healthcare organisations",
  "Educational institutions",
  "NGOs and development organisations",
  "Retail and distribution",
  "Construction and real estate",
  "Corporate head offices",
];

const steps = [
  { title: "Requirements", text: "Workshops with your team to map current workflows, data and the reports you need." },
  { title: "Configuration", text: "We set the modules up around your structure, chart of accounts and processes." },
  { title: "Data migration", text: "Data from old systems and spreadsheets is cleaned, checked and moved across." },
  { title: "Training", text: "Role-based sessions for every group of users, from data entry staff to senior management." },
  { title: "Go-live", text: "A supervised launch with our support team on standby, then close monitoring." },
  { title: "Support", text: "Updates, performance tuning and long-term technical support." },
];

const reasons = [
  { title: "Independently tested", text: "Verified by the Institute of Information Technology, University of Dhaka." },
  { title: "Configured, not off-the-shelf", text: "Set up around your real workflows, roles and reports, so it is used from day one." },
  { title: "Any size", text: "Run one module or the full suite, for small firms and large enterprises alike." },
  { title: "Support after go-live", text: "Our team in Dhaka stays on for technical support and maintenance." },
];

export default function CompleteERPPage() {
  return (
    <main id="main-content">
      <ServiceJsonLd href="/products-services/complete-erp-software" />

      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Products & services", href: "/#services" },
          { label: "Complete ERP Software" },
        ]}
        eyebrow="Our main product"
        title="One ERP for the whole office."
        lead="Payroll, accounts, purchasing, stock, production and sales in one system, so a figure entered once shows up everywhere it is needed."
        actions={
          <>
            <Link href="/contact" className="btn btn-yellow">
              Request a demo <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Get a quote
            </Link>
          </>
        }
        note="Tested and verified by the Institute of Information Technology, University of Dhaka."
        image="/photos/front-desk.jpg"
        imageAlt="A front-desk officer working at a computer while a visitor waits"
      />

      {/* Overview */}
      <section aria-labelledby="overview-title" className="py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <SectionHead id="overview-title" eyebrow="Overview" title="One platform, every department." />
          <div className="reveal space-y-5 text-lg leading-relaxed text-ink-2 lg:pt-12">
            <p>
              Our ERP is built for production and service organisations that need one reliable system for their
              people, money, materials and operations. It runs in apparel, healthcare, education and enterprise
              clients, and was tested by the Institute of Information Technology at the University of Dhaka.
            </p>
            <p>
              Unlike off-the-shelf ERP products, we configure it around your actual workflows, user roles and
              reports, so staff use it in practice and the improvement is measurable from day one.
            </p>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section aria-labelledby="modules-title" className="bg-paper py-16 sm:py-20">
        <div className="wrap">
          <SectionHead
            id="modules-title"
            eyebrow="Modules"
            title="Seven modules, one system."
            lead="Each module works on its own or as part of the full integrated suite, so you can start where it matters most."
          />
          <ol className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line lg:grid-cols-4">
            {modules.map((m, i) => (
              <li key={m.title} className="reveal bg-white p-4 transition-colors hover:bg-paper sm:p-6">
                <span className="font-[family-name:var(--font-heading)] text-sm font-medium text-blue">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg sm:text-xl">{m.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-2 sm:text-[15px]">{m.text}</p>
              </li>
            ))}
            <li className="reveal flex flex-col justify-between bg-blue p-4 text-white sm:p-6">
              <span className="font-[family-name:var(--font-heading)] text-xl font-semibold leading-snug">
                All in one system
              </span>
              <span className="mt-6 text-[15px] leading-relaxed text-white/85">
                One secure, scalable system for your people, money, materials and operations.
              </span>
            </li>
          </ol>
        </div>
      </section>

      {/* Problems it solves */}
      <section aria-labelledby="problems-title" className="py-16 sm:py-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="zoom reveal relative aspect-[4/3] overflow-hidden rounded-[10px]">
            <Image
              src="/photos/developer-desk.jpg"
              alt="A man working at a laptop with his phone on a stand beside it"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHead id="problems-title" eyebrow="Sound familiar?" title="What an ERP fixes." />
            <ul className="reveal mt-8 space-y-4">
              {problems.map((p) => (
                <li key={p} className="flex gap-4 border-b border-line pb-4 last:border-b-0 last:pb-0">
                  <span className="diamond mt-2" aria-hidden />
                  <span className="text-lg leading-snug">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How we roll it out */}
      <section aria-labelledby="steps-title" className="border-t border-line bg-paper py-16 sm:py-20">
        <div className="wrap">
          <SectionHead
            id="steps-title"
            eyebrow="How we roll it out"
            title="From first workshop to long-term support."
          />
          <ol className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-6 lg:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="reveal relative">
                {/* the line that joins the steps on wide screens */}
                {i < steps.length - 1 && (
                  <span aria-hidden className="absolute left-12 right-[-24px] top-6 hidden h-px bg-line lg:block" />
                )}
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-blue font-[family-name:var(--font-heading)] text-lg font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Industries and reasons */}
      <section aria-labelledby="fit-title" className="py-16 sm:py-20">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead
              id="fit-title"
              eyebrow="Who it is for"
              title="Configured for your sector."
              lead="The same core, set up for the workflows and rules of each industry."
            />
            <ul className="reveal mt-8 flex flex-wrap gap-2">
              {industries.map((ind) => (
                <li key={ind} className="rounded-md border border-line bg-paper px-4 py-2 text-[15px]">
                  {ind}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal grid grid-cols-2 content-start gap-px overflow-hidden rounded-[10px] border border-line bg-line">
            {reasons.map((r) => (
              <div key={r.title} className="bg-white p-4 sm:p-6">
                <span className="diamond" aria-hidden />
                <h3 className="mt-4 text-base sm:text-lg">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2 sm:text-[15px]">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta
        title="Want to see it running?"
        text="Book a free consultation and a demonstration set up for your industry and the way your office works."
        button="Request a demo"
      />
    </main>
  );
}
