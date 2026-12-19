"use client";

import { ConvexAuthProvider } from "@convex-dev/auth/react";
import { ConvexReactClient } from "convex/react";
import { ConvexQueryCacheProvider } from "convex-helpers/react/cache";
import { SessionProvider } from "convex-helpers/react/sessions";
import type { ReactNode } from "react";
import { useLocalStorage } from "usehooks-ts";
import { clientEnv } from "@/env/client";

const convex = new ConvexReactClient(clientEnv.NEXT_PUBLIC_CONVEX_URL);

export function ConvexProvider({ children }: { children: ReactNode }) {
  return (
    <ConvexAuthProvider client={convex}>
      <ConvexQueryCacheProvider>
        <SessionProvider
          ssrFriendly
          storageKey="sesh"
          useStorage={useLocalStorage}
        >
          {children}
        </SessionProvider>
      </ConvexQueryCacheProvider>
    </ConvexAuthProvider>
  );
}
