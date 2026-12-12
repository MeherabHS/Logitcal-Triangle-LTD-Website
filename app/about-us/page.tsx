import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import PageHero from "@/components/page/PageHero";
import SectionHead from "@/components/page/SectionHead";
import Offices from "@/components/home/Offices";
import Cta from "@/components/home/Cta";
import { getActiveClients, getActiveServices } from "@/lib/site-data";
import { brand, offices } from "@/lib/site-data/brand";

export const metadata: Metadata = {
  alternates: { canonical: "/about-us" },
  title: "About Us",
  description:
    "Logical Triangle Ltd builds ERP, training and mobile software in Dhaka, with a London office for UK clients. A BASIS member, working since 2013.",
};

const principles = [
  {
    title: "Built around your workflow",
    text: "We build systems around how your office already works, so they are practical, affordable and easy for your staff to use.",
  },
  {
    title: "Security from the start",
    text: "Security, reliability and quality checks are part of the first design, not a patch added before launch.",
  },
  {
    title: "Tested by someone else",
    text: "Our ERP was independently tested and verified by the Institute of Information Technology at the University of Dhaka.",
  },
  {
    title: "Partners, not vendors",
    text: "We work as a long-term technology partner, not a one-off vendor, and measure our success by our clients' success.",
  },
  {
    title: "Support after launch",
    text: "Technical support, maintenance and regular contact after deployment come as standard, not as an upsell.",
  },
  {
    title: "Dhaka and London, one standard",
    text: "Our team in Dhaka builds and supports the software; our London office works with clients and partners in the UK.",
  },
];

const quality = [
  "BASIS member organisation",
  "ERP tested by IIT, University of Dhaka",
  "Structured testing and user acceptance on every project",
  "Post-deployment support as standard",
  "Long-term client relationships",
];

export default function AboutUsPage() {
  const clients = getActiveClients();
  const services = getActiveServices();
  const facts = [
    { value: String(brand.foundedYear), label: "Founded in Dhaka" },
    { value: String(offices.length), label: "Offices: Dhaka and London" },
    { value: String(services.length), label: "Products and services" },
    { value: String(clients.length), label: "Clients named on this site" },
  ];

  return (
    <main id="main-content">
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
        eyebrow="About us"
        title={`A software company from Dhaka, since ${brand.foundedYear}.`}
        lead="Logical Triangle builds ERP, training-management and mobile software for government offices, NGOs and companies in Bangladesh and the UK."
        actions={
          <>
            <Link href="/contact" className="btn btn-yellow">
              Get in touch <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/portfolio-clients" className="btn btn-ghost">
              See our clients
            </Link>
          </>
        }
        image="/photos/dhaka-skyline.jpg"
        imageAlt="The Dhaka skyline, with the metro rail line running between the buildings"
        caption="Dhaka"
      />

      {/* Facts: only numbers that can be checked */}
      <section aria-label="Logical Triangle in numbers" className="border-b border-line">
        <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={`reveal py-8 sm:py-10 ${i % 2 ? "pl-6 sm:pl-8" : "pr-6"} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} lg:px-8 lg:first:pl-0 ${i ? "lg:border-l lg:border-line" : ""}`}
            >
              <dt className="text-sm text-ink-2">{f.label}</dt>
              <dd className="order-first font-[family-name:var(--font-heading)] text-[clamp(36px,4.4vw,56px)] font-semibold leading-none tracking-tight text-blue">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Story */}
      <section aria-labelledby="story-title" className="py-16 sm:py-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[6fr_5fr] lg:gap-20">
          <div>
            <SectionHead id="story-title" eyebrow="Who we are" title="Software that offices use every day, for years." />
            <div className="reveal mt-6 space-y-5 text-lg leading-relaxed text-ink-2">
              <p>
                Logical Triangle is an IT company with offices in Dhaka and London. Since {brand.foundedYear} we have
                built and supported software for government institutions, corporate clients and international
                organisations.
              </p>
              <p>
                Our team pairs technical skill with knowledge of the sectors we work in, so the systems we build fit
                how an office really runs, not only how it looks on paper.
              </p>
              <p>
                We are a member of BASIS, the Bangladesh Association of Software and Information Services, and our ERP
                has been independently tested and verified by the Institute of Information Technology at the
                University of Dhaka.
              </p>
            </div>
            <ul className="reveal mt-8 grid gap-x-8 border-t border-line pt-6 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={s.href} className="group flex items-center justify-between gap-3 py-2 font-medium">
                    <span className="link">{s.title}</span>
                    <ArrowUpRight className="h-4 w-4 flex-none text-ink-2 transition group-hover:text-blue" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="zoom reveal relative aspect-[4/5] overflow-hidden rounded-[10px] lg:aspect-[4/5]">
            <Image
              src="/photos/developer-portrait.jpg"
              alt="A developer at his laptop in a bright office with yellow walls"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Vision and mission */}
      <section aria-label="Vision and mission" className="bg-paper py-16 sm:py-20">
        <div className="wrap grid gap-12 md:grid-cols-2 md:gap-16">
          {[
            {
              label: "Our vision",
              text: "To be the technology partner organisations in Bangladesh and the UK trust most, with practical, affordable software that makes a real difference to how they work.",
            },
            {
              label: "Our mission",
              text: "To design and deliver secure, easy-to-use software that helps organisations work faster, cut paperwork and reach their goals.",
            },
          ].map((v) => (
            <figure key={v.label} className="reveal border-l-2 border-yellow pl-6 sm:pl-8">
              <figcaption className="eyebrow text-blue">{v.label}</figcaption>
              <blockquote className="mt-4 font-[family-name:var(--font-heading)] text-[clamp(22px,2.4vw,30px)] font-medium leading-snug tracking-tight">
                {v.text}
              </blockquote>
            </figure>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section aria-labelledby="principles-title" className="py-16 sm:py-20">
        <div className="wrap">
          <SectionHead id="principles-title" eyebrow="How we work" title="Six things we hold ourselves to." />
          <ol className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line lg:grid-cols-3">
            {principles.map((p, i) => (
              <li key={p.title} className="reveal bg-white p-4 transition-colors hover:bg-paper sm:p-8">
                <span className="font-[family-name:var(--font-heading)] text-sm font-medium text-blue">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg sm:text-xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-2 sm:text-base">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quality and support */}
      <section aria-labelledby="quality-title" className="border-t border-line bg-paper py-16 sm:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead id="quality-title" eyebrow="Quality and support" title="Tested before launch. Supported after it." />
            <div className="reveal mt-6 space-y-5 text-lg leading-relaxed text-ink-2">
              <p>
                Every system we build goes through structured testing and a user acceptance review before it goes live.
              </p>
              <p>
                After launch we stay in touch: we answer support requests, maintain the system and keep an eye on how
                it performs.
              </p>
            </div>
          </div>
          <ul className="reveal self-center rounded-[10px] border border-line bg-white">
            {quality.map((q) => (
              <li key={q} className="flex items-center gap-4 border-b border-line px-6 py-5 last:border-b-0 sm:px-8">
                <span className="diamond" aria-hidden />
                <span className="font-medium">{q}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Offices />

      <Cta
        title="Want to work with us?"
        text="Tell us about your organisation and the problem you want solved. Our team in Dhaka will get back to you."
      />
    </main>
  );
}
