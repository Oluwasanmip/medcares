"use client";

import { Moon, Sun } from "lucide-react";
import { toggleAppearance, useTheme } from "@/lib/theme/store";

/** Light/dark control, separate from mood selection. Icon state is CSS-driven so it never flashes. */
export function AppearanceToggle() {
  const { appearance } = useTheme();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={appearance === "dark"}
      aria-label="Dark appearance"
      onClick={(e) => toggleAppearance(e.currentTarget)}
      className="inline-flex size-11 items-center justify-center rounded-full border-2 border-line-strong text-fg transition-colors hover:bg-accent-soft"
    >
      <span className="appearance-icon" aria-hidden="true">
        <Sun className="icon-sun" size={20} />
        <Moon className="icon-moon" size={20} />
      </span>
    </button>
  );
}
