import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { getActiveClients } from "@/lib/site-data";

const featured = ["ict", "lged", "dghs", "savethechildren", "usaid", "ifad", "monash", "metlife"];

export default function ClientStrip() {
  const all = getActiveClients();
  const shown = featured.map((id) => all.find((c) => c.id === id)).filter((c) => c?.logo);

  return (
    <section aria-labelledby="clients-strip" className="border-b border-line">
      <div className="wrap flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:gap-12">
        <div className="flex-none lg:w-44">
          <h2 id="clients-strip" className="text-[15px] font-medium leading-snug tracking-normal text-ink-2">
            Trusted by government, NGOs and business
          </h2>
          <Link href="/portfolio-clients" className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-blue">
            All {all.length} clients <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
        <ul className="reveal grid flex-1 grid-cols-4 items-center gap-x-6 gap-y-8 sm:gap-x-10 lg:grid-cols-8">
          {shown.map((c) => (
            <li key={c!.id} className="flex h-14 items-center justify-center">
              <Image
                src={c!.logo!}
                alt={c!.name}
                width={120}
                height={56}
                className="max-h-14 w-auto object-contain transition-transform duration-300 hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
