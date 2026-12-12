import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";

import { getFooterServices } from "@/lib/site-data";
import {
  assets,
  brand,
  colors,
  contact,
  offices,
} from "@/lib/site-data/brand";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const footerServices = getFooterServices();

  return (
    <footer
      role="contentinfo"
      className="relative overflow-hidden"
      style={{ backgroundColor: colors.darkBg }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,86,179,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,86,179,0.07) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div
          className="absolute"
          style={{
            top: "-120px",
            left: "-100px",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,86,179,0.18) 0%, transparent 70%)",
          }}
        />

        <div
          className="absolute"
          style={{
            bottom: "-80px",
            right: "-60px",
            width: "420px",
            height: "420px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,196,0,0.08) 0%, transparent 70%)",
          }}
        />

        <div
          className="absolute top-0 right-0 bottom-0"
          style={{
            width: "40%",
            background:
              "linear-gradient(135deg, transparent 0%, rgba(0,86,179,0.04) 50%, transparent 100%)",
          }}
        />

        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${colors.primary} 25%, ${colors.accent} 60%, transparent 100%)`,
          }}
        />

        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            backgroundPosition: "16px 16px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="mb-5 inline-block">
              <div
                className="flex items-center justify-center rounded-xl px-4 py-3"
                style={{
                  backgroundColor: colors.white,
                  boxShadow:
                    "0 2px 16px rgba(0,0,0,0.18), 0 1px 4px rgba(0,86,179,0.10)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  minWidth: "160px",
                }}
              >
                <Image
                  src={assets.logo}
                  alt={`${brand.companyName} — Trusted IT Solutions`}
                  width={150}
                  height={50}
                  className="object-contain"
                  style={{ maxHeight: "48px", width: "auto" }}
                />
              </div>
            </div>

            <p
              className="mb-5 text-sm leading-relaxed"
              style={{
                color: "rgba(234,244,255,0.65)",
                fontFamily: "var(--font-body)",
              }}
            >
              {brand.description}
            </p>

            <div className="mb-5 flex items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: "rgba(255,196,0,0.12)",
                  border: "1px solid rgba(255,196,0,0.25)",
                  color: colors.accent,
                  fontFamily: "var(--font-body)",
                }}
              >
                ✓ BASIS Member
              </span>
            </div>

            <div className="space-y-2.5">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2.5 text-sm transition-colors duration-200 hover:text-white"
                style={{
                  color: "rgba(234,244,255,0.65)",
                  fontFamily: "var(--font-body)",
                }}
              >
                <Mail size={13} style={{ color: colors.accent }} aria-hidden="true" />
                {contact.email}
              </a>

              <a
                href={`tel:${contact.phoneBD.replace(/[\s-]/g, "")}`}
                className="flex items-center gap-2.5 text-sm transition-colors duration-200 hover:text-white"
                style={{
                  color: "rgba(234,244,255,0.65)",
                  fontFamily: "var(--font-body)",
                }}
              >
                <Phone size={13} style={{ color: colors.accent }} aria-hidden="true" />
                {contact.phoneBD.replace("+880 ", "")}
              </a>
            </div>
          </div>

          <div>
            <h4
              className="mb-5 text-sm font-bold uppercase tracking-widest"
              style={{
                color: colors.accent,
                fontFamily: "var(--font-heading)",
              }}
            >
              Company
            </h4>

            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about-us" },
                { label: "Portfolio & Clients", href: "/portfolio-clients" },
                { label: "Contact Us", href: "/contact" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group flex items-center gap-1.5 text-sm transition-colors duration-200 hover:text-white"
                    style={{
                      color: "rgba(234,244,255,0.65)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    <span
                      className="h-1 w-1 flex-shrink-0 rounded-full transition-colors duration-200 group-hover:bg-[#FFC400]"
                      style={{ backgroundColor: "rgba(234,244,255,0.3)" }}
                      aria-hidden="true"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="mb-5 text-sm font-bold uppercase tracking-widest"
              style={{
                color: colors.accent,
                fontFamily: "var(--font-heading)",
              }}
            >
              Products &amp; Services
            </h4>

            <ul className="space-y-2.5">
              {footerServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="group flex items-center gap-1.5 text-sm transition-colors duration-200 hover:text-white"
                    style={{
                      color: "rgba(234,244,255,0.65)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    <span
                      className="h-1 w-1 flex-shrink-0 rounded-full transition-colors duration-200 group-hover:bg-[#FFC400]"
                      style={{ backgroundColor: "rgba(234,244,255,0.3)" }}
                      aria-hidden="true"
                    />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="mb-5 text-sm font-bold uppercase tracking-widest"
              style={{
                color: colors.accent,
                fontFamily: "var(--font-heading)",
              }}
            >
              Our Offices
            </h4>

            <div className="space-y-5">
              {offices.map((office) => (
                <div key={office.id} className="flex gap-3">
                  <MapPin
                    size={14}
                    className="mt-0.5 flex-shrink-0"
                    style={{ color: colors.accent }}
                    aria-hidden="true"
                  />

                  <div>
                    <p
                      className="flex items-center gap-1.5 text-sm font-semibold text-white"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      <span aria-hidden="true">{office.flag}</span>
                      {office.city}, {office.country}
                    </p>

                    <p
                      className="mt-0.5 text-xs leading-relaxed"
                      style={{
                        color: "rgba(234,244,255,0.55)",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {office.address}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="relative border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,86,179,0.06) 0%, transparent 50%, rgba(255,196,0,0.04) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
          <p
            className="text-center text-xs sm:text-left"
            style={{
              color: "rgba(234,244,255,0.4)",
              fontFamily: "var(--font-body)",
            }}
          >
            &copy; {currentYear} {brand.companyName}. All rights reserved.
            Registered in England &amp; Wales and Bangladesh.
          </p>

          <div className="flex items-center gap-4">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Cookie Policy", href: "/cookies" },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-xs transition-colors duration-200 hover:text-white"
                style={{
                  color: "rgba(234,244,255,0.4)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
