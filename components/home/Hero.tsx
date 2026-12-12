import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { brand } from "@/lib/site-data/brand";

export default function Hero() {
  return (
    <section className="grid lg:min-h-[640px] lg:grid-cols-[56fr_44fr]">
      <div className="edge-l relative overflow-hidden bg-blue py-16 pr-[var(--gutter)] text-white sm:py-20 lg:py-24 lg:pr-16">
        <span
          aria-hidden
          className="font-bangla pointer-events-none absolute -bottom-[0.3em] right-[-0.05em] select-none text-[min(48vw,300px)] leading-none text-white/[0.07]"
        >
          ঢাকা
        </span>
        <div className="relative max-w-[640px]">
          <p className="eyebrow rise text-yellow">IT company · Dhaka &amp; London</p>
          <h1
            className="rise mt-6 text-[clamp(40px,6vw,72px)] leading-[1.02]"
            style={{ ["--d" as string]: "80ms" }}
          >
            We write the software behind the paperwork.
          </h1>
          <p
            className="rise mt-6 max-w-[560px] text-lg leading-relaxed text-white/85 sm:text-[19px]"
            style={{ ["--d" as string]: "160ms" }}
          >
            Payroll, purchase orders, training records, field data. Since {brand.foundedYear} we have turned them into
            ERP and mobile systems for government offices, NGOs and companies across Bangladesh.
          </p>
          <div className="rise mt-10 flex flex-wrap gap-4" style={{ ["--d" as string]: "240ms" }}>
            <Link href="/#services" className="btn btn-yellow">
              See what we build <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Talk to us
            </Link>
          </div>
        </div>
      </div>

      <div className="relative min-h-[320px] sm:min-h-[420px]">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/photos/dhaka-motijheel.jpg"
            alt="Shapla Chattar and the office towers of Motijheel, Dhaka"
            fill
            priority
            sizes="(min-width: 1024px) 44vw, 100vw"
            className="hero-photo object-cover"
          />
        </div>
        {/* The logo's yellow square, sitting on the seam between the panel and the photo. */}
        <span
          aria-hidden
          className="absolute left-[var(--gutter)] top-0 h-12 w-12 -translate-y-1/2 rotate-45 bg-yellow lg:left-0 lg:top-24 lg:h-[72px] lg:w-[72px] lg:-translate-x-1/2"
        />
        <p className="absolute bottom-5 left-[var(--gutter)] text-[13px] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.6)] lg:left-14">
          Motijheel, Dhaka
        </p>
      </div>
    </section>
  );
}
