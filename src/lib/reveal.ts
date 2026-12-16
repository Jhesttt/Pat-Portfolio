import type { CSSProperties } from "react";

/**
 * Stagger for the scroll reveal: each item waits `step` ms longer than the one before, after `base` ms.
 * The index is capped at 5 so long lists don't drag.
 */
export function revealDelay(index: number, step = 60, base = 0): CSSProperties {
  return { "--reveal-delay": `${base + Math.min(index, 5) * step}ms` } as CSSProperties;
}
