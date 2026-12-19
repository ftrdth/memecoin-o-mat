"use client";

import { useAuthActions } from "@convex-dev/auth/react";
import { Turnstile } from "@marsidev/react-turnstile";
import { useConvexAuth } from "convex/react";
import type { ReactNode } from "react";
import { createContext, useCallback, useRef } from "react";
import { clientEnv } from "@/env/client";
import { useThemeToggle } from "./theme";

export interface UserContextValue {
  isAuthenticated: boolean;
  isLoading: boolean;
}

export const UserContext = createContext<UserContextValue>(
  {} as UserContextValue
);

export function UserProvider({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useThemeToggle();

  const { isAuthenticated, isLoading } = useConvexAuth();
  const { signIn } = useAuthActions();
  const signInPending = useRef(false);
  const shouldSignIn = !(isLoading || isAuthenticated);

  const handleSignIn = useCallback(
    async (token: string) => {
      if (!shouldSignIn || signInPending.current) {
        return;
      }

      signInPending.current = true;
      try {
        await signIn("anonymous", { token });
      } catch (error) {
        console.error(error);
      } finally {
        signInPending.current = false;
      }
    },
    [shouldSignIn, signIn]
  );

  return (
    <UserContext.Provider
      value={{
        isAuthenticated,
        isLoading: isLoading || !isAuthenticated,
      }}
    >
      {children}
      {shouldSignIn && (
        <Turnstile
          as="aside"
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform"
          onSuccess={handleSignIn}
          options={{
            action: "submit-form",
            theme: resolvedTheme === "light" ? "light" : "dark",
            size: "normal",
            language: "en",
          }}
          scriptOptions={{
            appendTo: "body",
          }}
          siteKey={clientEnv.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY}
        />
      )}
    </UserContext.Provider>
  );
}
