import type { MetadataRoute } from "next";

import { clientEnv } from "@/env/client";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      disallow: [],
      userAgent: "*",
    },
    sitemap: `${clientEnv.NEXT_PUBLIC_SITE_URL}/sitemap.xml`,
  };
}
