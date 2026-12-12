import type { Metadata } from "next";

import Hero from "@/components/home/Hero";
import ClientStrip from "@/components/home/ClientStrip";
import Services from "@/components/home/Services";
import ErpBand from "@/components/home/ErpBand";
import Sectors from "@/components/home/Sectors";
import Offices from "@/components/home/Offices";
import Cta from "@/components/home/Cta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <ClientStrip />
      <Services />
      <ErpBand />
      <Sectors />
      <Offices />
      <Cta />
    </main>
  );
}
