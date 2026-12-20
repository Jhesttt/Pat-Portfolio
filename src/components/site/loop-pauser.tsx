"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Pauses looping decorations (anything with data-loop, today the drifting blobs) while they are off screen,
 * through data-offscreen and the matching rule in globals.css. Runs again on every route change.
 */
export function LoopPauser() {
  const pathname = usePathname();

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-loop]");
    if (!items.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) delete el.dataset.offscreen;
        else el.dataset.offscreen = "";
      }
    });
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
