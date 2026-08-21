"use client";

import { MoonIcon, SunIcon } from "@/components/icons";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/cn";

/** Segmented light/dark switch that sits in the top-right of the design. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={theme === "dark"}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className={cn(
        "relative inline-flex items-center gap-1 rounded-full border border-chip-border",
        "bg-chip p-1.5 backdrop-blur-sm transition-colors hover:bg-chip-hover",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1.5 h-7 w-7 rounded-full bg-chip-hover transition-transform duration-300",
          "ease-[cubic-bezier(0.22,1,0.36,1)]",
          theme === "dark" ? "translate-x-[30px]" : "translate-x-0",
        )}
        style={{ left: "6px" }}
      />
      <span
        className={cn(
          "relative z-10 grid h-7 w-7 place-items-center transition-colors",
          theme === "light" ? "text-ink" : "text-ink-faint",
        )}
      >
        <SunIcon className="h-4 w-4" />
      </span>
      <span
        className={cn(
          "relative z-10 grid h-7 w-7 place-items-center transition-colors",
          theme === "dark" ? "text-ink" : "text-ink-faint",
        )}
      >
        <MoonIcon className="h-4 w-4" />
      </span>
    </button>
  );
}
