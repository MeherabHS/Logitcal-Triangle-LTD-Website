import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { contact } from "@/lib/site-data/brand";

/** Closing call to action, used on the homepage and inner pages (each can word it for its own topic). */
export default function Cta({
  title = "Tell us what still runs on paper.",
  text = "Send a few lines about your organisation and what you need. Our team in Dhaka will get back to you.",
  button = "Get a quote",
}: {
  title?: string;
  text?: string;
  button?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-blue text-white">
      <span
        aria-hidden
        className="cta-diamond absolute -right-10 top-1/2 hidden h-80 w-80 bg-yellow md:block"
      />
      <div className="wrap reveal relative py-16 sm:py-20">
        <h2 id="cta-title" className="max-w-2xl text-[clamp(32px,4.6vw,56px)]">
          {title}
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{text}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/contact" className="btn btn-yellow">
            {button} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a href={`tel:${contact.phoneBD.replace(/[^\d+]/g, "")}`} className="btn btn-ghost">
            Call {contact.phoneBD}
          </a>
        </div>
      </div>
    </section>
  );
}
