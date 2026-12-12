import Image from "next/image";

import { offices } from "@/lib/site-data/brand";

const bangla: Record<string, string> = { BD: "ঢাকা", UK: "লন্ডন" };

export default function Offices() {
  return (
    <section aria-labelledby="offices-title" className="py-16 sm:py-20">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div className="zoom reveal relative aspect-[3/2] overflow-hidden rounded-[10px]">
          <Image
            src="/photos/team-table.jpg"
            alt="Four developers working on laptops around a shared desk"
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="reveal">
          <p className="eyebrow flex items-center gap-3 text-blue">
            <span className="diamond" /> Two offices
          </p>
          <h2 id="offices-title" className="mt-5 text-[clamp(32px,4.2vw,52px)]">
            Built in Dhaka. Supported from London.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-2">
            Our developers, trainers and support staff work from Dhaka. The London office looks after clients and
            partners in the UK.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:gap-8">
            {offices.map((o) => (
              <address key={o.id} className="min-w-0 not-italic leading-relaxed [overflow-wrap:anywhere]">
                <p className="font-bangla text-lg text-blue">{bangla[o.countryCode]}</p>
                <h3 className="mt-1 text-lg">{o.city}</h3>
                <p className="mt-2 text-sm text-ink-2 sm:text-base">{o.address}</p>
                <a href={`tel:${o.phone.replace(/[^\d+]/g, "")}`} className="mt-2 block font-medium hover:text-blue">
                  {o.phone}
                </a>
              </address>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
