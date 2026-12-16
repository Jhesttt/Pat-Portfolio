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

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {links.map(({ href, label }) => {
        const current = href === pathname;
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={current ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-3 text-body-sm font-bold transition-[background-color] duration-150 ease-out hover:bg-surface-petal sm:px-4 sm:text-body-md ${
                current ? "bg-surface-petal text-ink" : "text-ink"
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
