import { ConvexCredentials } from "@convex-dev/auth/providers/ConvexCredentials";
import { convexAuth, createAccount } from "@convex-dev/auth/server";
import type { DataModel } from "./_generated/dataModel";
import { convexEnv } from "./env";

const anonymousProviderId = "anonymous";

export const { auth, signIn, signOut, store, isAuthenticated } = convexAuth({
  providers: [
    ConvexCredentials<DataModel>({
      id: anonymousProviderId,
      authorize: async ({ token }, ctx) => {
        if (typeof token !== "string" || token.length === 0) {
          throw new Error("A Turnstile token is required.");
        }

        const formData = new FormData();
        formData.append("secret", convexEnv.CLOUDFLARE_TURNSTILE_SECRET_KEY);
        formData.append("response", token);
        const url = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
        const response = await fetch(url, {
          body: formData,
          method: "POST",
        });
        if (!response.ok) {
          throw new Error("Turnstile verification is unavailable.");
        }

        const result: unknown = await response.json();
        if (
          typeof result !== "object" ||
          result === null ||
          !("success" in result) ||
          result.success !== true
        ) {
          throw new Error("Turnstile verification failed.");
        }

        const { user } = await createAccount(ctx, {
          account: { id: crypto.randomUUID() },
          profile: { isAnonymous: true },
          provider: anonymousProviderId,
        });
        return { userId: user._id };
      },
    }),
  ],
});
