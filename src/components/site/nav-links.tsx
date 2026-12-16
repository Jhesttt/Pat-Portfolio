"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  // Contact is the form at the bottom of Home, so it is never the "current page".
  { href: "/#contact", label: "Contact" },
] as const;

const styles = {
  row: {
    list: "flex items-center gap-1",
    link: "min-h-11 px-4 text-body-md",
  },
  column: {
    list: "flex flex-col gap-1",
    link: "min-h-12 w-full px-4 text-body-lg",
  },
} as const;

export function NavLinks({
  layout = "row",
  onNavigate,
}: {
  layout?: keyof typeof styles;
  /** Called after a link is clicked, so the mobile menu can close. */
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const s = styles[layout];
  return (
    <ul className={s.list}>
      {links.map(({ href, label }) => {
        const current = href === pathname;
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={current ? "page" : undefined}
              className={`inline-flex items-center rounded-full font-bold text-ink transition-[background-color] duration-150 ease-out hover:bg-surface-petal ${s.link} ${
                current ? "bg-surface-petal" : ""
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
