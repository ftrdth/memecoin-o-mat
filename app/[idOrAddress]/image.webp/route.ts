import { isAddress } from "@solana/kit";
import { api } from "@/convex/_generated/api";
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

  const base64 = await convexHttpClient.query(
    api.memecoins.getImage,
    isAddress(idOrAddress) ? { address: idOrAddress } : { id: idOrAddress }
  );

  if (!base64) {
    return new Response(null, {
      status: 404,
      headers: { "Cache-Control": "no-store" },
    });
  }

  return new Response(Uint8Array.from(Buffer.from(base64, "base64")), {
    headers: {
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Type": "image/webp",
    },
  });
}
