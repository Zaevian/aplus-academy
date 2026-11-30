"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { updateSettings } from "@/lib/progress-actions";

const THEMES = ["light", "dark", "system"] as const;

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div className="ml-auto flex gap-1" role="group" aria-label="Color theme">
      {THEMES.map((name) => (
        <button
          key={name}
          type="button"
          className="min-h-11 rounded-md border px-2"
          aria-pressed={ready && theme === name}
          onClick={() => {
            setTheme(name);
            void updateSettings({ theme: name });
          }}
        >
          {name === "light" ? "Light" : name === "dark" ? "Dark" : "System"}
        </button>
      ))}
    </div>
  );
}
