import type { HTMLAttributes } from "react";

export type BadgeTone = "blush" | "mist" | "tech" | "status";

/** Pastels are surfaces only: every badge carries ink, accent-blue or accent-rose text, never pastel text. */
const tones: Record<BadgeTone, string> = {
  blush: "bg-surface-blush text-ink",
  mist: "bg-surface-mist text-ink",
  tech: "bg-surface-mist text-accent-blue",
  status: "bg-surface-petal text-accent-rose",
};

export function Badge({
  tone = "tech",
  className = "",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-body-sm font-semibold ${tones[tone]} ${className}`}
      {...props}
    />
  );
}
