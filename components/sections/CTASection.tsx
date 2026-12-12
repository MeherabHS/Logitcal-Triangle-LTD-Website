import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";

import {
  colors,
  gradients,
  shadows,
} from "@/lib/site-data/brand";

/* ============================================================
   CTA SECTION — centralized theme system
   ============================================================ */

const trustPoints = [
  "Free initial consultation",
  "Bangladesh and UK offices",
  "Secure and scalable systems",
  "Long-term technical support",
];

export default function CTASection() {
  return (
    <section
      id="cta"
      aria-label="Call to action"
      className="relative overflow-hidden py-20"
      style={{
        background: gradients.cta,
      }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      {/* Triangle accent — top right */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{ width: "200px", height: "200px" }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <polygon
            points="200,0 200,200 0,0"
            fill="rgba(255,196,0,0.1)"
          />
        </svg>
      </div>

      {/* Triangle accent — bottom left */}
      <div
        className="absolute bottom-0 left-0 pointer-events-none"
        style={{ width: "160px", height: "160px" }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <polygon
            points="0,160 160,160 0,0"
            fill="rgba(255,255,255,0.03)"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {/* Heading */}
        <h2
          className="mb-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl"
          style={{
            fontFamily: "var(--font-heading)",
          }}
        >
          Ready to Transform Your IT Infrastructure?
        </h2>

        {/* Paragraph */}
        <p
          className="mx-auto mb-10 w-full max-w-[42rem] text-base leading-relaxed sm:text-lg"
          style={{
            fontFamily: "var(--font-body)",
            color: colors.textOnDarkStrong,
          }}
        >
          Join organisations across Bangladesh, the UK and international
          markets that trust Logical Triangle Ltd for practical, secure and
          scalable digital solutions.
        </p>

        {/* CTA Buttons */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
            style={{
              backgroundColor: colors.accent,
              color: colors.darkBg,
              fontFamily: "var(--font-heading)",
              boxShadow: shadows.accentButton,
            }}
          >
            Get a Quote
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          <Link
            href="/#services"
            className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
            style={{
              backgroundColor: "transparent",
              color: colors.white,
              border: `2px solid ${colors.borderOnDarkStrong}`,
              fontFamily: "var(--font-heading)",
            }}
          >
            <Layers size={15} aria-hidden="true" />
            View All Services
          </Link>
        </div>

        {/* Trust points */}
        <div
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t pt-8"
          style={{
            borderColor: colors.borderOnDark,
          }}
        >
          {trustPoints.map((point) => (
            <div key={point} className="flex items-center gap-2">
              <CheckCircle2
                size={14}
                className="flex-shrink-0"
                style={{
                  color: colors.accent,
                }}
                aria-hidden="true"
              />

              <span
                className="text-sm"
                style={{
                  color: "rgba(234,244,255,0.78)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {point}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
