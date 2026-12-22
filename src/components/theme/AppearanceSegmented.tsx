"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useId } from "react";
import { setPreference, useTheme } from "@/lib/theme/store";
import type { AppearancePreference } from "@/lib/theme/tokens";

const OPTIONS: { value: AppearancePreference; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "system", label: "System", Icon: Monitor },
  { value: "dark", label: "Dark", Icon: Moon },
];

/** Three-way appearance choice. "System" follows the device and clears the stored override. */
export function AppearanceSegmented() {
  const { preference } = useTheme();
  const group = `appearance-${useId()}`;
  return (
    <fieldset>
      <legend className="t-label mb-2 text-fg">Appearance</legend>
      <div className="grid grid-cols-3 gap-1 rounded-full border-2 border-line-strong bg-bg-alt p-1">
        {OPTIONS.map(({ value, label, Icon }) => (
          <label key={value} className="relative">
            <input
              type="radio"
              name={group}
              value={value}
              checked={preference === value}
              onChange={(e) => setPreference(value, e.currentTarget.closest("label"))}
              className="peer sr-only"
            />
            <span className="t-label flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 text-muted transition-colors peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus">
              <Icon size={16} aria-hidden="true" />
              {label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
