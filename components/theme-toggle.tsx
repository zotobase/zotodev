"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Both icons are server-rendered; CSS shows the right one from the system setting or
 * <html data-theme>, so there is no hydration mismatch and no flash.
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const isDark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = isDark ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button type="button" className="btn btn--ghost btn--icon" onClick={toggle} aria-label="Toggle light and dark theme">
      <Sun className="ico theme-icon--dark" aria-hidden="true" />
      <Moon className="ico theme-icon--light" aria-hidden="true" />
    </button>
  );
}
