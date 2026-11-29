"use client";

import { MoonIcon, SunIcon } from "./icons";

/**
 * Both icons are server-rendered; CSS shows the right one from <html data-theme>,
 * so there is no hydration mismatch and no flash.
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label="Toggle light and dark theme">
      <SunIcon className="ico theme-icon--dark" />
      <MoonIcon className="ico theme-icon--light" />
    </button>
  );
}
