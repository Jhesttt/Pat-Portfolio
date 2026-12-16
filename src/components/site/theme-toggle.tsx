"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "theme";
const EVENT = "themechange";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

// The inline script in layout.tsx sets data-theme before first paint. This reads that same attribute.
const isDark = () => document.documentElement.dataset.theme === "dark";
const isDarkOnServer = () => false;

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, isDarkOnServer);

  function toggle() {
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode can block storage. The theme still switches for this visit.
    }
    window.dispatchEvent(new Event(EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Dark mode"
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink transition-[background-color,scale] duration-150 ease-out hover:bg-surface-petal motion-safe:active:scale-[0.96]"
    >
      {/* Both icons render and CSS picks one, so the right icon shows before React hydrates. */}
      <Moon aria-hidden="true" size={20} strokeWidth={2} className="dark:hidden" />
      <Sun aria-hidden="true" size={20} strokeWidth={2} className="hidden dark:block" />
    </button>
  );
}
