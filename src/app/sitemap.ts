import type { MetadataRoute } from "next";
import { MODULES } from "@/lib/modules";

export const dynamic = "force-static";

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/modules`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/lab`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/progres`, changeFrequency: "yearly", priority: 0.5 },
  ];

  const moduleRoutes: MetadataRoute.Sitemap = MODULES.map((module) => ({
    url: `${BASE_URL}/modules/${module.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...moduleRoutes];
}
