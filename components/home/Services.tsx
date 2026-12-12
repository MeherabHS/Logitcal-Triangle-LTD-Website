import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { getHomepageServices } from "@/lib/site-data";

export default function Services() {
  const services = getHomepageServices();

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 bg-paper py-16 sm:py-20">
      <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow flex items-center gap-3 text-blue">
            <span className="diamond" /> Products &amp; services
          </p>
          <h2 id="services-title" className="mt-5 text-[clamp(32px,4.2vw,52px)]">
            What we build, and keep running.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">
            Most of our work is software that an office uses every day for years. We build it, train the people who use
            it, and stay on to support it.
          </p>
        </div>

        <ol className="border-t border-line">
          {services.map((s, i) => (
            <li key={s.id} className="reveal border-b border-line">
              <Link
                href={s.href}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 py-7 transition-colors sm:grid-cols-[3.5rem_1fr_auto] sm:px-4 hover:bg-white"
              >
                <span className="pt-1.5 font-[family-name:var(--font-heading)] text-sm font-medium text-ink-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-[22px] font-semibold leading-tight tracking-tight transition-colors group-hover:text-blue sm:text-2xl">
                    {s.title}
                  </span>
                  <span className="mt-2 block max-w-xl leading-relaxed text-ink-2">{s.description}</span>
                </span>
                <ArrowUpRight
                  className="mt-1 h-6 w-6 text-ink-2 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
