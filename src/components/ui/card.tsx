import type { ElementType, HTMLAttributes } from "react";

/** Blush and sky are too dark for card backgrounds (decision 2026-12-17). They stay available for blobs and badges. */
export type CardTone = "white" | "petal" | "mist" | "lilac";

const tones: Record<CardTone, string> = {
  white: "bg-surface-white",
  petal: "bg-surface-petal",
  mist: "bg-surface-mist",
  lilac: "bg-surface-lilac",
};

type CardProps = HTMLAttributes<HTMLElement> & {
  tone?: CardTone;
  /** Render as a different element, for example "article" or "li". */
  as?: ElementType;
  /**
   * Adds the 2px hover lift. Use when the whole card is a link (give it one real link
   * inside and stretch it with `after:absolute after:inset-0`).
   */
  interactive?: boolean;
  /** Turn off the 24px padding, for cards with a full-bleed image on top. */
  flush?: boolean;
};

export function Card({
  tone = "white",
  as: Tag = "div",
  interactive = false,
  flush = false,
  className = "",
  ...props
}: CardProps) {
  const motion = interactive
    ? "relative motion-safe:transition-[translate,box-shadow] motion-safe:duration-200 motion-safe:ease-out " +
      "motion-safe:hover:-translate-y-0.5 hover:shadow-lift " +
      // The stretched link is tiny to outline, so ring the whole card when it gets keyboard focus.
      "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent-rose " +
      "[&_a:focus-visible]:outline-none"
    : "";
  return (
    <Tag
      className={`overflow-hidden rounded-lg text-ink shadow-soft ${flush ? "" : "p-lg"} ${tones[tone]} ${motion} ${className}`}
      {...props}
    />
  );
}
