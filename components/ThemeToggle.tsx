"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { setTheme, useTheme, type ThemeChoice } from "@/lib/theme";

const ORDER: { id: ThemeChoice; label: string; icon: typeof Sun }[] = [
  { id: "system", label: "System", icon: Monitor },
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
];

/** One button for the side rail: steps through system, light and dark. */
export function ThemeButton() {
  const { choice } = useTheme();
  const i = ORDER.findIndex((o) => o.id === choice);
  const now = ORDER[i], next = ORDER[(i + 1) % ORDER.length];
  return (
    <button type="button" onClick={() => setTheme(next.id)} aria-label={`Theme: ${now.label}. Switch to ${next.label}`} className="rail-item">
      <now.icon key={now.id} aria-hidden="true" className="play size-[1.1rem]" />
      <span aria-hidden="true" className="rail-tip">Theme: {now.label}</span>
    </button>
  );
}

/** All three choices side by side, for the phone menu. */
export function ThemeChoices() {
  const { choice } = useTheme();
  return (
    <div role="group" aria-label="Theme" className="inline-flex rounded-full border border-line p-1">
      {ORDER.map((o) => (
        <button key={o.id} type="button" aria-pressed={choice === o.id} onClick={() => setTheme(o.id)} className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[0.92rem] font-semibold text-muted aria-pressed:bg-text aria-pressed:text-ink">
          <o.icon aria-hidden="true" className="size-4" />{o.label}
        </button>
      ))}
    </div>
  );
}
