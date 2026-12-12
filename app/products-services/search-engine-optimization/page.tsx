import type { Metadata } from "next";

import ServiceTemplate, { type ServiceContent } from "@/components/page/ServiceTemplate";

export const metadata: Metadata = {
  alternates: { canonical: "/products-services/search-engine-optimization" },
  title: "Search Engine Optimization",
  description:
    "Technical SEO, content optimisation and search visibility work from Logical Triangle, for organisations in Bangladesh and the UK.",
};

const content: ServiceContent = {
  href: "/products-services/search-engine-optimization",
  hero: {
    eyebrow: "Search engine optimisation",
    title: "Be found by the people searching for you.",
    lead: "Technical SEO, on-page work, content and links that lift your rankings and bring in qualified visitors, with clear monthly reports.",
    primary: "Get a free audit",
    image: "/photos/analytics-laptop.jpg",
    imageAlt: "A laptop on a sofa showing an analytics dashboard",
  },
  overview: {
    title: "Search visibility that lasts.",
    paragraphs: [
      "Our SEO service helps organisations become more visible on Google and other search engines through a structured, data-driven approach that combines technical work, content and link building.",
      "Instead of short-term tricks, we build long-term search authority, so your site keeps attracting qualified visitors and enquiries month after month.",
    ],
  },
  features: {
    eyebrow: "Services",
    title: "Six parts of our SEO work.",
    items: [
      { title: "Technical audit", text: "Site structure, speed, crawling, indexing and the technical issues holding rankings back." },
      { title: "On-page", text: "Keyword research, titles and descriptions, content structure, headings and internal links." },
      { title: "Link building", text: "Earning quality links from relevant, respected websites to build your authority." },
      { title: "Local SEO", text: "Google Business Profile, local citations and local content for Bangladesh and the UK." },
      { title: "Content strategy", text: "Content plans, keyword mapping and writing that attract and keep search traffic." },
      { title: "Reporting", text: "Monthly reports on rankings, traffic and conversions, with clear next steps." },
    ],
  },
  extra: {
    eyebrow: "Deliverables",
    title: "What you get.",
    lead: "Concrete outputs, so you can see the work being done.",
    list: [
      "Full technical SEO audit report",
      "Keyword research and opportunity analysis",
      "On-page optimisation of target pages",
      "Titles and descriptions for all key pages",
      "XML sitemap and robots.txt review",
      "Page speed and Core Web Vitals fixes",
      "Monthly ranking and traffic reports",
      "Competitor and gap analysis",
    ],
  },
  audience: {
    title: "Who we work with.",
    items: [
      "IT and software companies",
      "Healthcare providers and clinics",
      "Educational institutions",
      "E-commerce and retail",
      "NGOs and development organisations",
      "Corporate service providers",
      "Government and public sector sites",
      "Startups and growing businesses",
    ],
    image: "/photos/developer-desk.jpg",
    imageAlt: "A man working at a laptop with his phone on a stand beside it",
  },
  steps: {
    title: "A structured SEO process.",
    items: [
      { title: "Audit", text: "A full technical and content audit to find every issue and opportunity." },
      { title: "Keywords", text: "Target keywords chosen by search volume, competition and relevance to you." },
      { title: "Strategy", text: "A prioritised roadmap of technical fixes, on-page work and content." },
      { title: "Implementation", text: "The fixes, page changes and content improvements, made on your site." },
      { title: "Link building", text: "Outreach and content that earn links and build authority over time." },
      { title: "Monitor and report", text: "Monthly tracking and reports, with the plan adjusted to the data." },
    ],
  },
  cta: {
    title: "Want to rank higher?",
    text: "Get a free SEO audit and consultation. We will show you your biggest opportunities and propose a clear plan.",
    button: "Get a free audit",
  },
};

export default function SeoPage() {
  return <ServiceTemplate c={content} />;
}
