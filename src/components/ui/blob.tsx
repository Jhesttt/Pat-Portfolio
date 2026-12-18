import type { CSSProperties, ReactNode } from "react";

export type BlobTone = "blush" | "petal" | "mist" | "sky";

const tones: Record<BlobTone, string> = {
  blush: "bg-surface-blush",
  petal: "bg-surface-petal",
  mist: "bg-surface-mist",
  sky: "bg-surface-sky",
};

/**
 * Page background blobs live in the side margins, outside the 72rem (max-w-6xl) content column.
 * Put a GutterLayer inside a `relative isolate` element centred on the page (a section or a full-width header).
 * It spans the viewport width and is hidden below xl, where the margins are too thin. Keep the count low: one
 * floating pair near the top and one still blob lower down on the other side (decision 2026-12-19, Impeccable
 * "quieter" pass). Keep blobs level with cards, not headings, so none sits behind loose text.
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

/**
 * A background blob centred halfway across the left or right page margin, so on wide screens it moves outward with
 * the margin instead of hugging the cards. It never comes closer than 1rem to the window edge. `width` is in rem.
 * `small` adds a second blob over the big one's edge (never fully inside it), placed by `smallClassName`.
 * `float` is for the page's one moving moment; leave it off elsewhere.
 */
export function GutterBlob({
  side,
  width,
  tone,
  className = "",
  small,
  smallClassName = "",
  float = false,
}: {
  side: "left" | "right";
  width: number;
  tone: BlobTone;
  className?: string;
  small?: BlobTone;
  smallClassName?: string;
  float?: boolean;
}) {
  const position =
    side === "left"
      ? "left-[max(calc(var(--blob-w)/2+1rem),calc(25%-18rem))] -translate-x-1/2"
      : "right-[max(calc(var(--blob-w)/2+1rem),calc(25%-18rem))] translate-x-1/2";
  return (
    <div
      className={`absolute w-(--blob-w) ${position} ${className}`}
      style={{ "--blob-w": `${width}rem` } as CSSProperties}
    >
      <Blob tone={tone} className={`size-full opacity-70 ${float ? "motion-safe:animate-float" : ""}`} />
      {small ? (
        <Blob
          tone={small}
          className={`absolute opacity-80 ${float ? "motion-safe:animate-float motion-safe:[animation-delay:400ms]" : ""} ${smallClassName}`}
        />
      ) : null}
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
