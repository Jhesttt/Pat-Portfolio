import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "md" | "sm";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Optional Lucide icon, drawn after the label. Decorative, so it is hidden from screen readers. */
  icon?: ReactNode;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-label text-label font-bold " +
  "transition-[background-color,border-color,color,box-shadow,scale] duration-150 ease-out " +
  "motion-safe:active:scale-[0.96] disabled:pointer-events-none disabled:opacity-60";

const sizes: Record<ButtonSize, string> = {
  // 48px and 44px tall: both clear the 44px touch-target guidance.
  md: "min-h-12 px-6 py-3",
  sm: "min-h-11 px-5 py-2",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-rose text-on-accent shadow-soft hover:bg-accent-rose-strong hover:shadow-lift",
  secondary:
    // Hover fills with rose, like the primary button, so it reads on any surface (white, petal footer, dark).
    "bg-surface-white text-accent-rose border-2 border-border-strong " +
    "hover:border-accent-rose hover:bg-accent-rose hover:text-on-accent",
  ghost: "text-ink hover:bg-surface-petal",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md") {
  return `${base} ${sizes[size]} ${variants[variant]}`;
}

export function Button({
  variant = "primary",
  size = "md",
  icon,
  className = "",
  type = "button",
  children,
  ...props
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={`${buttonClasses(variant, size)} ${className}`} {...props}>
      {children}
      {icon ? <span aria-hidden="true" className="flex shrink-0">{icon}</span> : null}
    </button>
  );
}

/** A link that looks like a button. Use for navigation (a `<button>` is for actions). */
export function ButtonLink({
  variant = "primary",
  size = "md",
  icon,
  className = "",
  href,
  children,
  ...props
}: CommonProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const classes = `${buttonClasses(variant, size)} ${className}`;
  const content = (
    <>
      {children}
      {icon ? <span aria-hidden="true" className="flex shrink-0">{icon}</span> : null}
    </>
  );
  const external = /^(https?:)?\/\//.test(href);
  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...props}>
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  // Files (like the CV PDF) are not routes. Through <Link>, Next prefetches them as pages and logs a 404.
  if (props.download !== undefined) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
