import { isAddress } from "@solana/kit";
import { api } from "@/convex/_generated/api";
import { siteConfig } from "@/lib/config";
import { convexHttpClient } from "@/lib/convex";

export const dynamic = "force-static";
export const revalidate = false;

export function generateStaticParams() {
  return [];
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ idOrAddress: string }> }
) {
  const { idOrAddress } = await params;

  if (!isAddress(idOrAddress)) {
    return new Response(null, {
      status: 400,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const metadata = await convexHttpClient.query(api.tokens.getMetadata, {
    address: idOrAddress,
  });

  if (!metadata) {
    return new Response(null, {
      status: 404,
      headers: { "Cache-Control": "no-store" },
    });
  }

  return Response.json({
    ...metadata,
    twitter: metadata.twitter.trim() ? metadata.twitter : undefined,
    telegram: metadata.telegram.trim() ? metadata.telegram : undefined,
    website: metadata.website.trim() ? metadata.website : undefined,
    showName: true,
    createdOn: siteConfig.url.replace("wwww.", ""),
  });
}
