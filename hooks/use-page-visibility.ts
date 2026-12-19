"use client";

import { useSyncExternalStore } from "react";

const subscribe = (notify: () => void) => {
  document.addEventListener("visibilitychange", notify);
  return () => document.removeEventListener("visibilitychange", notify);
};

const getSnapshot = () => document.visibilityState === "visible";
const getServerSnapshot = () => false;

export const usePageVisibility = () =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
