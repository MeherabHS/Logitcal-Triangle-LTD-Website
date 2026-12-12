"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";

import { getNavServices } from "@/lib/site-data";
import { assets, brand } from "@/lib/site-data/brand";

const services = getNavServices();
const links = [
  { label: "Clients", href: "/portfolio-clients" },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile menu
  const [menu, setMenu] = useState(false); // services dropdown
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pointer = useRef(""); // how the last press on the services button happened: mouse, touch or pen

  useEffect(() => {
    setOpen(false);
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu && !open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, open]);

  // A tap or click anywhere outside the open services menu closes it
  useEffect(() => {
    if (!menu) return;
    const onDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [menu]);

  const inServices = pathname.startsWith("/products-services");
  const underline = (active: boolean) =>
    `relative py-2 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-yellow after:transition-transform after:origin-left ${
      active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow ${scrolled ? "shadow-[0_1px_0_var(--color-line)]" : ""}`}
    >
      <div className="wrap flex h-[76px] items-center justify-between gap-6 sm:h-[88px]">
        <Link href="/" aria-label={`${brand.companyName}, home`} className="flex-none">
          <Image src={assets.logo} alt="" width={252} height={199} priority className="h-14 w-auto sm:h-[68px]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 text-[15px] font-medium lg:flex">
          {/* Mouse: hovering opens and leaving closes, so a click while open keeps it open. Touch and keyboard
              (Enter/Space) toggle on press; touch devices fire no real hover, so a tap never opens-then-closes. */}
          <div
            ref={menuRef}
            className="relative"
            onPointerEnter={(e) => e.pointerType === "mouse" && setMenu(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setMenu(false)}
          >
            <button
              type="button"
              aria-expanded={menu}
              aria-controls="services-menu"
              onPointerDown={(e) => (pointer.current = e.pointerType)}
              onClick={(e) => {
                const byMouse = e.detail > 0 && pointer.current === "mouse";
                setMenu((m) => (byMouse ? true : !m));
              }}
              className={`flex items-center gap-1.5 ${underline(inServices)}`}
            >
              Products &amp; services
              <ChevronDown className={`h-4 w-4 transition-transform ${menu ? "rotate-180" : ""}`} aria-hidden />
            </button>
            <div
              id="services-menu"
              className={`absolute left-1/2 top-full w-[360px] -translate-x-1/2 pt-3 transition ${
                menu ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <ul className="rounded-lg border border-line bg-white p-2 shadow-[0_18px_50px_rgba(11,26,43,0.12)]">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={s.href}
                      className={`group flex items-center justify-between rounded-md px-4 py-3 hover:bg-paper ${
                        pathname === s.href ? "text-blue" : ""
                      }`}
                    >
                      {s.title}
                      <ArrowRight className="h-4 w-4 text-blue opacity-0 transition group-hover:opacity-100" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={underline(pathname === l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn btn-blue hidden sm:inline-flex">
            Get a quote <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-md border border-line lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-white lg:hidden">
          <div className="wrap max-h-[calc(100dvh-88px)] overflow-y-auto py-4">
            <p className="eyebrow pb-2 pt-2 text-ink-2">Products &amp; services</p>
            <ul className="border-b border-line pb-3">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={s.href} className="block py-2.5 text-[17px]">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="py-3">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-2.5 text-[17px] font-medium">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-blue w-full">
              Get a quote <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
