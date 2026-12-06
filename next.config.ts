import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Site photography is served locally from public/images (see app/data/images.ts
    // and the optimize-image skill). No remote image hosts are allowed.
    localPatterns: [
      {
        pathname: "/images/**",
        search: "",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
