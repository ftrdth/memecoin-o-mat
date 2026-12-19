import { clientEnv } from "@/env/client";

export const siteConfig = {
  name: "Memecoin-O-Mat",
  url: clientEnv.NEXT_PUBLIC_SITE_URL,
  ogImage: `${clientEnv.NEXT_PUBLIC_SITE_URL}/og`,
  meta: {
    title: "Memecoin-O-Mat • The Infinite AI Memecoin Generator",
    description:
      "An endless AI-powered memecoin generator shaped by the community. Vote on what gets created next, watch ideas come to life, and launch them on Pump.fun.",
  },
  links: {
    github: "https://github.com/ftrdth/memecoin-o-mat",
    footer: "https://ftrdth.xyz",
  },
  twitter: {
    creator: "@ftrdth",
    site: "@ftrdth",
  },
  slogan: "The Infinite AI Memecoin Generator",
};

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
};
