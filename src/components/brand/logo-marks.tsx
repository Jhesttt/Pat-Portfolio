/**
 * Three logo candidates, drawn as SVG so they stay sharp at favicon size and follow the theme tokens.
 * Shown on /styleguide only until Patricia picks one. Letters are drawn as rounded strokes, not font text,
 * so the mark looks the same everywhere.
 */
type MarkProps = { className?: string; title?: string };

const stroke = {
  fill: "none",
  strokeWidth: 5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** A: "PA" monogram on a soft blob. The closest to v1's sticker logo, flattened into the v2 palette. */
export function BlobMonogram({ className = "", title }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <path
        className="fill-surface-blush"
        d="M32 4C48 3 61 14 60 31C59 48 48 61 31 60C14 59 3 48 4 32C5 16 16 5 32 4Z"
      />
      <g {...stroke} className="stroke-accent-rose">
        <path d="M14 46V18H21A8 8 0 0 1 21 34H14" />
        <path d="M33 46L41 18L49 46M36.5 37H45.5" />
      </g>
    </svg>
  );
}

/** B: "PA" in ink with a rose heart in place of the A's crossbar. No container, so it works as a wordmark lead. */
export function HeartMonogram({ className = "", title }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <g {...stroke} className="stroke-ink">
        <path d="M9 52V13H19A10.5 10.5 0 0 1 19 34H9" />
        <path d="M32 52L43.5 13L55 52" />
      </g>
      <path
        className="fill-accent-rose"
        d="M43.5 47C37.5 43 37.8 36.5 41.2 36.5C42.5 36.5 43.2 37.3 43.5 38C43.8 37.3 44.5 36.5 45.8 36.5C49.2 36.5 49.5 43 43.5 47Z"
      />
    </svg>
  );
}

/** C: a heart inside code brackets. Says "web developer" and "cute" in one shape, and reads well at 16px. */
export function CodeHeart({ className = "", title }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <rect x="2" y="2" width="60" height="60" rx="18" className="fill-surface-petal" />
      <g {...stroke} className="stroke-ink">
        <path d="M19 21L9.5 32L19 43" />
        <path d="M45 21L54.5 32L45 43" />
      </g>
      <path
        className="fill-accent-rose"
        d="M32 43.5C21 36.5 22 24 28 24C30.2 24 31.4 25.4 32 26.8C32.6 25.4 33.8 24 36 24C42 24 43 36.5 32 43.5Z"
      />
    </svg>
  );
}

export const logoOptions = [
  {
    key: "A",
    name: "Blob monogram",
    Mark: BlobMonogram,
    note: "Closest to the v1 sticker logo: same PA idea, flattened into the new blush and rose.",
  },
  {
    key: "B",
    name: "Heart monogram",
    Mark: HeartMonogram,
    note: "Ink letters with a rose heart for the A's crossbar. The most grown-up of the three.",
  },
  {
    key: "C",
    name: "Code heart",
    Mark: CodeHeart,
    note: "A heart in code brackets. Says web developer at a glance and holds up best as a 16px favicon.",
  },
] as const;
