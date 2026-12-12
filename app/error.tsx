"use client";

import Link from "next/link";
import { RefreshCcw, AlertTriangle, Home } from "lucide-react";

import { colors, gradients, shadows } from "@/lib/site-data/brand";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  console.error(error);

  return (
    <main
      className="flex min-h-screen items-center justify-center px-4 py-24"
      style={{
        background: gradients.darkSection,
      }}
    >
      <section
        aria-label="Application error"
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
            backgroundColor: "rgba(220,38,38,0.08)",
          }}
          aria-hidden="true"
        >
          <AlertTriangle
            size={32}
            style={{ color: "#DC2626" }}
          />
        </div>

        <p
          className="mb-3 text-sm font-bold uppercase tracking-[0.25em]"
          style={{
            color: colors.accent,
            fontFamily: "var(--font-heading)",
          }}
        >
          Application Error
        </p>

        <h1
          className="mb-4 text-3xl font-extrabold leading-tight sm:text-5xl"
          style={{
            color: colors.textPrimary,
            fontFamily: "var(--font-heading)",
          }}
        >
          Something Went Wrong
        </h1>

        <p
          className="mx-auto mb-8 max-w-xl text-sm leading-relaxed sm:text-base"
          style={{
            color: colors.textSecondary,
            fontFamily: "var(--font-body)",
          }}
        >
          An unexpected error occurred while loading this page.
          Please try again or return to the homepage.
        </p>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: colors.primary,
              fontFamily: "var(--font-heading)",
              boxShadow: shadows.primaryButton,
            }}
          >
            <RefreshCcw size={16} aria-hidden="true" />
            Try Again
          </button>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5"
            style={{
              borderColor: colors.primary,
              color: colors.primary,
              fontFamily: "var(--font-heading)",
            }}
          >
            <Home size={16} aria-hidden="true" />
            Back to Home
          </Link>
        </div>

        {process.env.NODE_ENV === "development" && (
          <div
            className="mt-8 overflow-auto rounded-xl p-4 text-left"
            style={{
              backgroundColor: "#111827",
            }}
          >
            <pre
              className="text-xs whitespace-pre-wrap"
              style={{
                color: "#F9FAFB",
                fontFamily: "monospace",
              }}
            >
              {error.message}
            </pre>
          </div>
        )}
      </section>
    </main>
  );
}
