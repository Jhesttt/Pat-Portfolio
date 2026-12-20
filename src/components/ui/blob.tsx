export type BlobTone = "blush" | "petal" | "mist" | "sky";

const tones: Record<BlobTone, string> = {
  blush: "bg-surface-blush",
  petal: "bg-surface-petal",
  mist: "bg-surface-mist",
  sky: "bg-surface-sky",
};

/**
 * A big blob with a small one overlapping its edge (never sitting fully inside it). Both drift slowly, out of step.
 * Hidden below lg: on narrower screens there is no empty space for them, so they would sit behind text or cards.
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
    <div aria-hidden="true" className={`pointer-events-none absolute -z-10 hidden lg:block ${className}`}>
      <Blob tone={big} className="size-full opacity-70 motion-safe:animate-drift" />
      <Blob
        tone={small}
        className={`absolute opacity-80 motion-safe:animate-drift motion-safe:[animation-delay:-6s] ${smallClassName}`}
      />
    </div>
  );
}

/**
 * A soft decorative blob. Surface colours only, hidden from assistive technology, never behind low-contrast text.
 * data-loop lets LoopPauser pause its drift while it is off screen.
 */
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
      data-loop=""
      className={`pointer-events-none rounded-[63%_37%_54%_46%/55%_48%_52%_45%] ${tones[tone]} ${className}`}
    />
  );
}
