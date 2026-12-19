import { useContext } from "react";
import { VoteSidebarContext } from "@/components/providers/sidebar";

export const useVoteSidebar = () => {
  const context = useContext(VoteSidebarContext);
  if (!context) {
    throw new Error("useVoteSidebar must be used within VoteSidebarProvider.");
  }
  return context;
};
