import type { NextConfig } from "next";

// Fully client-side prototype: no server data, so Cache Components is off
// (see docs/DECISIONS.md). Every route prerenders to static HTML.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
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
