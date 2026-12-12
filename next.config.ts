import type { NextConfig } from "next";

// A fully static site: `next build` writes plain files to out/, served by nginx (deploy/nginx/logicaltriangle.conf).
// Security headers, rate limiting and the contact form live in nginx; nothing runs on a Node.js server.
const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  // No image server in a static export; photos are pre-sized in public/photos.
  images: { unoptimized: true },
};

export default nextConfig;
