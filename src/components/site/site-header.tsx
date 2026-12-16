import Link from "next/link";
import { profile } from "@/content/profile";
import { MobileNav } from "./mobile-nav";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-2 px-md py-2 md:px-lg">
        <Link
          href="/"
          className="mr-auto inline-flex min-h-11 items-center gap-2 rounded-full pr-2 font-display font-semibold text-ink"
        >
          {/* Text monogram for now. TODO: swap in the logo once Patricia picks one (options on /styleguide). */}
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-surface-blush text-body-sm font-bold text-ink"
          >
            PA
          </span>
          <span className="text-body-lg">{profile.name}</span>
        </Link>
        {/* Phones get the menu button and side drawer instead. */}
        <nav aria-label="Main" className="hidden md:block">
          <NavLinks />
        </nav>
        <ThemeToggle />
        <MobileNav />
      </div>
    </header>
  );
}
