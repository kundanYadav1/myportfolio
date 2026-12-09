import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/api";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/`, lastModified: new Date("2026-12-01"), changeFrequency: "monthly", priority: 1 }];
}
