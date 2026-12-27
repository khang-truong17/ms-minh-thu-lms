import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Netlify Durable Cache drops url/w/q from /_next/image's cache key on Next 16.5.1,
  // serving one cached image for every URL. Assets in public/ are already compressed .webp.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
