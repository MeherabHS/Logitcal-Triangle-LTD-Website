import type { MetadataRoute } from "next";
import { contact } from "@/lib/site-data/brand";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${contact.website}/sitemap.xml`,
  };
}
