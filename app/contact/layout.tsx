import type { ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — Logical Triangle Ltd",
  description:
    "Get in touch with Logical Triangle Ltd. Offices in Dhaka, Bangladesh and London, UK. Contact us for custom software, ERP, healthcare IT and digital solutions.",
};

// ISR: Revalidate every hour (applies to static parts of the layout)
export const revalidate = 3600;

export default function ContactLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
