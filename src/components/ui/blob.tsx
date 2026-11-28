import type { CardTone } from "./card";

const tones: Record<CardTone, string> = {
  white: "bg-surface-white",
  blush: "bg-surface-blush",
  petal: "bg-surface-petal",
  mist: "bg-surface-mist",
  sky: "bg-surface-sky",
};

/** A soft decorative blob. Surface colours only, hidden from assistive technology, never behind low-contrast text. */
export function Blob({
  tone = "blush",
  className = "",
}: {
  tone?: CardTone;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none rounded-[63%_37%_54%_46%/55%_48%_52%_45%] ${tones[tone]} ${className}`}
    />
  );
}
