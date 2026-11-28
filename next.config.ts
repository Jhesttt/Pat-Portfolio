import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
