"use client";

import { useMutation } from "convex/react";
import { useEffect } from "react";
import { api } from "@/convex/_generated/api";
import { HEARTBEAT_INTERVAL_MS, HEARTBEAT_JITTER_MS } from "@/lib/presence";
import { useVisibleQuery } from "./use-visible-query";

const isWatching = () =>
  document.visibilityState === "visible" && document.hasFocus();

export const useOnlinePresence = (enabled: boolean) => {
  const updatePresence = useMutation(api.presence.update);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const sessionId = crypto.randomUUID();
    const intervalMs =
      HEARTBEAT_INTERVAL_MS + Math.random() * HEARTBEAT_JITTER_MS;
    let active = false;
    let pendingUpdates = 0;
    let timer: number | undefined;

    const publish = async (nextActive: boolean) => {
      pendingUpdates += 1;
      try {
        await updatePresence({ sessionId, active: nextActive });
      } catch (error) {
        console.error("Could not update online presence", error);
      } finally {
        pendingUpdates -= 1;
      }
    };

    const heartbeat = () => {
      if (active && isWatching() && pendingUpdates === 0) {
        publish(true);
      }
    };

    const setActive = (nextActive: boolean) => {
      if (active === nextActive) {
        return;
      }

      active = nextActive;
      window.clearInterval(timer);
      // Send every transition, even while a heartbeat is pending. Convex
      // executes mutations from this client in the order they were sent.
      publish(active);

      if (active) {
        timer = window.setInterval(heartbeat, intervalMs);
      }
    };

    const syncVisibility = () => {
      setActive(isWatching());
    };
    const disconnect = () => setActive(false);

    document.addEventListener("visibilitychange", syncVisibility);
    window.addEventListener("focus", syncVisibility);
    window.addEventListener("blur", disconnect);
    window.addEventListener("pagehide", disconnect);
    window.addEventListener("pageshow", syncVisibility);
    syncVisibility();

    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
      window.removeEventListener("focus", syncVisibility);
      window.removeEventListener("blur", disconnect);
      window.removeEventListener("pagehide", disconnect);
      window.removeEventListener("pageshow", syncVisibility);
      disconnect();
    };
  }, [enabled, updatePresence]);

  return useVisibleQuery(api.presence.count, enabled ? {} : "skip");
};
