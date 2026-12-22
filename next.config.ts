import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: { qualities: [75, 90] },
  experimental: {
    // Vercel keeps .next/cache between deploys, and a cached Turbopack build once
    // shipped an outdated globals.css. The site is small, so always compile fresh.
    turbopackFileSystemCacheForBuild: false,
  },
};

export default nextConfig;
