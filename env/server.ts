import { createEnv } from "@t3-oss/env-nextjs";
import { vercel } from "@t3-oss/env-nextjs/presets-zod";
import z from "zod";

export const serverEnv = createEnv({
  experimental__runtimeEnv: process.env,
  extends: [vercel()],
  server: {
    CONVEX_DEPLOY_KEY:
      process.env.NODE_ENV === "production"
        ? z.string().startsWith("prod:")
        : z.optional(z.string()),
    NODE_ENV: z.union([
      z.literal("development"),
      z.literal("test"),
      z.literal("production"),
    ]),
  },
});
