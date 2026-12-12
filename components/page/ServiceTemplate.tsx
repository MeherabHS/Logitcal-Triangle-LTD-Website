import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import PageHero from "./PageHero";
import SectionHead from "./SectionHead";
import Cta from "@/components/home/Cta";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import { getServiceByHref } from "@/lib/site-data";

type Item = { title: string; text: string };

export type ServiceContent = {
  href: string;
  hero: { eyebrow: string; title: string; lead: string; primary: string; image: string; imageAlt: string; note?: string };
  overview: { title: string; paragraphs: string[] };
  features: { eyebrow: string; title: string; lead?: string; items: Item[] };
  /** An optional extra block: cards (e.g. delivery formats) or a checklist (e.g. deliverables) */
  extra?: { eyebrow: string; title: string; lead?: string; cards?: Item[]; list?: string[] };
  audience: { title: string; lead?: string; items: string[]; image: string; imageAlt: string };
  steps: { title: string; items: Item[] };
  reasons?: Item[];
  cta: { title: string; text: string; button: string };
};

/** One products-services page, laid out like the ERP page, from its content. */
export default function ServiceTemplate({ c }: { c: ServiceContent }) {
  const service = getServiceByHref(c.href);
  if (!service) throw new Error(`ServiceTemplate: no service for ${c.href}`);

  return (
    <main id="main-content">
      <ServiceJsonLd href={c.href} />

      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Products & services", href: "/#services" },
          { label: service.title },
        ]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        lead={c.hero.lead}
        actions={
          <>
            <Link href="/contact" className="btn btn-yellow">
              {c.hero.primary} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Get a quote
            </Link>
          </>
        }
        note={c.hero.note}
        image={c.hero.image}
        imageAlt={c.hero.imageAlt}
      />

      {/* Overview */}
      <section aria-labelledby="overview-title" className="py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <SectionHead id="overview-title" eyebrow="Overview" title={c.overview.title} />
          <div className="reveal space-y-5 text-lg leading-relaxed text-ink-2 lg:pt-12">
            {c.overview.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features-title" className="bg-paper py-16 sm:py-20">
        <div className="wrap">
          <SectionHead id="features-title" eyebrow={c.features.eyebrow} title={c.features.title} lead={c.features.lead} />
          <ol className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line lg:grid-cols-3">
            {c.features.items.map((f, i) => (
              <li key={f.title} className="reveal bg-white p-4 transition-colors hover:bg-paper sm:p-6 lg:p-8">
                <span className="font-[family-name:var(--font-heading)] text-sm font-medium text-blue">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg sm:text-xl">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-2 sm:text-[15px]">{f.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Optional extra block */}
      {c.extra && (
        <section aria-labelledby="extra-title" className="py-16 sm:py-20">
          <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <SectionHead id="extra-title" eyebrow={c.extra.eyebrow} title={c.extra.title} lead={c.extra.lead} />
            {c.extra.cards && (
              <div className="reveal grid grid-cols-2 gap-px self-start overflow-hidden rounded-[10px] border border-line bg-line">
                {c.extra.cards.map((x) => (
                  <div key={x.title} className="bg-white p-4 sm:p-6">
                    <span className="diamond" aria-hidden />
                    <h3 className="mt-4 text-base sm:text-lg">{x.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-2 sm:text-[15px]">{x.text}</p>
                  </div>
                ))}
              </div>
            )}
            {c.extra.list && (
              <ul className="reveal grid gap-x-8 self-start sm:grid-cols-2">
                {c.extra.list.map((x) => (
                  <li key={x} className="flex gap-4 border-b border-line py-4">
                    <span className="diamond mt-2" aria-hidden />
                    <span className="leading-snug">{x}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* Who it is for */}
      <section aria-labelledby="audience-title" className={`py-16 sm:py-20 ${c.extra ? "border-t border-line bg-paper" : ""}`}>
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="zoom reveal relative aspect-[4/3] overflow-hidden rounded-[10px]">
            <Image src={c.audience.image} alt={c.audience.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHead id="audience-title" eyebrow="Who it is for" title={c.audience.title} lead={c.audience.lead} />
            <ul className="reveal mt-8 grid grid-cols-2 gap-x-6">
              {c.audience.items.map((a) => (
                <li key={a} className="flex gap-3 border-b border-line py-3 text-[15px] leading-snug sm:text-base">
                  <span className="diamond mt-1.5" aria-hidden />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section aria-labelledby="steps-title" className={`py-16 sm:py-20 ${c.extra ? "" : "border-t border-line bg-paper"}`}>
        <div className="wrap">
          <SectionHead id="steps-title" eyebrow="How we work" title={c.steps.title} />
          <ol className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-6 lg:gap-6">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="reveal relative">
                {i < c.steps.items.length - 1 && (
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

      {/* Reasons */}
      {c.reasons && (
        <section aria-labelledby="reasons-title" className="border-t border-line py-16 sm:py-20">
          <div className="wrap">
            <SectionHead id="reasons-title" eyebrow="Why Logical Triangle" title="Why teams choose us for this." />
            <div className="reveal mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line lg:grid-cols-4">
              {c.reasons.map((r) => (
                <div key={r.title} className="bg-white p-4 sm:p-6">
                  <span className="diamond" aria-hidden />
                  <h3 className="mt-4 text-base sm:text-lg">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2 sm:text-[15px]">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Cta title={c.cta.title} text={c.cta.text} button={c.cta.button} />
    </main>
  );
}
