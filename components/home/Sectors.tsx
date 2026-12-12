import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getClientsBySector, type Client } from "@/lib/site-data";

const groups: { title: string; line: string; sectors: Client["sector"][] }[] = [
  { title: "Government", line: "Ministries, departments and public agencies", sectors: ["Government"] },
  { title: "Health", line: "Health services, hospitals and family planning", sectors: ["Healthcare"] },
  { title: "Development", line: "NGOs and international donors", sectors: ["NGO"] },
  { title: "Education", line: "Universities in Bangladesh and abroad", sectors: ["Education"] },
  { title: "Business", line: "Manufacturers, insurers and service firms", sectors: ["Corporate", "Finance", "Technology", "Apparel"] },
];

export default function Sectors() {
  return (
    <section aria-labelledby="sectors-title" className="border-t border-line bg-paper py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow flex items-center gap-3 text-blue">
              <span className="diamond" /> Who we work with
            </p>
            <h2 id="sectors-title" className="mt-5 max-w-4xl text-[clamp(32px,4.2vw,52px)]">
              Ministries, NGOs, hospitals and factories.
            </h2>
          </div>
          <Link href="/portfolio-clients" className="link inline-flex items-center gap-2 font-semibold text-blue">
            See our clients <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line lg:grid-cols-5">
          {groups.map((g) => {
            const names = g.sectors.flatMap((s) => getClientsBySector(s)).map((c) => c.name);
            return (
              <article key={g.title} className="reveal group row-span-3 grid grid-rows-subgrid gap-0 bg-white p-4 transition-colors hover:bg-paper last:col-span-2 sm:p-6 lg:last:col-span-1">
                <h3 className="text-lg sm:text-xl">{g.title}</h3>
                <p className="mt-2 pb-4 text-[13px] leading-relaxed text-ink-2 sm:pb-5 sm:text-sm">{g.line}</p>
                <ul className="gap-x-6 space-y-2 border-t border-line pt-4 text-sm leading-snug group-last:columns-2 sm:pt-5 sm:text-[15px] lg:group-last:columns-1">
                  {names.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
