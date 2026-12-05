import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Runs on Cloudflare Workers via OpenNext. Content is fetched live from the CMS API (see lib/cms.ts).
const nextConfig: NextConfig = {
  images: { unoptimized: true },
};

initOpenNextCloudflareForDev();

export default nextConfig;
