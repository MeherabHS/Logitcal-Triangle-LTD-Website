import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import WaterFill from "./WaterFill";
import { getNavServices } from "@/lib/site-data";

/** Shared body of the 404 and error pages. No hooks, so the server not-found page and the client error boundary both use it. */
export default function ErrorView({
  code,
  title,
  body,
  actions,
}: {
  code: string;
  title: string;
  body: string;
  actions: ReactNode;
}) {
  const popular = [
    ...getNavServices().slice(0, 3).map((s) => ({ href: s.href, label: s.shortTitle })),
    { href: "/portfolio-clients", label: "Clients" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <main id="main-content" className="bg-paper">
      <section className="wrap grid items-center gap-10 py-20 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <WaterFill text={code} label={`Error ${code}`} />
        <div>
          <p className="eyebrow flex items-center gap-3 text-blue">
            <span className="diamond" /> Error {code}
          </p>
          <h1 className="mt-5 text-[clamp(34px,4.2vw,56px)]">{title}</h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-ink-2">{body}</p>
          <div className="mt-8 flex flex-wrap gap-4">{actions}</div>
          <nav aria-label="Popular pages" className="mt-12 border-t border-line pt-6">
            <p className="eyebrow text-ink-2">Popular pages</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {popular.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="link inline-flex min-h-11 items-center gap-1.5 font-semibold">
                    {p.label} <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </main>
  );
}
