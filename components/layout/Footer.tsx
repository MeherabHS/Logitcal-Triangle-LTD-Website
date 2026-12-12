import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";

import Logo from "@/components/brand/Logo";
import Mark from "@/components/brand/Mark";
import { getFooterServices } from "@/lib/site-data";
import { brand, certifications, contact, offices } from "@/lib/site-data/brand";

const company = [
  { label: "About us", href: "/about-us" },
  { label: "Clients", href: "/portfolio-clients" },
  { label: "Contact", href: "/contact" },
];
const legal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
];
const bangla: Record<string, string> = { BD: "ঢাকা", UK: "লন্ডন" };
const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;
const credentials = [
  ...certifications.filter((c) => c.name.startsWith("BASIS")).map((c) => `${c.name}: ${c.description}`),
  "ERP tested by IIT, University of Dhaka",
];

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-navy text-white/70">
      {/* The mark, very faint, bleeding off the bottom-right corner */}
      <Mark className="pointer-events-none absolute -bottom-28 -right-24 w-[520px] opacity-[0.045] [filter:brightness(0)_invert(1)]" />

      <div className="wrap relative">
        <div className="flex flex-col gap-10 border-b border-white/10 py-14 md:flex-row md:items-end md:justify-between">
          <Link href="/" aria-label={`${brand.companyName}, home`} className="inline-block w-max">
            <Logo className="h-24 w-auto text-white sm:h-28" title="" />
          </Link>
          <div className="md:max-w-md md:text-right">
            <p className="font-[family-name:var(--font-heading)] text-2xl font-semibold leading-snug tracking-tight text-white sm:text-[28px]">
              Business software, built in Dhaka since {brand.foundedYear}.
            </p>
            <Link href="/contact" className="btn btn-yellow mt-6">
              Start a project <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-[1.1fr_0.9fr_1.8fr] lg:gap-10">
          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="eyebrow text-white">
              Products &amp; services
            </h2>
            <ul className="mt-5 space-y-3">
              {getFooterServices().map((s) => (
                <li key={s.id}>
                  <Link href={s.href} className="link hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <nav aria-labelledby="footer-company">
              <h2 id="footer-company" className="eyebrow text-white">
                Company
              </h2>
              <ul className="mt-5 space-y-3">
                {company.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <ul className="mt-10 space-y-3 text-[13px] sm:text-sm">
              {credentials.map((c) => (
                <li key={c} className="flex gap-3">
                  <span className="diamond mt-1.5" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 grid grid-cols-2 gap-x-6 gap-y-10 lg:col-span-1">
            {offices.map((o) => (
              <address key={o.id} className="min-w-0 not-italic leading-relaxed [overflow-wrap:anywhere]">
                <p className="font-bangla text-lg text-yellow">{bangla[o.countryCode]}</p>
                <h2 className="mt-1 font-semibold text-white">{o.label}</h2>
                <p className="mt-2 text-sm sm:text-base">{o.address}</p>
                <a href={tel(o.phone)} className="link mt-3 inline-block text-white">
                  {o.phone}
                </a>
                <br />
                <a href={`mailto:${o.email}`} className="link inline-block text-sm hover:text-white sm:text-base">
                  {/* <wbr>: on narrow columns the address breaks after the @, never mid-domain */}
                  {o.email.split("@")[0]}@<wbr />
                  {o.email.split("@")[1]}
                </a>
              </address>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="wrap flex flex-col gap-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {brand.companyName}.{" "}
            <a href={`mailto:${contact.email}`} className="link hover:text-white">
              {contact.email}
            </a>
          </p>
          <div className="flex items-center gap-6">
            <ul className="flex gap-6">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a href="#" className="group inline-flex items-center gap-1.5 text-white" aria-label="Back to top">
              Top <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
