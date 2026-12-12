import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Search, TrendingUp, Globe, BarChart3, FileText, Link2 } from "lucide-react";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/products-services/search-engine-optimization" },
  title: "Search Engine Optimization",
  description:
    "Technical SEO, content optimisation and search visibility work from Logical Triangle, for organisations in Bangladesh and the UK.",
};


function ServiceImage({ alt, height = "h-64" }: { alt: string; height?: string }) {
  return (
    <div className={`relative w-full ${height} rounded-xl overflow-hidden`}>
      <Image
        src="/assets/services/seo.jpg"
        alt={alt}
        fill
        priority
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}

const features = [
  { icon: Search, title: "Technical SEO Audit", desc: "Comprehensive analysis of your website structure, page speed, crawlability, indexation and technical issues affecting search performance." },
  { icon: FileText, title: "On-Page Optimisation", desc: "Keyword research, meta tag optimisation, content structure, heading hierarchy and internal linking improvements." },
  { icon: Link2, title: "Link Building", desc: "Strategic acquisition of high-quality backlinks from relevant, authoritative websites to improve domain authority and rankings." },
  { icon: Globe, title: "Local SEO", desc: "Google Business Profile optimisation, local citations, geo-targeted content and local search ranking improvements for Bangladesh and UK markets." },
  { icon: TrendingUp, title: "Content Strategy", desc: "SEO-driven content planning, blog strategy, keyword mapping and content creation to attract and retain organic search traffic." },
  { icon: BarChart3, title: "Analytics & Reporting", desc: "Monthly performance reports covering keyword rankings, organic traffic, conversion metrics and actionable recommendations." },
];

const deliverables = [
  "Full technical SEO audit report",
  "Keyword research and opportunity analysis",
  "On-page optimisation for target pages",
  "Meta titles and descriptions for all key pages",
  "XML sitemap and robots.txt review",
  "Page speed and Core Web Vitals improvements",
  "Monthly ranking and traffic reports",
  "Competitor analysis and gap identification",
];

const industries = [
  "IT companies and software businesses",
  "Healthcare providers and clinics",
  "Educational institutions",
  "E-commerce and retail businesses",
  "NGOs and development organisations",
  "Corporate service providers",
  "Government and public sector websites",
  "Startups and growing SMEs",
];

const process = [
  { step: "01", title: "Website Audit", desc: "We conduct a full technical and content audit to identify all SEO issues and opportunities on your current website." },
  { step: "02", title: "Keyword Research", desc: "Target keywords are identified based on search volume, competition and relevance to your business objectives." },
  { step: "03", title: "Strategy Development", desc: "A prioritised SEO roadmap is created covering technical fixes, on-page optimisation and content opportunities." },
  { step: "04", title: "Implementation", desc: "Technical fixes, on-page changes and content improvements are implemented on your website." },
  { step: "05", title: "Link Building", desc: "Outreach campaigns and content-based link acquisition to build domain authority over time." },
  { step: "06", title: "Monitor & Report", desc: "Monthly performance tracking, ranking reports and strategy adjustments based on data and algorithm changes." },
];

export default function SearchEngineOptimizationPage() {
  return (
    <main id="main-content" role="main">
      <ServiceJsonLd href="/products-services/search-engine-optimization" />
      <section
        className="relative overflow-hidden pt-32 pb-20"
        style={{ background: "linear-gradient(180deg, #071B2F 0%, #0B1F33 100%)" }}
        aria-label="Search Engine Optimization hero"
      >
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(0,86,179,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,86,179,0.06) 1px, transparent 1px)", backgroundSize: "60px 60px" }} aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-white mb-5" style={{ fontFamily: "var(--font-heading)" }}>
                Search Engine{" "}
                <span style={{ color: "#FFC400" }}>Optimization</span>
              </h1>
              <p className="text-base leading-relaxed mb-8" style={{ color: "rgba(234,244,255,0.78)", fontFamily: "var(--font-body)", maxWidth: "480px" }}>
                Professional SEO services that improve your search rankings, drive qualified organic traffic and grow your digital presence — with transparent reporting and measurable results for businesses in Bangladesh, the UK and international markets.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "#FFC400", color: "#071B2F", fontFamily: "var(--font-heading)", boxShadow: "0 4px 14px rgba(255,196,0,0.3)" }}>
                  Get SEO Audit <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:bg-white/10" style={{ color: "#ffffff", border: "2px solid rgba(255,255,255,0.3)", fontFamily: "var(--font-heading)" }}>
                  Get a Quote
                </Link>
              </div>
            </div>

            <ServiceImage
              alt="SEO analytics dashboard showing keyword rankings, organic traffic growth and search performance"
              height="h-72"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white" aria-label="Overview">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>Be Found by the Right Audience</h2>
            <div className="h-[3px] rounded-full mb-5" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
            <p className="text-base text-gray-600 leading-relaxed mb-4" style={{ fontFamily: "var(--font-body)" }}>
              Logical Triangle Ltd&apos;s SEO service helps organisations improve their visibility on Google and other search engines through a structured, data-driven approach. We combine technical expertise, content strategy and link building to deliver sustainable organic growth.
            </p>
            <p className="text-base text-gray-600 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
              Unlike short-term tactics, our SEO work focuses on building long-term search authority — ensuring your website continues to attract qualified visitors and generate leads month after month.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "#F4F8FF" }} aria-label="SEO services">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-3" style={{ fontFamily: "var(--font-heading)" }}>Comprehensive SEO Services</h2>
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

      <section className="py-16 bg-white" aria-label="Deliverables and industries">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>SEO Deliverables</h2>
              <div className="h-[3px] rounded-full mb-5" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
              <div className="space-y-3">
                {deliverables.map((d) => (
                  <div key={d} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-[#0056B3] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm text-gray-700" style={{ fontFamily: "var(--font-body)" }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>Who We Work With</h2>
              <div className="h-[3px] rounded-full mb-5" style={{ background: "linear-gradient(90deg, #0056B3, #FFC400)", maxWidth: "160px" }} aria-hidden="true" />
              <div className="space-y-3">
                {industries.map((ind) => (
                  <div key={ind} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-[#0056B3] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm text-gray-700" style={{ fontFamily: "var(--font-body)" }}>{ind}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "#F4F8FF" }} aria-label="SEO process">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-3" style={{ fontFamily: "var(--font-heading)" }}>Structured SEO Process</h2>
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

      <section className="py-16" style={{ background: "linear-gradient(135deg, #0056B3 0%, #004494 100%)" }} aria-label="Get a quote">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Ready to Improve Your Search Rankings?
          </h2>
          <p className="text-base mb-8" style={{ color: "rgba(234,244,255,0.82)", fontFamily: "var(--font-body)" }}>
            Get a free SEO audit and consultation from Logical Triangle Ltd. We will identify your biggest opportunities and propose a clear action plan.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5" style={{ backgroundColor: "#FFC400", color: "#071B2F", fontFamily: "var(--font-heading)", boxShadow: "0 4px 18px rgba(255,196,0,0.35)" }}>
            Get a Free Audit <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}