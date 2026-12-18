import type { MetadataRoute } from "next";

// Demo only: block all crawlers. Change at launch together with src/proxy.ts and the layout robots metadata.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
