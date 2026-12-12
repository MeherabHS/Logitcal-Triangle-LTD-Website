import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Logical Triangle Ltd",
    short_name: "LT Ltd",
    description: "Innovative IT Solutions. Global Standards. Business Impact.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0056B3",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
