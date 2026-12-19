"use client";

import { useContext } from "react";
import { ConnectContext } from "@/components/providers/connect";

export function useConnectContext() {
  const context = useContext(ConnectContext);

  if (!context) {
    throw new Error("useConnectContext must be used within a ConnectProvider");
  }

  return context;
}
