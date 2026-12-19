import { isAddress } from "@solana/kit";
import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const clientEnv = createEnv({
  client: {
    NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY: z.string().min(1),
    NEXT_PUBLIC_CONVEX_URL: z.url(),
    NEXT_PUBLIC_CONVEX_SITE_URL: z.url(),
    NEXT_PUBLIC_NODE_ENV: z.union([
      z.literal("development"),
      z.literal("test"),
      z.literal("production"),
    ]),
    NEXT_PUBLIC_STREAM_CHAT_API_KEY: z.string().min(1),
    NEXT_PUBLIC_HELIUS_RPC_URL: z.url().optional(),
    NEXT_PUBLIC_SOLANA_WALLET: z
      .string()
      .refine((value) => isAddress(value))
      .optional(),
    NEXT_PUBLIC_SITE_URL: z.url(),
  },
  runtimeEnv: {
    NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY:
      process.env.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY,
    NEXT_PUBLIC_CONVEX_URL: process.env.NEXT_PUBLIC_CONVEX_URL,
    NEXT_PUBLIC_CONVEX_SITE_URL: process.env.NEXT_PUBLIC_CONVEX_SITE_URL,
    NEXT_PUBLIC_NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_STREAM_CHAT_API_KEY:
      process.env.NEXT_PUBLIC_STREAM_CHAT_API_KEY,
    NEXT_PUBLIC_HELIUS_RPC_URL: process.env.NEXT_PUBLIC_HELIUS_RPC_URL,
    NEXT_PUBLIC_SOLANA_WALLET: process.env.NEXT_PUBLIC_SOLANA_WALLET,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },
});
