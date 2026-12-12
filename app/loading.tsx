import { LoaderCircle } from "lucide-react";

import { colors, gradients } from "@/lib/site-data/brand";

export default function Loading() {
  return (
    <main
      className="flex min-h-screen items-center justify-center px-4"
      style={{
        background: gradients.darkSection,
      }}
    >
      <section
        aria-label="Loading"
        className="flex flex-col items-center text-center"
      >
        <div
          className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl"
          style={{
            backgroundColor: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(10px)",
          }}
        >
          <LoaderCircle
            size={40}
            className="animate-spin"
            style={{
              color: colors.accent,
            }}
          />
        </div>

        <h1
          className="text-2xl font-bold text-white"
          style={{
            fontFamily: "var(--font-heading)",
          }}
        >
          Loading...
        </h1>

        <p
          className="mt-3 max-w-sm text-sm leading-relaxed"
          style={{
            color: colors.textOnDark,
            fontFamily: "var(--font-body)",
          }}
        >
          Preparing secure enterprise experience.
        </p>
      </section>
    </main>
  );
}
