import { siteConfig } from "@/lib/config";
import {
  organization,
  schemaContext,
  webPageJsonLd,
  website,
} from "@/lib/jsonld";
import { MemeCoins } from "./_components/memecoins";

export default function MemecoinsPage() {
  return (
    <>
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD script content requires raw, escaped JSON.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": schemaContext,
            "@graph": [
              organization,
              website,
              webPageJsonLd({
                image: "/icons/manifest-icon-512.maskable.png",
                metadata: {
                  description: siteConfig.meta.description,
                  title: siteConfig.meta.title,
                },
                path: "/",
              }),
            ],
          }).replace(/</gu, "\\u003c"),
        }}
        type="application/ld+json"
      />
      <MemeCoins />
    </>
  );
}
