import type { MetadataRoute } from "next";
import { getActiveServices } from "@/lib/site-data";
import { contact } from "@/lib/site-data/brand";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about-us", "/portfolio-clients", "/contact"];
  const services = getActiveServices().map((s) => s.href);
  return [...pages, ...services].map((path) => ({
    url: `${contact.website}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
