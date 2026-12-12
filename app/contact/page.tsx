import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";

import ContactForm from "@/components/contact/ContactForm";
import { getActiveServices } from "@/lib/site-data";
import { contact, offices } from "@/lib/site-data/brand";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Talk to Logical Triangle about ERP, training software, mobile apps or IT training. Offices in Kazipara, Dhaka and Whitechapel, London.",
  alternates: { canonical: "/contact" },
};

const bangla: Record<string, string> = { BD: "ঢাকা", UK: "লন্ডন" };
const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;

const steps = [
  "Someone from our Dhaka team reads your message.",
  "We reply with questions, or a time to talk.",
  "If we are a good fit, we send a written proposal.",
];

export default function ContactPage() {
  return (
    <main id="main-content">
      <section className="bg-paper">
        <div className="wrap py-16 sm:py-20">
          <p className="eyebrow flex items-center gap-3 text-blue">
            <span className="diamond" /> Contact
          </p>
          <h1 className="mt-5 max-w-3xl text-[clamp(40px,5.6vw,68px)] leading-[1.02]">Tell us about your project.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
            A few lines is enough: what your organisation does and what you want the software to handle. Or call us,
            if you would rather talk.
          </p>
        </div>
      </section>

      <section className="wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div className="relative rounded-[10px] border border-line bg-white p-6 shadow-[0_24px_60px_-30px_rgba(11,26,43,0.25)] sm:p-10">
          <ContactForm services={getActiveServices().map((s) => s.title)} />
        </div>

        <aside className="space-y-12">
          <div>
            <h2 className="text-2xl">Reach us directly</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={`mailto:${contact.email}`} className="link inline-flex items-center gap-3 font-medium">
                  <Mail className="h-4 w-4 text-blue" aria-hidden /> {contact.email}
                </a>
              </li>
              <li>
                <a href={tel(contact.phoneBD)} className="link inline-flex items-center gap-3 font-medium">
                  <Phone className="h-4 w-4 text-blue" aria-hidden /> {contact.phoneBD}
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-6 border-t border-line pt-10 sm:gap-8">
            {offices.map((o) => (
              <address key={o.id} className="min-w-0 not-italic leading-relaxed [overflow-wrap:anywhere]">
                <p className="font-bangla text-lg text-blue">{bangla[o.countryCode]}</p>
                <h3 className="mt-1 text-lg">{o.label}</h3>
                <p className="mt-2 text-sm text-ink-2 sm:text-base">{o.address}</p>
                <a href={tel(o.phone)} className="link mt-2 inline-block font-medium">
                  {o.phone}
                </a>
                <br />
                <a href={`mailto:${o.email}`} className="link inline-block text-ink-2">
                  {o.email}
                </a>
              </address>
            ))}
          </div>

          <div className="border-t border-line pt-10">
            <h2 className="text-2xl">What happens next</h2>
            <ol className="mt-6 space-y-5">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-yellow text-sm font-semibold">
                    {i + 1}
                  </span>
                  <span className="pt-1 leading-relaxed">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </section>
    </main>
  );
}
