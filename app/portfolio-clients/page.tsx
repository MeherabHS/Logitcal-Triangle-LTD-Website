import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Building2,
  HeartPulse,
  GraduationCap,
  Shirt,
  HandHeart,
  ShoppingBag,
} from "lucide-react";

import StatsCounter from "@/components/sections/StatsCounter";

import {
  colors,
  gradients,
  shadows,
} from "@/lib/site-data/brand";
import { getActiveClients } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Portfolio & Clients — Logical Triangle Ltd",
  description:
    "Logical Triangle Ltd has delivered enterprise technology solutions across government, healthcare, education, apparel, NGO and corporate sectors.",
};

export const revalidate = 3600;

/* ============================================================
   CLIENT LOGOS
   ============================================================ */

/* ============================================================
   INDUSTRY SECTORS
   ============================================================ */

const sectors = [
  {
    icon: Shirt,
    title: "Apparel & Textile",
    description:
      "Production management, inventory control, export documentation and HRM systems for garment manufacturers and textile exporters.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description:
      "Hospital information systems, pharmacy management, diagnostic lab software and telemedicine solutions.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Learning management systems, student information platforms and online examination systems.",
  },
  {
    icon: Building2,
    title: "Government",
    description:
      "Digital governance systems, workflow automation and public service delivery platforms.",
  },
  {
    icon: HandHeart,
    title: "NGO & Development",
    description:
      "Beneficiary management, donor reporting and programme monitoring platforms.",
  },
  {
    icon: ShoppingBag,
    title: "Corporate Enterprise",
    description:
      "ERP, finance, HRM and operational workflow systems for private sector organisations.",
  },
];

/* ============================================================
   PAGE
   ============================================================ */

export default function PortfolioClientsPage() {
  const clientLogos = getActiveClients();

  return (
    <main id="main-content" role="main">
      {/* HERO */}
      <section
        className="relative overflow-hidden pb-20 pt-32"
        style={{
          background: gradients.darkSection,
        }}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,86,179,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,86,179,0.08) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <h1
            className="text-4xl font-extrabold leading-tight sm:text-5xl"
            style={{
              color: colors.white,
              fontFamily: "var(--font-heading)",
            }}
          >
            Trusted by Organisations{" "}
            <span style={{ color: colors.accent }}>
              Worldwide
            </span>
          </h1>

          <p
            className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed"
            style={{
              color: colors.textOnDark,
              fontFamily: "var(--font-body)",
            }}
          >
            Logical Triangle Ltd has delivered enterprise technology,
            healthcare IT, ERP and digital transformation solutions across
            Bangladesh and international markets.
          </p>
        </div>
      </section>

      {/* STATS */}
      <StatsCounter animate />

      {/* CLIENTS */}
      <section
        className="py-20"
        style={{
          backgroundColor: colors.white,
        }}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14">
            <h2
              className="text-4xl font-bold"
              style={{
                color: colors.textPrimary,
                fontFamily: "var(--font-heading)",
              }}
            >
              Organisations We Have Worked With
            </h2>

            <div
              className="mt-4 h-[4px] w-44 rounded-full"
              style={{
                background: `linear-gradient(
                  90deg,
                  ${colors.primary},
                  ${colors.accent}
                )`,
              }}
              aria-hidden="true"
            />

            <p
              className="mt-6 max-w-3xl text-lg leading-relaxed"
              style={{
                color: colors.textSecondary,
                fontFamily: "var(--font-body)",
              }}
            >
              Logical Triangle Ltd has served government institutions,
              healthcare organisations, NGOs, universities and corporate
              enterprises through scalable software and digital solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
            {clientLogos.map((client) => {
              const isBMU = client.id === "bsmmu";

              return (
                <article
                  key={client.name}
                  className="flex min-h-[190px] flex-col items-center justify-center rounded-[28px] border p-8 transition-all duration-300 hover:-translate-y-1"
                  style={{
                    borderColor: colors.cardBorder,
                    backgroundColor: colors.white,
                    boxShadow: shadows.card,
                  }}
                >
                  <div className="flex h-28 items-center justify-center">
                    <Image
                      src={client.logo ?? "/company_logo.png"}
                      alt={`${client.name} logo`}
                      width={isBMU ? 160 : 170}
                      height={isBMU ? 120 : 95}
                      className="max-h-[100px] w-auto object-contain"
                    />
                  </div>

                  <p
                    className="mt-5 text-center text-sm font-semibold"
                    style={{
                      color: colors.textPrimary,
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {client.shortName}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section
        className="py-20"
        style={{
          backgroundColor: colors.lightBg,
        }}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14">
            <h2
              className="text-4xl font-bold"
              style={{
                color: colors.textPrimary,
                fontFamily: "var(--font-heading)",
              }}
            >
              Industry Expertise
            </h2>

            <div
              className="mt-4 h-[4px] w-36 rounded-full"
              style={{
                background: `linear-gradient(
                  90deg,
                  ${colors.primary},
                  ${colors.accent}
                )`,
              }}
              aria-hidden="true"
            />

            <p
              className="mt-6 max-w-3xl text-lg leading-relaxed"
              style={{
                color: colors.textSecondary,
                fontFamily: "var(--font-body)",
              }}
            >
              Logical Triangle Ltd delivers industry-focused technology
              solutions tailored to operational workflows, compliance and
              enterprise scalability.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {sectors.map((sector) => {
              const Icon = sector.icon;

              return (
                <article
                  key={sector.title}
                  className="rounded-3xl border p-8"
                  style={{
                    borderColor: colors.cardBorder,
                    backgroundColor: colors.white,
                    boxShadow: shadows.card,
                  }}
                >
                  <div
                    className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: colors.primarySoft,
                    }}
                    aria-hidden="true"
                  >
                    <Icon
                      size={26}
                      style={{
                        color: colors.primary,
                      }}
                    />
                  </div>

                  <h3
                    className="mb-3 text-xl font-bold"
                    style={{
                      color: colors.textPrimary,
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    {sector.title}
                  </h3>

                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: colors.textSecondary,
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {sector.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20"
        style={{
          background: gradients.cta,
        }}
      >
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2
            className="text-4xl font-extrabold"
            style={{
              color: colors.white,
              fontFamily: "var(--font-heading)",
            }}
          >
            Ready to Start Your Project?
          </h2>

          <p
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed"
            style={{
              color: colors.textOnDarkStrong,
              fontFamily: "var(--font-body)",
            }}
          >
            Work with Logical Triangle Ltd to build secure, scalable and
            enterprise-grade digital platforms tailored to your organisation.
          </p>

          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-2 rounded-2xl px-8 py-4 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: colors.accent,
              color: colors.darkBg,
              fontFamily: "var(--font-heading)",
              boxShadow: shadows.accentButton,
            }}
          >
            Get a Quote
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
