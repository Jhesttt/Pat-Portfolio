import Link from "next/link";
import { CodeHeart } from "@/components/brand/logo-marks";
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
          {/* The code heart logo, chosen by Patricia on 2026-12-17. Decorative here: the link text is her name. */}
          <CodeHeart className="size-9 shrink-0" />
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
