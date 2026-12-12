import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Logical Triangle Ltd",
    short_name: "LT Ltd",
    description: "ERP, training and mobile software, built in Dhaka since 2013.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0056B3",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
