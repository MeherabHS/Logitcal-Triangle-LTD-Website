import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import PageHero from "@/components/page/PageHero";
import SectionHead from "@/components/page/SectionHead";
import Cta from "@/components/home/Cta";
import { getActiveClients, getClientsBySector, type Client } from "@/lib/site-data";

export const metadata: Metadata = {
  alternates: { canonical: "/portfolio-clients" },
  title: "Portfolio & Clients",
  description:
    "Clients of Logical Triangle Ltd include ICT Division, LGED, DGHS, Save the Children, USAID, IFAD, Monash University and MetLife.",
};

// Same grouping as the homepage
const groups: { title: string; line: string; sectors: Client["sector"][] }[] = [
  { title: "Government", line: "Ministries, departments and public agencies", sectors: ["Government"] },
  { title: "Health", line: "Health services, hospitals and family planning", sectors: ["Healthcare"] },
  { title: "Development", line: "NGOs and international donors", sectors: ["NGO"] },
  { title: "Education", line: "Universities in Bangladesh and abroad", sectors: ["Education"] },
  { title: "Business", line: "Manufacturers, insurers and service firms", sectors: ["Corporate", "Finance", "Technology", "Apparel"] },
];

const expertise = [
  { title: "Apparel and textile", text: "Production management, inventory, export documents and HR systems for garment makers and textile exporters." },
  { title: "Healthcare", text: "Hospital information systems, pharmacy and lab software, and telemedicine." },
  { title: "Education", text: "Learning management, student information and online examination systems." },
  { title: "Government", text: "Digital governance, workflow automation and public service delivery platforms." },
  { title: "NGO and development", text: "Beneficiary management, donor reporting and programme monitoring." },
  { title: "Corporate", text: "ERP, finance, HR and operations systems for private companies." },
];

export default function PortfolioClientsPage() {
  const all = getActiveClients();
  const grouped = groups.map((g) => ({ ...g, clients: g.sectors.flatMap((s) => getClientsBySector(s)) }));

  return (
    <main id="main-content">
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Clients" }]}
        eyebrow="Clients"
        title="Who we have worked with."
        lead="Government institutions, health organisations, NGOs, universities and companies in Bangladesh and abroad."
        actions={
          <Link href="/contact" className="btn btn-yellow">
            Start a project <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        }
        image="/photos/dhaka-hatirjheel.jpg"
        imageAlt="Hatirjheel lake and the Dhaka skyline in the evening haze"
        caption="Hatirjheel, Dhaka"
      />

      {/* Counts straight from the client list */}
      <section aria-label="Clients by sector" className="border-b border-line">
        <dl className="wrap grid grid-cols-3 lg:grid-cols-6">
          {[{ title: "Clients", n: all.length }, ...grouped.map((g) => ({ title: g.title, n: g.clients.length }))].map((f, i) => (
            <div
              key={f.title}
              className={`reveal py-6 sm:py-8 ${i % 3 ? "pl-4 sm:pl-6" : ""} ${i > 2 ? "border-t border-line lg:border-t-0" : ""} lg:px-6 lg:first:pl-0 ${i ? "lg:border-l lg:border-line" : ""}`}
            >
              <dt className="text-sm text-ink-2">{f.title}</dt>
              <dd className="order-first font-[family-name:var(--font-heading)] text-[clamp(32px,4vw,48px)] font-semibold leading-none tracking-tight text-blue">
                {f.n}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Logos by sector */}
      <section aria-labelledby="clients-title" className="py-16 sm:py-20">
        <div className="wrap">
          <SectionHead
            id="clients-title"
            eyebrow="Our clients"
            title="Organisations that run on our software."
            lead="A selection of the institutions and companies we have built and supported systems for."
          />
          <div className="mt-12 space-y-12">
            {grouped.map((g) => (
              <div key={g.title} className="reveal grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div className="lg:pt-4">
                  <h3 className="text-xl">{g.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-2">{g.line}</p>
                </div>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                  {g.clients.map((c) => (
                    <li
                      key={c.id}
                      className="group flex flex-col items-center justify-between gap-4 rounded-[10px] border border-line bg-white p-5 text-center transition hover:-translate-y-0.5 hover:border-blue/30 hover:shadow-[0_16px_40px_-24px_rgba(11,26,43,0.35)]"
                    >
                      <span className="flex h-16 w-full items-center justify-center">
                        {c.logo ? (
                          <Image src={c.logo} alt="" width={160} height={64} className="max-h-16 w-auto object-contain" />
                        ) : (
                          <span className="grid h-12 w-12 place-items-center rounded-md bg-blue text-sm font-semibold text-white">
                            {c.fallback}
                          </span>
                        )}
                      </span>
                      <span className="text-sm font-medium leading-snug">{c.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sector expertise */}
      <section aria-labelledby="expertise-title" className="border-t border-line bg-paper py-16 sm:py-20">
        <div className="wrap">
          <SectionHead
            id="expertise-title"
            eyebrow="Sector expertise"
            title="What we build for each sector."
            lead="Systems shaped around each industry's workflows, rules and scale."
          />
          <ol className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line lg:grid-cols-3">
            {expertise.map((e, i) => (
              <li key={e.title} className="reveal bg-white p-4 transition-colors hover:bg-paper sm:p-6 lg:p-8">
                <span className="font-[family-name:var(--font-heading)] text-sm font-medium text-blue">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg sm:text-xl">{e.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-2 sm:text-[15px]">{e.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Cta
        title="Want to join them?"
        text="Tell us about your organisation and what you need. Our team in Dhaka will get back to you."
        button="Start a project"
      />
    </main>
  );
}
