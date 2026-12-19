import { ConvexClient, ConvexHttpClient } from "convex/browser";
import { clientEnv } from "@/env/client";

export const convexHttpClient = new ConvexHttpClient(
  clientEnv.NEXT_PUBLIC_CONVEX_URL
);

export const convexSubscriptionClient = new ConvexClient(
  clientEnv.NEXT_PUBLIC_CONVEX_URL,
  { disabled: typeof window === "undefined" }
);
