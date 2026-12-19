import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    background_color: "#000000",
    categories: ["entertainment"],
    description: siteConfig.meta.description,
    dir: "ltr",
    display: "standalone",
    icons: [
      {
        purpose: "any",
        sizes: "192x192",
        src: "/icons/manifest-icon-192.maskable.png",
        type: "image/png",
      },
      {
        purpose: "maskable",
        sizes: "192x192",
        src: "/icons/manifest-icon-192.maskable.png",
        type: "image/png",
      },
      {
        purpose: "any",
        sizes: "512x512",
        src: "/icons/manifest-icon-512.maskable.png",
        type: "image/png",
      },
      {
        purpose: "maskable",
        sizes: "512x512",
        src: "/icons/manifest-icon-512.maskable.png",
        type: "image/png",
      },
    ],
    id: "/",
    lang: "en",
    name: siteConfig.name,
    scope: "/",
    short_name: siteConfig.name,
    start_url: "/",
    theme_color: "#000000",
  };
}
