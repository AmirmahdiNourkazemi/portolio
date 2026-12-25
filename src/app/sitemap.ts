import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          en: SITE_URL,
          fa: `${SITE_URL}/fa`,
        },
      },
    },
    {
      url: `${SITE_URL}/fa`,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          en: SITE_URL,
          fa: `${SITE_URL}/fa`,
        },
      },
    },
  ];
}
