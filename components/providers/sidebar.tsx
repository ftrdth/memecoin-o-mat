"use client";

import type { ReactNode } from "react";
import { createContext, useCallback, useMemo, useState } from "react";
import { useSidebar } from "@/components/ui/sidebar";

type SidebarTab = "chat" | "vote";

interface VoteSidebarContextValue {
  openVoteTab: () => void;
  setTab: (tab: SidebarTab) => void;
  tab: SidebarTab;
}

export const VoteSidebarContext = createContext<VoteSidebarContextValue | null>(
  null
);

export const VoteSidebarProvider = ({ children }: { children: ReactNode }) => {
  const { isMobile, setOpen, setOpenMobile } = useSidebar();
  const [tab, setTab] = useState<SidebarTab>("vote");

  const openVoteTab = useCallback(() => {
    setTab("vote");
    if (isMobile) {
      setOpenMobile(true);
      return;
    }
    setOpen(true);
  }, [isMobile, setOpen, setOpenMobile]);

  const value = useMemo(
    () => ({ openVoteTab, setTab, tab }),
    [openVoteTab, tab]
  );

  return (
    <VoteSidebarContext.Provider value={value}>
      {children}
    </VoteSidebarContext.Provider>
  );
};
