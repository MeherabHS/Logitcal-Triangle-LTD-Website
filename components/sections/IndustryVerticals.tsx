import {
  Shirt,
  HeartPulse,
  Building2,
  GraduationCap,
  ShoppingBag,
  Database,
  ArrowRight,
} from "lucide-react";

import Link from "next/link";

import {
  colors,
  gradients,
  shadows,
} from "@/lib/site-data/brand";

/* ============================================================
   INDUSTRY DATA
   ============================================================ */

const industries = [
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
      "Hospital information systems, pharmacy management, diagnostic lab software and telemedicine solutions for clinics and hospitals.",
  },
  {
    icon: Building2,
    title: "Real Estate & Construction",
    description:
      "Project tracking, contractor management, billing systems and client portal solutions for developers and construction firms.",
  },
  {
    icon: GraduationCap,
    title: "Educational Institutes",
    description:
      "Student information systems, learning management platforms, fee management and e-learning portals for schools and universities.",
  },
  {
    icon: ShoppingBag,
    title: "Retail & Service Industry",
    description:
      "Multi-branch POS systems, inventory management, customer databases and commercial management for retail chains and service businesses.",
  },
  {
    icon: Database,
    title: "ERP & Enterprise Solutions",
    description:
      "Complete ERP software integrating HRM, payroll, finance, inventory, production and sales management for corporate organisations.",
  },
];

/* ============================================================
   INDUSTRY CARD
   ============================================================ */

function IndustryCard({
  icon: Icon,
  title,
  description,
}: (typeof industries)[number]) {
  return (
    <article
      className="flex gap-3 rounded-lg p-4 transition-all duration-200 hover:-translate-y-1"
      style={{
        backgroundColor: colors.white,
        border: `1px solid ${colors.cardBorder}`,
        boxShadow: shadows.card,
      }}
    >
      {/* Icon */}
      <div
        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg"
        style={{
          backgroundColor: colors.primarySoft,
        }}
        aria-hidden="true"
      >
        <Icon
          size={18}
          style={{
            color: colors.primary,
          }}
        />
      </div>

      {/* Text */}
      <div className="min-w-0">
        <h3
          className="mb-1 text-sm font-bold leading-tight"
          style={{
            fontFamily: "var(--font-heading)",
            color: colors.textPrimary,
          }}
        >
          {title}
        </h3>

        <p
          className="text-xs leading-relaxed"
          style={{
            fontFamily: "var(--font-body)",
            color: colors.textSecondary,
          }}
        >
          {description}
        </p>
      </div>
    </article>
  );
}

/* ============================================================
   INDUSTRY VERTICALS SECTION
   ============================================================ */

export default function IndustryVerticals() {
  return (
    <section
      id="industries"
      aria-label="Industry verticals"
      className="relative overflow-hidden py-16"
      style={{
        backgroundColor: colors.white,
      }}
    >
      {/* Left accent bar */}
      <div
        className="absolute bottom-1/4 left-0 top-1/4 w-1 rounded-r-full"
        style={{
          background: `linear-gradient(
            180deg,
            transparent,
            ${colors.primary},
            transparent
          )`,
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left content */}
          <div className="lg:sticky lg:top-24">
            <h2
              className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-heading)",
                color: colors.textPrimary,
              }}
            >
              Serving Diverse{" "}
              <span style={{ color: colors.primary }}>
                Industry Verticals
              </span>
            </h2>

            <div
              className="mb-4 h-[3px] rounded-full"
              style={{
                background: `linear-gradient(
                  90deg,
                  ${colors.primary},
                  ${colors.accent}
                )`,
                maxWidth: "140px",
              }}
              aria-hidden="true"
            />

            <p
              className="mb-5 text-sm leading-relaxed"
              style={{
                fontFamily: "var(--font-body)",
                color: colors.textSecondary,
                maxWidth: "36rem",
              }}
            >
              Logical Triangle Ltd brings deep domain knowledge across key
              sectors — delivering software that understands your
              industry&apos;s unique workflows, compliance requirements and
              operational challenges.
            </p>

            {/* Stats */}
            <div className="mb-6 flex flex-wrap gap-6">
              <div>
                <p
                  className="text-xl font-extrabold leading-none"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: colors.primary,
                  }}
                >
                  7+
                </p>

                <p
                  className="mt-0.5 text-xs"
                  style={{
                    fontFamily: "var(--font-body)",
                    color: colors.textSecondary,
                  }}
                >
                  Industries Served
                </p>
              </div>

              <div>
                <p
                  className="text-xl font-extrabold leading-none"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: colors.primary,
                  }}
                >
                  12+
                </p>

                <p
                  className="mt-0.5 text-xs"
                  style={{
                    fontFamily: "var(--font-body)",
                    color: colors.textSecondary,
                  }}
                >
                  Years Experience
                </p>
              </div>

              <div>
                <p
                  className="text-xl font-extrabold leading-none"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: colors.primary,
                  }}
                >
                  BD & UK
                </p>

                <p
                  className="mt-0.5 text-xs"
                  style={{
                    fontFamily: "var(--font-body)",
                    color: colors.textSecondary,
                  }}
                >
                  Operational Presence
                </p>
              </div>
            </div>

            {/* Core solutions */}
            <div className="mb-6">
              <p
                className="text-xs font-medium"
                style={{
                  fontFamily: "var(--font-body)",
                  color: colors.textMuted,
                }}
              >
                Core Solutions:{" "}
                <span
                  style={{
                    color: colors.textPrimary,
                  }}
                >
                  ERP • Healthcare IT • LMS
                </span>
              </p>
            </div>

            {/* CTA */}
            <Link
              href="/products-services"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: colors.primary,
                fontFamily: "var(--font-heading)",
                boxShadow: shadows.primaryButton,
              }}
            >
              View Solutions
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {/* Right cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {industries.map((industry) => (
              <IndustryCard
                key={industry.title}
                {...industry}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
