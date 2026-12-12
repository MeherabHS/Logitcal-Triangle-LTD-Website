import { jsonLd } from "@/lib/json-ld";
import { getActiveServices } from "@/lib/site-data";
import { assets, brand, certifications, contact, offices, social } from "@/lib/site-data/brand";

// ISO country codes for schema.org (the office data uses "UK", the ISO code is GB)
const iso: Record<string, string> = { BD: "BD", UK: "GB" };

/** Organization and WebSite structured data for every page, as one linked @graph. */
export default function JsonLd() {
  const site = contact.website;
  const org = `${site}/#organization`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: brand.companyName,
        url: site,
        logo: { "@type": "ImageObject", url: `${site}${assets.logo}`, width: 252, height: 199 },
        image: `${site}${assets.ogImage}`,
        description: brand.description,
        foundingDate: String(brand.foundedYear),
        email: contact.email,
        telephone: contact.phoneBD,
        address: offices.map((o) => ({
          "@type": "PostalAddress",
          streetAddress: o.street,
          addressLocality: o.city,
          ...(o.postcode ? { postalCode: o.postcode } : {}),
          addressCountry: iso[o.countryCode],
        })),
        contactPoint: offices.map((o) => ({
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: o.phone.replace(/[^\d+]/g, ""),
          email: o.email,
          areaServed: iso[o.countryCode],
          availableLanguage: o.countryCode === "BD" ? ["en", "bn"] : ["en"],
        })),
        memberOf: certifications
          .filter((c) => c.name.startsWith("BASIS"))
          .map((c) => ({ "@type": "Organization", name: c.description })),
        makesOffer: getActiveServices().map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, url: `${site}${s.href}` },
        })),
        sameAs: Object.values(social),
      },
      {
        "@type": "WebSite",
        "@id": `${site}/#website`,
        name: brand.companyName,
        url: site,
        inLanguage: "en-GB",
        publisher: { "@id": org },
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(graph)} />;
}
