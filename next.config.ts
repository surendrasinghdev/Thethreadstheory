import type { NextConfig } from "next";

// GITHUB_PAGES=true builds a plain static site for the preview link.
// Without it, this stays a normal Next.js app.
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? "/Thethreadstheory" : "";

const nextConfig: NextConfig = {
  images: { qualities: [75, 90] },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(pages && {
    output: "export" as const,
    basePath,
    trailingSlash: true,
    images: { loader: "custom" as const, loaderFile: "./src/lib/static-image.ts" },
  }),
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
