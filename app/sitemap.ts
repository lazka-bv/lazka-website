import type { MetadataRoute } from "next";
import { projects, services } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/diensten",
    ...services.map((s) => `/diensten/${s.slug}`),
    "/werkwijze",
    "/projecten",
    ...projects.map((p) => `/projecten/${p.slug}`),
    "/over-ons",
    "/contact",
    "/privacy",
  ];
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/privacy" ? 0.2 : 0.7,
  }));
}
