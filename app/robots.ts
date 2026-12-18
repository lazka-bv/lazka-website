import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// This branch is a design concept: keep it out of search engines.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
