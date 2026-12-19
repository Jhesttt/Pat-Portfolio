import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 75 is the default. 90 is for the hero portrait: at 75 its smooth studio backdrop and skin tones showed artifacts.
  images: {
    qualities: [75, 90],
  },
  // Static-first site: no Cache Components or Partial Prefetching (the template enables them by default).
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
