import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { getHomepageServices } from "@/lib/site-data/services";
import {
  colors,
  gradients,
  shadows,
} from "@/lib/site-data/brand";

export default function ServicesSection() {
  const services = getHomepageServices();

  return (
    <section
      id="services"
      className="relative overflow-hidden py-24"
      style={{
        background: gradients.darkSection,
      }}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2
            className="text-4xl font-extrabold md:text-5xl"
            style={{
              color: colors.white,
              fontFamily: "var(--font-heading)",
            }}
          >
            Enterprise Technology Solutions
          </h2>

          <p
            className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed"
            style={{
              color: colors.textOnDark,
              fontFamily: "var(--font-body)",
            }}
          >
            Logical Triangle Ltd delivers scalable software, enterprise systems
            and digital transformation solutions across government, healthcare,
            NGOs, education and corporate sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.id}
                className="group overflow-hidden rounded-[30px] transition-all duration-300 hover:-translate-y-2"
                style={{
                  backgroundColor: colors.white,
                  boxShadow: shadows.card,
                }}
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                </div>

                <div className="p-8">
                  <div
                    className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: colors.primarySoft,
                    }}
                    aria-hidden="true"
                  >
                    <Icon
                      size={24}
                      style={{
                        color: colors.primary,
                      }}
                    />
                  </div>

                  <h3
                    className="mb-4 text-2xl font-bold"
                    style={{
                      color: colors.textPrimary,
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    {service.title}
                  </h3>

                  <p
                    className="mb-6 text-sm leading-relaxed"
                    style={{
                      color: colors.textSecondary,
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {service.description}
                  </p>

                  <ul className="mb-8 space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm"
                        style={{
                          color: colors.textSecondary,
                          fontFamily: "var(--font-body)",
                        }}
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-[2px] shrink-0"
                          style={{
                            color: colors.primary,
                          }}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 text-sm font-bold transition-colors duration-200"
                    style={{
                      color: colors.primary,
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    {service.cta}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
