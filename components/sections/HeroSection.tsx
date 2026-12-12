"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  ShieldCheck,
  Globe,
  Users,
  CheckCircle,
  Cpu,
  Database,
  Smartphone,
  TrendingUp,
} from "lucide-react";

import {
  assets,
  brand,
  colors,
  gradients,
  shadows,
} from "@/lib/site-data/brand";

/* ============================================================
   HERO BACKGROUND IMAGE
   ============================================================ */

function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <Image
        src={assets.heroImage}
        alt={`${brand.companyName} global digital technology background`}
        fill
        priority
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 52vw"
      />

      <div
        className="absolute inset-0"
        style={{
          background: gradients.heroOverlay,
        }}
      />
    </div>
  );
}

/* ============================================================
   FLOATING STAT BADGE
   ============================================================ */

function StatBadge({
  value,
  label,
  delay,
  visible,
  position,
}: {
  value: string;
  label: string;
  delay: string;
  visible: boolean;
  position: string;
}) {
  return (
    <div
      className={`absolute ${position} z-20`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0) scale(1)"
          : "translateY(12px) scale(0.95)",
        transition: `opacity 0.7s ease ${delay}, transform 0.7s ease ${delay}`,
      }}
    >
      <div
        className="rounded-xl px-4 py-3 text-center shadow-2xl"
        style={{
          backgroundColor: "rgba(7,27,47,0.85)",
          border: "1px solid rgba(255,196,0,0.25)",
          backdropFilter: "blur(12px)",
          minWidth: "90px",
        }}
      >
        <p
          className="text-xl font-extrabold leading-none"
          style={{
            color: colors.accent,
            fontFamily: "var(--font-heading)",
          }}
        >
          {value}
        </p>

        <p
          className="mt-1 text-[10px] leading-tight"
          style={{
            color: "rgba(234,244,255,0.75)",
            fontFamily: "var(--font-body)",
          }}
        >
          {label}
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   SERVICE CHIP
   ============================================================ */

