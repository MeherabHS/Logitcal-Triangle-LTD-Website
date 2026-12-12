"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";

import { getNavServices } from "@/lib/site-data";
import {
  assets,
  brand,
  colors,
  shadows,
} from "@/lib/site-data/brand";

/* ============================================================
   PRODUCTS & SERVICES DROPDOWN DATA
   ============================================================ */

const productServiceItems = getNavServices().map((service) => ({
  title: service.title,
  href: service.href,
}));

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Products & Services",
    href: "/#services",
    dropdown: productServiceItems,
  },
  { label: "Portfolio / Clients", href: "/portfolio-clients" },
  { label: "Contact Us", href: "/contact" },
];

/* ============================================================
   ACTIVE ROUTE HELPER
   ============================================================ */

function isActiveRoute(pathname: string, href: string, hasDropdown?: boolean) {
  if (href === "/") return pathname === "/";

  if (hasDropdown) {
    return pathname.startsWith("/products-services");
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

/* ============================================================
   DROPDOWN PANEL
   ============================================================ */

function ProductsDropdown({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="absolute left-0 top-full z-50 mt-0 w-72"
      role="region"
      aria-label="Products and Services menu"
    >
      <div
        className="mt-1 overflow-hidden rounded-xl"
        style={{
          backgroundColor: colors.white,
          boxShadow:
            "0 12px 40px rgba(11,31,51,0.12), 0 2px 8px rgba(0,86,179,0.06)",
          border: "1px solid rgba(0,86,179,0.08)",
        }}
      >
        <div className="py-2">
          {productServiceItems.map(({ title, href }) => (
            <Link
              key={title}
              href={href}
              className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium transition-colors duration-150 hover:bg-[#EAF4FF] hover:text-[#0056B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{
                color: colors.textSecondary,
                fontFamily: "var(--font-body)",
              }}
              onClick={onClose}
            >
              <span
                className="h-1.5 w-1.5 flex-shrink-0 rounded-full"
                style={{ backgroundColor: colors.primary }}
                aria-hidden="true"
              />
              {title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   NAVBAR
   ============================================================ */

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimer.current !== null) clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (dropdownOpen) setDropdownOpen(false);
        if (mobileOpen) setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dropdownOpen, mobileOpen]);

  const handleMouseEnter = () => {
    if (closeTimer.current !== null) clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    if (closeTimer.current !== null) clearTimeout(closeTimer.current);

    closeTimer.current = setTimeout(() => {
      setDropdownOpen(false);
      closeTimer.current = null;
    }, 120);
  };

  const handleDropdownKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
      e.preventDefault();
      setDropdownOpen((prev) => !prev);
    } else if (e.key === "Escape") {
      setDropdownOpen(false);
    }
  };

  const closeAll = () => {
    setDropdownOpen(false);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        ref={navRef}
        role="banner"
        className="fixed left-0 right-0 top-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: colors.white,
          boxShadow: scrolled
            ? shadows.navbar
            : "0 1px 0 rgba(0,86,179,0.08)",
        }}
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between lg:h-[68px]">
            {/* Logo */}
            <Link
              href="/"
              className="flex flex-shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2"
              style={{
                outlineColor: colors.accent,
              }}
              aria-label={`${brand.companyName} — Home`}
              onClick={closeAll}
            >
              <Image
                src={assets.logo}
                alt={brand.companyName}
                width={120}
                height={40}
                priority
                className="object-contain"
                style={{
                  maxHeight: "40px",
                  width: "auto",
                }}
              />
            </Link>

            {/* Desktop nav */}
            <nav
              role="navigation"
              aria-label="Main navigation"
              className="hidden items-center gap-0.5 lg:flex"
            >
              {navLinks.map((link) => {
                const hasDropdown = !!link.dropdown;
                const dropdownActive = hasDropdown && dropdownOpen;
                const activeRoute = isActiveRoute(
                  pathname,
                  link.href,
                  hasDropdown,
                );

                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() =>
                      hasDropdown ? handleMouseEnter() : undefined
                    }
                    onMouseLeave={() =>
                      hasDropdown ? handleMouseLeave() : undefined
                    }
                  >
                    <Link
                      href={link.href}
                      className="relative flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2"
                      style={{
                        fontFamily: "var(--font-body)",
                        color:
                          activeRoute || dropdownActive
                            ? colors.primary
                            : colors.darkBgAlt,
                        backgroundColor: dropdownActive
                          ? colors.primarySoft
                          : "transparent",
                      }}
                      aria-expanded={hasDropdown ? dropdownActive : undefined}
                      aria-haspopup={hasDropdown ? "true" : undefined}
                      onKeyDown={hasDropdown ? handleDropdownKeyDown : undefined}
                      onClick={closeAll}
                    >
                      {link.label}

                      {hasDropdown && (
                        <ChevronDown
                          size={13}
                          className={`transition-transform duration-200 ${
                            dropdownActive ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      )}

                      {activeRoute && (
                        <span
                          className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full"
                          style={{
                            backgroundColor: colors.accent,
                          }}
                          aria-hidden="true"
                        />
                      )}
                    </Link>

                    {dropdownActive && hasDropdown && (
                      <ProductsDropdown onClose={closeAll} />
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden items-center gap-3 lg:flex">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
                style={{
                  backgroundColor: colors.primary,
                  color: colors.white,
                  fontFamily: "var(--font-heading)",
                  boxShadow: shadows.primaryButton,
                }}
              >
                Get A Quote
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="cursor-pointer rounded-md p-2 transition-colors duration-200 hover:bg-[#EAF4FF] focus-visible:outline-none focus-visible:ring-2 lg:hidden"
              style={{
                color: colors.darkBgAlt,
              }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              {mobileOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Bottom accent */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[2px]"
          style={{
            background: scrolled
              ? `linear-gradient(90deg, transparent, ${colors.primary} 30%, ${colors.accent} 70%, transparent)`
              : "transparent",
            transition: "background 0.3s ease",
          }}
          aria-hidden="true"
        />
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 lg:hidden"
          style={{ top: "64px" }}
        >
          <div
            className="absolute inset-0 bg-black/20"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          <nav
            className="relative h-full overflow-y-auto bg-white pb-24 shadow-xl"
            style={{
              maxHeight: "calc(100vh - 64px)",
            }}
          >
            <div className="space-y-0.5 px-4 py-3">
              {navLinks.map((link) => {
                const hasChildren = !!link.dropdown;
                const activeRoute = isActiveRoute(
                  pathname,
                  link.href,
                  hasChildren,
                );

                return (
                  <div key={link.label}>
                    {hasChildren ? (
                      <>
                        <Link
                          href={link.href}
                          className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold transition-colors duration-200 hover:bg-[#EAF4FF]"
                          style={{
                            fontFamily: "var(--font-body)",
                            color:
                              activeRoute || mobileExpanded
                                ? colors.primary
                                : colors.darkBgAlt,
                            backgroundColor:
                              activeRoute || mobileExpanded
                                ? colors.primarySoft
                                : "transparent",
                          }}
                          onClick={closeAll}
                        >
                          <span className="relative">
                            {link.label}
                            {activeRoute && (
                              <span
                                className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full"
                                style={{
                                  backgroundColor: colors.accent,
                                }}
                                aria-hidden="true"
                              />
                            )}
                          </span>

                          <ChevronDown
                            size={15}
                            className={`transition-transform duration-200 ${
                              mobileExpanded ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </Link>

                        <button
                          className="w-full px-4 py-2 text-left text-xs font-semibold"
                          style={{
                            color: colors.primary,
                            fontFamily: "var(--font-body)",
                          }}
                          onClick={() => setMobileExpanded(!mobileExpanded)}
                          aria-expanded={mobileExpanded}
                        >
                          {mobileExpanded
                            ? "Hide service links"
                            : "Show service links"}
                        </button>

                        {mobileExpanded && link.dropdown && (
                          <div
                            className="mb-1 ml-4 mt-1 space-y-0.5 border-l-2 pl-3"
                            style={{
                              borderColor: colors.primarySoft,
                            }}
                          >
                            {link.dropdown.map((child) => (
                              <Link
                                key={child.title}
                                href={child.href}
                                className="block rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-150 hover:bg-[#EAF4FF] hover:text-[#0056B3]"
                                style={{
                                  color: colors.textSecondary,
                                  fontFamily: "var(--font-body)",
                                }}
                                onClick={closeAll}
                              >
                                {child.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        href={link.href}
                        className="block rounded-lg px-4 py-3 text-sm font-semibold transition-colors duration-200 hover:bg-[#EAF4FF] hover:text-[#0056B3]"
                        style={{
                          color: activeRoute
                            ? colors.primary
                            : colors.darkBgAlt,
                          backgroundColor: activeRoute
                            ? colors.primarySoft
                            : "transparent",
                          fontFamily: "var(--font-body)",
                        }}
                        onClick={closeAll}
                      >
                        <span className="relative">
                          {link.label}
                          {activeRoute && (
                            <span
                              className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full"
                              style={{
                                backgroundColor: colors.accent,
                              }}
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="space-y-3 border-t border-gray-100 px-4 pt-4">
              <Link
                href="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-bold text-white transition-all duration-200"
                style={{
                  backgroundColor: colors.primary,
                  fontFamily: "var(--font-heading)",
                  boxShadow: shadows.primaryButton,
                }}
                onClick={closeAll}
              >
                Get A Quote
                <ArrowRight size={15} aria-hidden="true" />
              </Link>

              <p
                className="text-center text-xs"
                style={{
                  color: colors.textMuted,
                  fontFamily: "var(--font-body)",
                }}
              >
                UK &amp; Bangladesh offices · Global delivery
              </p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
