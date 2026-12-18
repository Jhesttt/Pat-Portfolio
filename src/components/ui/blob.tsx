import type { ReactNode } from "react";

export type BlobTone = "blush" | "petal" | "mist" | "sky";

const tones: Record<BlobTone, string> = {
  blush: "bg-surface-blush",
  petal: "bg-surface-petal",
  mist: "bg-surface-mist",
  sky: "bg-surface-sky",
};

/**
 * Background blobs live in the page margins, outside the 72rem (max-w-6xl) content column, and tuck behind the
 * card edges. Put a GutterLayer inside any `relative isolate` element that is centred on the page (a section or a
 * full-width header). It spans the full viewport width and is hidden below xl, where the margins are too thin.
 * Inside it, position blobs with gutterLeft or gutterRight plus a top or bottom value. Keep blobs level with cards,
 * not headings, so no blob sits behind loose text.
 */
export function GutterLayer({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 hidden w-screen -translate-x-1/2 xl:block"
    >
      {children}
    </div>
  );
}

/** 8rem outside the content column, but never closer than 1rem to the window edge, so a blob is never cut off. */
export const gutterLeft = "absolute left-[max(1rem,calc(50%-44rem))]";
export const gutterRight = "absolute right-[max(1rem,calc(50%-44rem))]";

/**
 * A big blob with a small one overlapping its edge (never sitting fully inside it). Both float briefly.
 * `className` positions and sizes the pair; `smallClassName` sizes the small blob and places it over an edge,
 * for example "-bottom-6 -left-8 size-20".
 */
export function BlobPair({
  big,
  small,
  className = "",
  smallClassName = "",
}: {
  big: BlobTone;
  small: BlobTone;
  className?: string;
  smallClassName?: string;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <Blob tone={big} className="size-full opacity-70 motion-safe:animate-float" />
      <Blob
        tone={small}
        className={`absolute opacity-80 motion-safe:animate-float motion-safe:[animation-delay:400ms] ${smallClassName}`}
      />
    </div>
  );
}

/** A soft decorative blob. Surface colours only, hidden from assistive technology, never behind low-contrast text. */
export function Blob({
  tone = "blush",
  className = "",
}: {
  tone?: BlobTone;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none rounded-[63%_37%_54%_46%/55%_48%_52%_45%] ${tones[tone]} ${className}`}
    />
  );
}
