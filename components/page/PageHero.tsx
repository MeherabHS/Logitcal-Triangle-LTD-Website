import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

/**
 * Hero for inner pages: the homepage's blue panel and photo, a little shorter, with a breadcrumb.
 * The last breadcrumb item is the current page and is not a link.
 */
export default function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  actions,
  note,
  image,
  imageAlt,
  caption,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  lead: string;
  actions?: ReactNode;
  note?: ReactNode;
  image: string;
  imageAlt: string;
  caption?: string;
}) {
  return (
    <section className="grid lg:min-h-[540px] lg:grid-cols-[56fr_44fr]">
      <div className="edge-l relative overflow-hidden bg-blue py-12 pr-[var(--gutter)] text-white sm:py-16 lg:py-20 lg:pr-16">
        <div className="relative max-w-[640px]">
          <nav aria-label="Breadcrumb" className="rise">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
                  {c.href ? (
                    <Link href={c.href} className="link hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow rise mt-8 text-yellow" style={{ ["--d" as string]: "60ms" }}>
            {eyebrow}
          </p>
          <h1 className="rise mt-5 text-[clamp(38px,5.4vw,64px)] leading-[1.03]" style={{ ["--d" as string]: "120ms" }}>
            {title}
          </h1>
          <p
            className="rise mt-6 max-w-[560px] text-lg leading-relaxed text-white/85"
            style={{ ["--d" as string]: "180ms" }}
          >
            {lead}
          </p>
          {actions && (
            <div className="rise mt-9 flex flex-wrap gap-4" style={{ ["--d" as string]: "240ms" }}>
              {actions}
            </div>
          )}
          {note && (
            <p className="rise mt-8 flex items-start gap-3 text-sm text-white/80" style={{ ["--d" as string]: "300ms" }}>
              <span className="diamond mt-1.5" aria-hidden />
              {note}
            </p>
          )}
        </div>
      </div>

      <div className="relative min-h-[280px] sm:min-h-[380px]">
        <div className="absolute inset-0 overflow-hidden">
          <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 44vw, 100vw" className="hero-photo object-cover" />
        </div>
        <span
          aria-hidden
          className="absolute left-[var(--gutter)] top-0 h-10 w-10 -translate-y-1/2 rotate-45 bg-yellow lg:left-0 lg:top-20 lg:h-14 lg:w-14 lg:-translate-x-1/2"
        />
        {caption && (
          <p className="absolute bottom-5 left-[var(--gutter)] text-[13px] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.6)] lg:left-12">
            {caption}
          </p>
        )}
      </div>
    </section>
  );
}
