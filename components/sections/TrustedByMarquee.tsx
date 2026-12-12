import Image from "next/image";

import { getActiveClients, type Client } from "@/lib/site-data";
import { colors } from "@/lib/site-data/brand";

/* ============================================================
   VISUAL BALANCE HELPER
   Only tightens inner box for genuine circular/tall outlier logos
   ============================================================ */

function getLogoInnerSizeClass(clientId: string): string {
  // Outlier circular or tall seal logos needing slightly tighter inner height
  const compactOutliers = ["dss", "dam", "bsmmu", "dghs", "fpa", "dae"];

  if (compactOutliers.includes(clientId)) {
    return "h-[50px] w-[130px] sm:h-[54px] sm:w-[140px]";
  }

  // Standard inner box for all other logos
  return "h-[54px] w-[160px] sm:h-[58px] sm:w-[175px]";
}

/* ============================================================
   LOGO CARD COMPONENT
   Identical 240x112 desktop / 210x104 mobile white cards with object-contain
   ============================================================ */

function LogoCard({ client }: { client: Client }) {
  const innerSizeClass = getLogoInnerSizeClass(client.id);

  return (
    <div
      className="mx-2.5 sm:mx-3.5 flex h-[104px] w-[210px] sm:h-[112px] sm:w-[240px] flex-shrink-0 items-center justify-center rounded-xl bg-white p-3.5 sm:p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-200/80 transition-all duration-200 hover:shadow-md hover:border-blue-100"
      title={client.name}
    >
      {client.logo ? (
        <div className={`relative ${innerSizeClass} flex items-center justify-center`}>
          <Image
            src={client.logo}
            alt={`${client.name} logo`}
            fill
            className="object-contain object-center p-0.5"
            sizes="(max-width: 640px) 180px, 240px"
          />
        </div>
      ) : (
        <div
          className="flex h-11 w-11 items-center justify-center rounded-lg text-xs font-bold shadow-sm"
          style={{
            backgroundColor: client.fallbackColor || colors.primary,
            color: colors.white,
          }}
          aria-hidden="true"
        >
          {client.fallback}
        </div>
      )}
    </div>
  );
}

/* ============================================================
   TRUSTED BY MARQUEE SECTION
   ============================================================ */

export default function TrustedByMarquee() {
  const clients = getActiveClients();
  const loopClients = [...clients, ...clients];

  return (
    <section
      aria-label="Trusted by organisations"
      className="overflow-hidden py-14"
      style={{
        backgroundColor: "#F5F7FB",
      }}
    >
      <div className="mb-10 text-center px-4">
        <h2
          className="text-2xl font-bold md:text-3xl"
          style={{
            color: colors.darkBgAlt,
            fontFamily: "var(--font-heading)",
          }}
        >
          Trusted by Organisations Worldwide
        </h2>

        <p
          className="mt-2 text-sm sm:text-base"
          style={{
            color: colors.textSecondary,
            fontFamily: "var(--font-body)",
          }}
        >
          Delivering value through innovation, quality and commitment.
        </p>
      </div>

      <div
        className="relative w-full overflow-hidden py-2"
        aria-hidden="true"
      >
        <div className="animate-trusted-marquee flex items-center whitespace-nowrap">
          {loopClients.map((client, index) => (
            <LogoCard key={`${client.id}-${index}`} client={client} />
          ))}
        </div>
      </div>
    </section>
  );
}
