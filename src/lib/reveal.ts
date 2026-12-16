import type { CSSProperties } from "react";

/** Stagger for the scroll reveal: each item waits 60ms longer than the one before, capped so long lists don't drag. */
export function revealDelay(index: number): CSSProperties {
  return { "--reveal-delay": `${Math.min(index, 5) * 60}ms` } as CSSProperties;
}
