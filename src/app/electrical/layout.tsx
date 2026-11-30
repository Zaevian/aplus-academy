"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useEffect } from "react";
import { ensureElectricalProgress } from "@/lib/electrical-progress";
import { ThemeSwitch } from "@/components/electrical/theme-switch";

export default function ElectricalLayout({ children }: { children: ReactNode }) {
  useEffect(() => {
    void ensureElectricalProgress();
  }, []);
  return (
    <div data-academy="electrical" className="min-h-svh">
      <header className="flex flex-wrap items-center gap-4 border-b px-4 py-3 text-sm">
        <Link href="/" className="text-muted-foreground underline">
          Academy
        </Link>
        <Link href="/electrical" className="font-medium">
          Electrical Academy
        </Link>
        <Link href="/electrical/formulas" className="text-muted-foreground underline">
          Formulas
        </Link>
        <Link href="/electrical/tools" className="text-muted-foreground underline">
          Unit tools
        </Link>
        <Link href="/electrical/tree" className="text-muted-foreground underline">
          Tree
        </Link>
        <Link href="/electrical/encyclopedia" className="text-muted-foreground underline">
          Encyclopedia
        </Link>
        <Link href="/electrical/prep" className="text-muted-foreground underline">
          Prep
        </Link>
        <Link href="/electrical/flashcards" className="text-muted-foreground underline">
          Flashcards
        </Link>
        <Link href="/electrical/notes" className="text-muted-foreground underline">
          Notes
        </Link>
        <Link href="/electrical/review" className="text-muted-foreground underline">
          Review
        </Link>
        <Link href="/electrical/exam" className="text-muted-foreground underline">
          Exam
        </Link>
        <ThemeSwitch />
      </header>
      {children}
    </div>
  );
}
