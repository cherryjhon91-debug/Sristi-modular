import type { NextConfig } from "next";

// Pages on the previous website, so old links and search results keep working.
const oldPages: Record<string, string> = {
  "index": "/",
  "about": "/about",
  "contact": "/contact",
  "gallery": "/projects",
  "clients": "/projects",
  "specifications": "/products/modular-office-workstations",
  "linear": "/products/modular-office-workstations",
  "pentagon": "/products/modular-office-workstations",
  "degree": "/products/modular-office-workstations",
  "modernwork": "/products/modular-office-workstations",
  "staff": "/products/modular-office-workstations",
  "training": "/products/modular-office-workstations",
  "managerial": "/products/modular-office-workstations",
  "executive": "/products/executive-office-furniture",
  "director": "/products/executive-office-furniture",
  "conference": "/products/conference-tables",
  "discussion": "/products/conference-tables",
  "reception": "/products/reception-furniture",
  "filling_storage": "/products/storage-and-filing-systems",
  "low_height": "/products/storage-and-filing-systems",
  "full_height": "/products/storage-and-filing-systems",
  "over_head": "/products/storage-and-filing-systems",
  "pedastal": "/products/storage-and-filing-systems",
  "lockers": "/products/storage-and-filing-systems",
  "cafeteria": "/products/modular-interiors",
  "chairs": "/products/customized-furniture-solutions",
  "cpu_stands": "/products/customized-furniture-solutions",
  "keyboard": "/products/customized-furniture-solutions"
};

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    imageSizes: [320],
    deviceSizes: [480, 768, 1080, 1440, 1920, 2400],
  },
  // Browsers that support AVIF get it in place of WebP, at around half the size.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/img/:file.webp", has: [{ type: "header" as const, key: "accept", value: "(.*)image/avif(.*)" }], destination: "/img/:file.avif" }],
      afterFiles: [],
      fallback: [],
    };
  },
  turbopack: { root: __dirname },
  async redirects() {
    return Object.entries(oldPages).map(([page, destination]) => ({ source: `/${page}.php`, destination, permanent: true }));
  },
  async headers() {
    return [
      {
        // File names change when a photo changes, so browsers can keep them for good.
        source: "/img/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
          { key: "Vary", value: "Accept" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default config;
