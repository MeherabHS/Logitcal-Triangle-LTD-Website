import type { NextConfig } from "next";

/* ============================================================
   ENVIRONMENT-AWARE CSP
   - Production: 'unsafe-eval' REMOVED (no user code or runtime
     dependency requires it; Next.js 16 production bundles do not
     use eval).
   - Development: 'unsafe-eval' retained for HMR / Fast Refresh.
   - img-src: tightened to 'self' data: blob: (all images are
     local static assets; blanket https: wildcard removed).
   ============================================================ */

const isDev = process.env.NODE_ENV !== "production";

const scriptSrc = isDev
  ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
  : "script-src 'self' 'unsafe-inline'";

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-XSS-Protection",
    value: "0",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), fullscreen=(self)",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      scriptSrc,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob:",
      "connect-src 'self' https://logicaltriangle.com",
      "frame-ancestors 'self'",
      "form-action 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  /* ============================================================
     STANDALONE OUTPUT FOR DOCKER
     ============================================================ */

  output: "standalone",

  /* ============================================================
     REACT SETTINGS
     ============================================================ */

  reactStrictMode: true,

  poweredByHeader: false,

  compress: true,

  /* ============================================================
     SECURITY HEADERS
     ============================================================ */

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },

  /* ============================================================
     IMAGE OPTIMIZATION
     ============================================================ */

  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
