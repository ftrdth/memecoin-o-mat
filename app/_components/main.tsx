import type { ReactNode } from "react";

export function Main({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto min-h-[calc(100dvh-88px)] w-full max-w-2xl px-4 pt-2">
      {children}
    </main>
  );
}
