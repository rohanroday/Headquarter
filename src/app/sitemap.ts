import type { MetadataRoute } from "next";
import { eventPath, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: "2026-12-22", changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}${eventPath}`, lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.8 },
  ];
}
