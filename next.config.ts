import type { NextConfig } from "next";

// Fully static site: exported to ./out and served by Cloudflare as static assets.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
