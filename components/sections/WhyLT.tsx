import {
  CheckCircle2,
  Globe,
  Shield,
  Users,
  HeadphonesIcon,
  Award,
} from "lucide-react";

import {
  colors,
  gradients,
  shadows,
} from "@/lib/site-data/brand";

/* ============================================================
   TYPES
   ============================================================ */

interface CredibilityCard {
  title: string;
  description: string;
  bullets: string[];
  icon: React.ElementType;
}

/* ============================================================
   DATA
   ============================================================ */

const credibilityData: CredibilityCard[] = [
  {
    title: "Tested & Proven ERP Solutions",
    description:
      "Logical Triangle Ltd ERP supports HRM & Payroll, Financial Accounts, Inventory, Commercial Management, Production Management and Sales Management for production-oriented and service-sector organisations.",
    bullets: [
      "ERP modules aligned with real operational workflows",
      "Tested by IIT, University of Dhaka",
      "Suitable for apparel, healthcare, education and enterprise clients",
    ],
    icon: Award,
  },
  {
    title: "Bangladesh & UK Presence",
    description:
      "With offices in Dhaka and London, Logical Triangle Ltd is positioned to support local implementation needs while maintaining international service expectations.",
    bullets: [
      "Dhaka corporate and city offices",
      "UK office in Whitechapel, London",
      "Local delivery with international coordination",
    ],
    icon: Globe,
  },
  {
    title: "Government & Corporate Experience",
    description:
      "Logical Triangle Ltd has worked with public institutions, municipalities, healthcare organisations, corporate clients and development-sector stakeholders.",
    bullets: [
      "Public-sector implementation experience",
      "Corporate and healthcare solutions",
      "Strong understanding of institutional workflows",
    ],
    icon: Users,
  },
  {
    title: "Secure, Flexible & Affordable Solutions",
    description:
      "Logical Triangle Ltd designs user-friendly systems that are practical, scalable and cost-effective, helping organisations improve productivity, reporting, administration and service delivery.",
    bullets: [
      "Secure and scalable system architecture",
      "User-friendly interface design",
      "Cost-effective implementation model",
    ],
    icon: Shield,
  },
  {
    title: "Customer Support & Long-Term Partnership",
    description:
      "Logical Triangle Ltd emphasises continuous support, client communication and post-deployment service to help systems remain useful after launch.",
    bullets: [
      "Follow-up technical support",
      "Client-focused communication",
      "Long-term service commitment",
    ],
    icon: HeadphonesIcon,
  },
];

const proofPoints = [
  { label: "BASIS Member", value: "Certified" },
  { label: "Office Locations", value: "Dhaka & London" },
  { label: "ERP Testing", value: "IIT, DU Verified" },
  { label: "Service Sectors", value: "8+ Industries" },
];

/* ============================================================
   CREDIBILITY CARD
   ============================================================ */

function CredibilityCardComponent({
  card,
}: {
  card: CredibilityCard;
}) {
  const Icon = card.icon;

  return (
    <article
      className="cursor-default rounded-xl border p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
      style={{
        backgroundColor: colors.white,
        borderColor: colors.cardBorder,
        boxShadow: "0 2px 10px rgba(15,23,42,0.04)",
      }}
    >
      <div className="mb-4 flex items-start gap-4">
        <div
          className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg"
          style={{
            backgroundColor: colors.lightBg,
          }}
          aria-hidden="true"
        >
          <Icon
            className="h-6 w-6"
            style={{
              color: colors.primary,
            }}
          />
        </div>

        <h3
          className="pt-1 text-base font-bold leading-tight"
          style={{
            color: colors.textPrimary,
            fontFamily: "var(--font-heading)",
          }}
        >
          {card.title}
        </h3>
      </div>

      <p
        className="mb-4 text-sm leading-relaxed"
        style={{
          color: colors.textSecondary,
          fontFamily: "var(--font-body)",
        }}
      >
        {card.description}
      </p>

      <ul className="space-y-2">
        {card.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-2 text-sm"
            style={{
              color: colors.textSecondary,
              fontFamily: "var(--font-body)",
            }}
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 flex-shrink-0"
              style={{
                color: colors.primary,
              }}
              aria-hidden="true"
            />

            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ============================================================
   WHY LOGICAL TRIANGLE SECTION
   ============================================================ */

function WhyLogicalTriangleSection() {
  return (
    <section
      id="why-lt"
      aria-label="Why choose Logical Triangle Ltd"
      className="py-20"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, #F4F8FF 100%)",
      }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[40%_60%]">
          {/* LEFT */}
          <div className="lg:sticky lg:top-24">
            <h2
              className="mb-6 text-3xl font-bold leading-tight md:text-4xl"
              style={{
                color: colors.textPrimary,
                fontFamily: "var(--font-heading)",
              }}
            >
              Why Logical Triangle Ltd is the Right Technology Partner
            </h2>

            <p
              className="mb-8 leading-relaxed"
              style={{
                color: colors.textSecondary,
                fontFamily: "var(--font-body)",
              }}
            >
              Logical Triangle Ltd combines Bangladesh-based delivery capacity
              with UK presence, tested enterprise systems, and practical
              experience across government, corporate, healthcare, education and
              development-sector technology projects.
            </p>

            {/* Quote box */}
            <div
              className="rounded-xl border-l-4 p-6"
              style={{
                backgroundColor: colors.white,
                borderLeftColor: colors.accent,
                boxShadow: "0 2px 10px rgba(15,23,42,0.04)",
              }}
            >
              <div className="mb-4">
                <svg
                  className="h-8 w-8 opacity-25"
                  style={{
                    color: colors.primary,
                  }}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              <p
                className="mb-4 text-sm italic leading-relaxed"
                style={{
                  color: colors.textSecondary,
                  fontFamily: "var(--font-body)",
                }}
              >
                &ldquo;Logical Triangle Ltd focuses on practical, user-friendly
                and secure technology solutions that improve operational
                efficiency and support long-term business performance.&rdquo;
              </p>

              <div
                className="border-t pt-4"
                style={{
                  borderColor: "rgba(148,163,184,0.25)",
                }}
              >
                <p
                  className="text-sm font-bold"
                  style={{
                    color: colors.textPrimary,
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  Logical Triangle Ltd
                </p>

                <p
                  className="text-xs"
                  style={{
                    color: colors.textMuted,
                    fontFamily: "var(--font-body)",
                  }}
                >
                  Trusted IT Solutions
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-5">
            {credibilityData.map((card) => (
              <CredibilityCardComponent
                key={card.title}
                card={card}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PROOF SECTION
   ============================================================ */

function ProofSection() {
  return (
    <section
      aria-label="Company credentials"
      className="py-12"
      style={{
        background: gradients.darkSection,
      }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {proofPoints.map((point) => (
            <div key={point.label} className="text-center">
              <div
                className="mb-2 text-2xl font-bold md:text-3xl"
                style={{
                  color: colors.accent,
                  fontFamily: "var(--font-heading)",
                }}
              >
                {point.value}
              </div>

              <div
                className="text-sm"
                style={{
                  color: colors.textOnDark,
                  fontFamily: "var(--font-body)",
                }}
              >
                {point.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   MAIN EXPORT
   ============================================================ */

export default function WhyLT() {
  return (
    <>
      <WhyLogicalTriangleSection />
      <ProofSection />
    </>
  );
}
