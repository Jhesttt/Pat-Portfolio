import Link from "next/link";
import { profile } from "@/content/profile";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-2 gap-y-1 px-md py-2 md:px-lg">
        <Link
          href="/"
          className="mr-auto inline-flex min-h-11 items-center gap-2 rounded-full pr-2 font-display text-h3 font-semibold text-ink"
        >
          {/* Text monogram for now. TODO: swap in the logo once Patricia decides on it. */}
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-surface-blush text-body-sm font-bold text-ink"
          >
            PA
          </span>
          <span className="text-body-lg">{profile.name}</span>
        </Link>
        {/* On phones the links take a second row so all four fit at 320px. */}
        <nav aria-label="Main" className="order-3 w-full md:order-none md:w-auto">
          <NavLinks />
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
