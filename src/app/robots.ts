import type { MetadataRoute } from "next";

// Demo only: block all crawlers. Change at launch together with the robots metadata in src/app/layout.tsx.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
