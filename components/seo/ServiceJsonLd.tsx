import { jsonLd } from "@/lib/json-ld";
import { getServiceByHref } from "@/lib/site-data";
import { contact } from "@/lib/site-data/brand";

/** Service and BreadcrumbList structured data for one products-services page, linked to the site-wide Organization. */
export default function ServiceJsonLd({ href }: { href: string }) {
  const s = getServiceByHref(href);
  if (!s) throw new Error(`ServiceJsonLd: no service for ${href}`); // fail the build, not the page, on a typo
  const site = contact.website;
  const url = `${site}${s.href}`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.title,
        description: s.fullDescription,
        url,
        serviceType: s.title,
        provider: { "@id": `${site}/#organization` },
        areaServed: [
          { "@type": "Country", name: "Bangladesh" },
          { "@type": "Country", name: "United Kingdom" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site },
          { "@type": "ListItem", position: 2, name: "Products & services", item: `${site}/#services` },
          { "@type": "ListItem", position: 3, name: s.title, item: url },
        ],
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(graph)} />;
}
