import type { ReactNode } from "react";
import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";

export const metadata: Metadata = {
  title: "A+ Academy — CompTIA A+ V15",
  description:
    "Primary self-study academy for CompTIA A+ Core 1 (220-1201) and Core 2 (220-1202). Internal scoring only — not a guaranteed exam result.",
};

export default function AplusLayout({ children }: { children: ReactNode }) {
  return (
    <div data-academy="a-plus">
      <AppShell>{children}</AppShell>
    </div>
  );
}
