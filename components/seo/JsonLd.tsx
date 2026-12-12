import { brand, contact, offices } from "@/lib/site-data/brand";

export default function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.companyName,
    alternateName: brand.shortName,
    url: contact.website,
    logo: `${contact.website}/company_logo.png`,
    description: brand.description,
    foundingDate: String(brand.foundedYear),
    email: contact.email,
    telephone: contact.phoneBD,
    sameAs: [
      "https://linkedin.com/company/logical-triangle-ltd",
      "https://facebook.com/logicaltriangle",
      "https://twitter.com/logicaltriangle",
    ],
    address: offices.map((office) => ({
      "@type": "PostalAddress",
      addressLocality: office.city,
      addressCountry: office.country,
      streetAddress: office.address,
    })),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: brand.companyName,
    url: contact.website,
    description: brand.description,
    publisher: {
      "@type": "Organization",
      name: brand.companyName,
      logo: {
        "@type": "ImageObject",
        url: `${contact.website}/company_logo.png`,
      },
    },
  };

  const schemas = [organizationSchema, websiteSchema];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schemas),
      }}
    />
  );
}