function ServiceChip({
  icon: Icon,
  label,
  delay,
  visible,
  position,
}: {
  icon: React.ElementType;
  label: string;
  delay: string;
  visible: boolean;
  position: string;
}) {
  return (
    <div
      className={`absolute ${position} z-20`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(10px)",
        transition: `opacity 0.6s ease ${delay}, transform 0.6s ease ${delay}`,
      }}
    >
      <div
        className="flex items-center gap-2 rounded-full px-3 py-1.5 shadow-lg"
        style={{
          backgroundColor: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.18)",
          backdropFilter: "blur(8px)",
        }}
      >
        <Icon
          size={12}
          style={{ color: colors.accent }}
          aria-hidden="true"
        />

        <span
          className="whitespace-nowrap text-[10px] font-semibold text-white"
          style={{
            fontFamily: "var(--font-body)",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

/* ============================================================
   FEATURE CHIP
   ============================================================ */

function FeatureChip({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: React.ElementType;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-start gap-3 px-1 py-4">
      <div
        className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg"
        style={{
          backgroundColor: "rgba(0,86,179,0.12)",
          border: "1px solid rgba(0,86,179,0.2)",
        }}
      >
        <Icon
          size={18}
          style={{ color: colors.primary }}
          aria-hidden="true"
        />
      </div>

      <div>
        <p
          className="text-sm font-bold leading-tight"
          style={{
            color: colors.darkBgAlt,
            fontFamily: "var(--font-heading)",
          }}
        >
          {title}
        </p>

        <p
          className="mt-0.5 text-xs leading-relaxed"
          style={{
            color: colors.textSecondary,
            fontFamily: "var(--font-body)",
          }}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   HERO SECTION
   ============================================================ */

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      aria-label={`Hero — ${brand.companyName}`}
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: colors.white,
      }}
    >
      <div className="relative">
        {/* RIGHT PANEL */}
        <div
          className="absolute bottom-0 right-0 top-0 hidden lg:block"
          style={{
            left: "48%",
            opacity: isVisible ? 1 : 0,
            transition: "opacity 0.9s ease 0.2s",
          }}
          aria-hidden="true"
        >
          <div
            className="relative h-full w-full overflow-hidden"
            style={{
              clipPath: "polygon(7% 0%, 100% 0%, 100% 100%, 0% 100%)",
            }}
          >
            <HeroBackground />

            {/* Watermark */}
            <div
              className="absolute inset-0 z-10 flex items-center justify-center"
              style={{
                paddingLeft: "8%",
              }}
            >
              <div
                style={{
                  opacity: 0.12,
                  filter: "brightness(10)",
                  width: "65%",
                  maxWidth: "320px",
                }}
              >
                <Image
                  src={assets.logo}
                  alt=""
                  width={320}
                  height={120}
                  className="w-full object-contain"
                  priority
                />
              </div>
            </div>

            {/* Center Card */}
            <div
              className="absolute z-20 flex flex-col items-center justify-center"
              style={{
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "58%",
                opacity: isVisible ? 1 : 0,
                transition: "opacity 0.8s ease 0.5s",
              }}
            >
              <div
                className="flex flex-col items-center rounded-2xl p-6 shadow-2xl"
                style={{
                  backgroundColor: "rgba(255,255,255,0.97)",
                  border: "1px solid rgba(255,255,255,0.6)",
                  backdropFilter: "blur(16px)",
                  width: "100%",
                  maxWidth: "260px",
                }}
              >
                <Image
                  src={assets.logo}
                  alt={brand.companyName}
                  width={180}
                  height={65}
                  className="mb-4 object-contain"
                  priority
                  style={{
                    maxHeight: "65px",
                    width: "auto",
                  }}
                />

                <div
                  className="mb-4 h-px w-full"
                  style={{
                    backgroundColor: "rgba(0,86,179,0.1)",
                  }}
                />

                <ul className="w-full space-y-2">
                  {[
                    { icon: Database, text: "Complete ERP Software" },
                    { icon: Smartphone, text: "Mobile Applications" },
                    { icon: TrendingUp, text: "IT Based Training" },
                    { icon: ShieldCheck, text: "Quality Guaranteed" },
                  ].map(({ text }) => (
                    <li key={text} className="flex items-center gap-2">
                      <CheckCircle
                        size={13}
                        className="flex-shrink-0"
                        style={{
                          color: colors.primary,
                        }}
                        aria-hidden="true"
                      />

                      <span
                        className="text-xs font-medium"
                        style={{
                          color: colors.darkBgAlt,
                          fontFamily: "var(--font-body)",
                        }}
                      >
                        {text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <StatBadge
              value={`${brand.yearsOfExperience}+`}
              label="Years"
              delay="0.7s"
              visible={isVisible}
              position="top-[14%] left-[8%]"
            />

            <StatBadge
              value="50+"
              label="Clients"
              delay="0.85s"
              visible={isVisible}
              position="top-[14%] right-[6%]"
            />

            <StatBadge
              value="7"
              label="Industries"
              delay="1.0s"
              visible={isVisible}
              position="bottom-[18%] left-[6%]"
            />

            <StatBadge
              value="2"
              label="Offices"
              delay="1.1s"
              visible={isVisible}
              position="bottom-[18%] right-[4%]"
            />

            <ServiceChip
              icon={Cpu}
              label="ERP Solutions"
              delay="0.9s"
              visible={isVisible}
              position="top-[38%] left-[4%]"
            />

            <ServiceChip
              icon={Globe}
              label="Global Delivery"
              delay="1.05s"
              visible={isVisible}
              position="bottom-[42%] right-[3%]"
            />

            <div
              className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-20"
              style={{
                background:
                  "linear-gradient(0deg, rgba(11,31,51,0.5) 0%, transparent 100%)",
              }}
            />
          </div>
        </div>

        {/* LEFT CONTENT */}
        <div
          className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8"
          style={{
            paddingTop: "96px",
            paddingBottom: "48px",
          }}
        >
          <div className="lg:w-[50%] lg:pr-10">
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible
                  ? "translateY(0)"
                  : "translateY(20px)",
                transition: "opacity 0.7s ease, transform 0.7s ease",
              }}
            >
              <h1
                className="mb-5 leading-[1.08] tracking-tight"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                }}
              >
                <span
                  className="block text-[2.6rem] sm:text-5xl lg:text-[2.8rem] xl:text-[3.1rem]"
                  style={{
                    color: colors.darkBgAlt,
                  }}
                >
                  Innovative IT Solutions.
                </span>

                <span
                  className="block text-[2.6rem] sm:text-5xl lg:text-[2.8rem] xl:text-[3.1rem]"
                  style={{
                    color: colors.darkBgAlt,
                  }}
                >
                  Global Standards.
                </span>

                <span
                  className="block text-[2.6rem] sm:text-5xl lg:text-[2.8rem] xl:text-[3.1rem]"
                  style={{
                    color: colors.primary,
                  }}
                >
                  Business Impact.
                </span>
              </h1>

              <p
                className="mb-8 text-sm leading-relaxed sm:text-[0.95rem]"
                style={{
                  fontFamily: "var(--font-body)",
                  color: colors.textSecondary,
                  maxWidth: "420px",
                }}
              >
                {brand.companyName} is a UK–Bangladesh based IT company
                providing custom software development, ERP, healthcare IT,
                mobile applications and digital transformation solutions for
                public and private sector clients.
              </p>

              <div className="mb-10 flex flex-wrap items-center gap-3">
                <Link
                  href="/#services"
                  className="inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
                  style={{
                    backgroundColor: colors.primary,
                    fontFamily: "var(--font-heading)",
                    boxShadow: shadows.primaryButton,
                  }}
                >
                  Our Services
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>

                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
                  style={{
                    backgroundColor: "transparent",
                    color: colors.primary,
                    border: `2px solid ${colors.primary}`,
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  About Us
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              <div
                className="grid grid-cols-1 gap-0 border-t sm:grid-cols-3"
                style={{
                  borderColor: "rgba(71,85,105,0.12)",
                }}
              >
                <div
                  className="border-b sm:border-b-0 sm:border-r"
                  style={{
                    borderColor: "rgba(71,85,105,0.12)",
                  }}
                >
                  <FeatureChip
                    icon={ShieldCheck}
                    title="Quality Assured"
                    subtitle="Tested in world reputed IT labs"
                  />
                </div>

                <div
                  className="border-b sm:border-b-0 sm:border-r sm:pl-4"
                  style={{
                    borderColor: "rgba(71,85,105,0.12)",
                  }}
                >
                  <FeatureChip
                    icon={Globe}
                    title="Global Presence"
                    subtitle="Bangladesh & UK · Worldwide"
                  />
                </div>

                <div className="sm:pl-4">
                  <FeatureChip
                    icon={Users}
                    title="Client Focused"
                    subtitle="Maximizing productivity & profitability"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE PANEL */}
      <div
        className="relative overflow-hidden lg:hidden"
        style={{
          height: "220px",
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.9s ease 0.3s",
        }}
        aria-hidden="true"
      >
        <HeroBackground />

        <div className="absolute inset-0 z-10 flex items-center justify-center px-4">
          <div
            className="flex w-full flex-col items-center rounded-2xl p-4 shadow-2xl"
            style={{
              backgroundColor: "rgba(255,255,255,0.97)",
              border: "1px solid rgba(255,255,255,0.6)",
              maxWidth: "320px",
            }}
          >
            <Image
              src={assets.logo}
              alt={brand.companyName}
              width={160}
              height={55}
              className="mb-3 object-contain"
              style={{
                maxHeight: "55px",
                width: "auto",
              }}
            />

            <div
              className="mb-3 h-px w-full"
              style={{
                backgroundColor: "rgba(0,86,179,0.1)",
              }}
            />

            <div className="grid w-full grid-cols-2 gap-1.5">
              {[
                "ERP Software",
                "Mobile Apps",
                "IT Training",
                "Quality Assured",
              ].map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <CheckCircle
                    size={11}
                    style={{
                      color: colors.primary,
                    }}
                    aria-hidden="true"
                  />

                  <span
                    className="text-[10px] font-medium"
                    style={{
                      color: colors.darkBgAlt,
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="absolute bottom-3 left-0 right-0 z-20 flex justify-center gap-3 px-4"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: "opacity 0.7s ease 0.8s",
          }}
        >
          {[
            { v: `${brand.yearsOfExperience}+`, l: "Years" },
            { v: "50+", l: "Clients" },
            { v: "7", l: "Industries" },
          ].map(({ v, l }) => (
            <div
              key={l}
              className="rounded-lg px-3 py-1.5 text-center"
              style={{
                backgroundColor: "rgba(7,27,47,0.8)",
                border: "1px solid rgba(255,196,0,0.2)",
              }}
            >
              <p
                className="text-sm font-extrabold leading-none"
                style={{
                  color: colors.accent,
                  fontFamily: "var(--font-heading)",
                }}
              >
                {v}
              </p>

              <p
                className="mt-0.5 text-[9px]"
                style={{
                  color: "rgba(234,244,255,0.7)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {l}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM TRANSITION */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-32"
        style={{
          background: gradients.bottomFade,
        }}
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-1"
        style={{
          background:
            "linear-gradient(90deg, transparent 10%, rgba(0,86,179,0.4) 30%, rgba(11,99,206,0.5) 50%, rgba(0,86,179,0.4) 70%, transparent 90%)",
        }}
        aria-hidden="true"
      />
    </section>
  );
}
