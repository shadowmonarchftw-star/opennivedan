import type { MetadataRoute } from "next";
import { getAllProcedures } from "@/lib/procedures";

export const dynamic = "force-static";

const BASE_URL = "https://opennivedan.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const procedures = getAllProcedures();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date("2026-12-22"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/custom`,
      lastModified: new Date("2026-12-22"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/tools`,
      lastModified: new Date("2026-12-22"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const procedureRoutes: MetadataRoute.Sitemap = procedures.map((proc) => ({
    url: `${BASE_URL}/procedure/${proc.slug}`,
    lastModified: new Date(proc.lastVerified || "2026-12-22"),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...procedureRoutes];
}
