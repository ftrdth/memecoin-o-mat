import type { Metadata } from "next";
import type { Thing, WebPage } from "schema-dts";
import { siteConfig } from "./config";

export const schemaContext = "https://schema.org";
const siteUrl = new URL("/", siteConfig.url).href;
export const organizationId = `${siteUrl}#organization`;
export const websiteId = `${siteUrl}#website`;

export interface PageJsonLdProps {
  about?: Thing;
  image?: string;
  mainEntity?: Thing;
  metadata: Pick<Metadata, "description" | "title">;
  path: string;
  type?: WebPage["@type"];
}

export function absoluteSiteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

export const organization = {
  "@id": organizationId,
  "@type": "Organization",
  description: siteConfig.meta.description,
  logo: {
    "@type": "ImageObject",
    url: absoluteSiteUrl("/logo.png"),
  },
  name: siteConfig.name,
  url: siteUrl,
} as const;

export const website = {
  "@id": websiteId,
  "@type": "WebSite",
  description: siteConfig.meta.description,
  name: siteConfig.name,
  publisher: {
    "@id": organizationId,
  },
  url: siteUrl,
} as const;

export function webPageJsonLd({
  about,
  image,
  mainEntity,
  metadata,
  path,
  type = "WebPage",
}: PageJsonLdProps): WebPage {
  const url = absoluteSiteUrl(path);
  const { title } = metadata;
  let name: string | undefined;
  if (typeof title === "string") {
    name = title;
  } else if (title) {
    name = "absolute" in title ? title.absolute : title.default;
  }

  return {
    "@id": url,
    "@type": type,
    about,
    description: metadata.description ?? undefined,
    image: image ? absoluteSiteUrl(image) : undefined,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    mainEntity,
    name,
    publisher: { "@id": organizationId },
    url,
  };
}
