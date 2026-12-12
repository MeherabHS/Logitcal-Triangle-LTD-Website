import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Quiet header for the legal pages: breadcrumb, title and the date the text was last changed. */
export default function LegalHeader({ title, updated }: { title: string; updated: string }) {
  return (
    <section className="border-b border-line bg-paper">
      <div className="wrap py-14 sm:py-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-ink-2">
            <li>
              <Link href="/" className="link">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              <span aria-current="page" className="text-ink">
                {title}
              </span>
            </li>
          </ol>
        </nav>
        <p className="eyebrow mt-8 flex items-center gap-3 text-blue">
          <span className="diamond" /> Legal
        </p>
        <h1 className="mt-5 text-[clamp(36px,5vw,56px)]">{title}</h1>
        <p className="mt-4 text-ink-2">Last updated: {updated}</p>
      </div>
    </section>
  );
}
