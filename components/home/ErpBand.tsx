import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const modules = [
  "HR & payroll",
  "Financial accounts",
  "Purchase",
  "Inventory",
  "Commercial",
  "Production",
  "Sales",
];

export default function ErpBand() {
  return (
    <section aria-labelledby="erp-title" className="py-16 sm:py-20">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="zoom reveal relative aspect-[4/3] overflow-hidden rounded-[10px]">
          <Image
            src="/photos/front-desk.jpg"
            alt="A front-desk officer working at a computer while a visitor waits"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="reveal">
          <p className="eyebrow flex items-center gap-3 text-blue">
            <span className="diamond" /> Our main product
          </p>
          <h2 id="erp-title" className="mt-5 text-[clamp(32px,4.2vw,52px)]">
            One ERP for the whole office.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
            Our ERP puts payroll, accounts, purchasing, stock, production and sales into one system, so a figure entered
            once shows up everywhere it is needed. It runs in garment factories, hospitals, schools and head offices.
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
            {modules.map((m, i) => (
              <li key={m} className="bg-white px-4 py-4">
                <span className="block text-xs font-medium text-ink-2">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-1 block font-medium leading-snug">{m}</span>
              </li>
            ))}
            <li className="flex items-center bg-blue px-4 py-4 text-sm font-medium leading-snug text-white">
              All in one system
            </li>
          </ul>

          <p className="mt-6 flex items-start gap-3 text-ink-2">
            <span className="diamond mt-2" />
            Tested and verified by the Institute of Information Technology, University of Dhaka.
          </p>

          <Link href="/products-services/complete-erp-software" className="btn btn-blue mt-8">
            Explore the ERP <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
