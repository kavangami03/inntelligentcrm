import type { NextConfig } from "next";

/** Safe defaults for a marketing site. Add a Content-Security-Policy once third-party scripts are known. */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

/** Addresses of the old website that have a new home. Both forms, with and without the last slash. */
const moved = [
  { source: "/smart{/}?", destination: "/features/", statusCode: 301 as const },
  { source: "/contact-us{/}?", destination: "/contact/", statusCode: 301 as const },
];

const nextConfig: NextConfig = {
  // The old website used addresses that end in a slash, and so do the canonical addresses
  trailingSlash: true,
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    // AVIF first (~20–30% smaller), WebP fallback. Photo quality 75–85 (kavan-performance budget).
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  experimental: {
    // Tree-shake barrel imports so only the icons / animation exports you use ship.
    optimizePackageImports: ["lucide-react", "motion", "gsap"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return moved;
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
