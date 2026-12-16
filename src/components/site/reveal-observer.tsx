"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Drives the scroll reveal (see globals.css). Anything already on screen is marked revealed first, so it never
 * blinks out. Only then does <html> get data-reveal="ready", which hides the rest until it scrolls into view.
 * Runs again on every route change.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])")];
    const reveal = (el: HTMLElement) => {
      el.dataset.revealed = "";
    };

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(reveal);
      return;
    }

    const height = window.innerHeight;
    const pending = items.filter((el) => {
      const box = el.getBoundingClientRect();
      if (box.top < height && box.bottom > 0) {
        reveal(el);
        return false;
      }
      return true;
    });
    document.documentElement.dataset.reveal = "ready";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    pending.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
