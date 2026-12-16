"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavLinks } from "./nav-links";

const iconButton =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink " +
  "transition-[background-color,scale] duration-150 ease-out hover:bg-surface-petal motion-safe:active:scale-[0.96]";

/**
 * The phone menu: a button that opens a side drawer. The drawer is a native modal <dialog>, which traps focus,
 * closes on Escape and returns focus to the menu button. Styles live in globals.css (.drawer).
 */
export function MobileNav() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    dialog.current?.showModal();
    setOpen(true);
  };
  const hide = () => dialog.current?.close();

  // If the window grows past the phone breakpoint while the drawer is open, close it.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (wide.matches) dialog.current?.close();
    };
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className={`${iconButton} md:hidden`}
      >
        <Menu aria-hidden="true" size={22} strokeWidth={2} />
        <span className="sr-only">Menu</span>
      </button>

      <dialog
        id="mobile-menu"
        ref={dialog}
        aria-label="Menu"
        className="drawer md:hidden"
        onClose={() => setOpen(false)}
        // A click on the dialog element itself (not its content) is a click on the backdrop.
        onClick={(event) => {
          if (event.target === event.currentTarget) hide();
        }}
      >
        <div className="flex h-full flex-col gap-lg p-lg">
          <div className="flex items-center justify-between">
            <p className="font-display text-h3 font-semibold">Menu</p>
            <button type="button" onClick={hide} className={iconButton}>
              <X aria-hidden="true" size={22} strokeWidth={2} />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          {/* A different name from the desktop nav: landmark names must be unique on the page. */}
          <nav aria-label="Main menu">
            <NavLinks layout="column" onNavigate={hide} />
          </nav>
        </div>
      </dialog>
    </>
  );
}
