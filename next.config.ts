import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Demo builds sit behind the Basic Auth gate in src/proxy.ts. The image optimizer fetches the source image
  // without the visitor's credentials and gets 401, so a password-protected demo serves images as-is.
  images: { unoptimized: Boolean(process.env.DEMO_PASSWORD) },
};

export default nextConfig;
