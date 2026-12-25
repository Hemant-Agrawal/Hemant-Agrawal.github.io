"use client";

import { useSyncExternalStore } from "react";
import { useMedia } from "@/lib/hooks";

export type ThemeChoice = "system" | "light" | "dark";
const KEY = "theme";
const listeners = new Set<() => void>();

const read = (): ThemeChoice => {
  const t = document.documentElement.dataset.theme;
  return t === "light" || t === "dark" ? t : "system";
};

/** Applies a choice. "system" is the default, so it is stored as nothing at all. */
export function setTheme(choice: ThemeChoice) {
  const apply = () => {
    if (choice === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = choice;
    try {
      if (choice === "system") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, choice);
    } catch { /* Private mode: the choice lasts for this page only. */ }
    listeners.forEach((l) => l());
  };
  if (!("startViewTransition" in document) || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
  document.documentElement.dataset.nav = "theme";
  const t = document.startViewTransition(apply);
  t.finished.catch(() => {});
  t.ready.catch(() => {});
}

export function useTheme() {
  const choice = useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb); }, read, () => "system" as ThemeChoice);
  const systemLight = useMedia("(prefers-color-scheme: light)");
  return { choice, light: choice === "system" ? systemLight : choice === "light" };
}
