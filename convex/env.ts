import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const convexEnv = createEnv({
  runtimeEnv: {
    CLOUDFLARE_TURNSTILE_SECRET_KEY:
      process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY,
    CONVEX_ENV: process.env.CONVEX_ENV,
    SITE_URL: process.env.SITE_URL,
    JWT_PRIVATE_KEY: process.env.JWT_PRIVATE_KEY,
    JWKS: process.env.JWKS,
    GROK_API_KEY: process.env.GROK_API_KEY,
    STREAM_CHAT_API_KEY: process.env.STREAM_CHAT_API_KEY,
    STREAM_CHAT_API_SECRET: process.env.STREAM_CHAT_API_SECRET,
    DISABLE_GENERATION: process.env.DISABLE_GENERATION,
  },
  server: {
    CLOUDFLARE_TURNSTILE_SECRET_KEY: z.string().min(1),
    CONVEX_ENV: z.union([z.literal("development"), z.literal("production")]),
    SITE_URL: z.url(),
    JWT_PRIVATE_KEY: z.string().min(1),
    JWKS: z.string().min(1),
    GROK_API_KEY: z.string().min(1),
    STREAM_CHAT_API_KEY: z.string().min(1),
    STREAM_CHAT_API_SECRET: z.string().min(1),
    DISABLE_GENERATION: z
      .string()
      .optional()
      .transform((value) => value === "true"),
  },
});
