import type { MetadataRoute } from "next";
import { clientEnv } from "@/env/client";

export const revalidate = 86_400;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: clientEnv.NEXT_PUBLIC_SITE_URL,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1,
    },
  ];
}
