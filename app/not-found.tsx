import Link from "next/link";
import { ArrowLeft, Home, SearchX } from "lucide-react";

import { colors, gradients, shadows } from "@/lib/site-data/brand";

export default function NotFound() {
  return (
    <main
      className="flex min-h-screen items-center justify-center px-4 py-24"
      style={{
        background: gradients.darkSection,
      }}
    >
      <section
        aria-label="Page not found"
        className="relative mx-auto max-w-2xl overflow-hidden rounded-3xl border p-8 text-center sm:p-12"
        style={{
          backgroundColor: "rgba(255,255,255,0.97)",
          borderColor: "rgba(255,255,255,0.45)",
          boxShadow: shadows.cardHover,
        }}
      >
        <div
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl"
          style={{
            backgroundColor: colors.primarySoft,
          }}
          aria-hidden="true"
        >
          <SearchX size={32} style={{ color: colors.primary }} />
        </div>

        <p
          className="mb-3 text-sm font-bold uppercase tracking-[0.25em]"
          style={{
            color: colors.accent,
            fontFamily: "var(--font-heading)",
          }}
        >
          404 Error
        </p>

        <h1
          className="mb-4 text-3xl font-extrabold leading-tight sm:text-5xl"
          style={{
            color: colors.textPrimary,
            fontFamily: "var(--font-heading)",
          }}
        >
          Page Not Found
        </h1>

        <p
          className="mx-auto mb-8 max-w-xl text-sm leading-relaxed sm:text-base"
          style={{
            color: colors.textSecondary,
            fontFamily: "var(--font-body)",
          }}
        >
          The page you are looking for may have been moved, renamed, or no
          longer exists. Please return to the homepage or explore our services.
        </p>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: colors.primary,
              fontFamily: "var(--font-heading)",
              boxShadow: shadows.primaryButton,
            }}
          >
            <Home size={16} aria-hidden="true" />
            Back to Home
          </Link>

          <Link
            href="/#services"
            className="inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5"
            style={{
              borderColor: colors.primary,
              color: colors.primary,
              fontFamily: "var(--font-heading)",
            }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            View Services
          </Link>
        </div>
      </section>
    </main>
  );
}
