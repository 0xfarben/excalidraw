"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

export interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  logo: ReactNode;
  links: NavLink[];
  actions?: ReactNode;
  menuIcon: ReactNode;
  closeIcon: ReactNode;
}

export const Navbar = ({
  logo,
  links,
  actions,
  menuIcon,
  closeIcon,
}: NavbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full border-b border-[#e7edf2] bg-white"

    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <div onClick={() => setMenuOpen(false)}>{logo}</div>

        <nav className="hidden items-center gap-9 text-sm font-medium text-[#4d5865] md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#2463eb]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {actions}
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-lg border border-[#dbe5ed] p-2 text-[#4d5865] transition-colors hover:border-[#2463eb] hover:text-[#2463eb] md:hidden"
          >
            {menuOpen ? closeIcon : menuIcon}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-[#e7edf2] bg-white px-4 py-3 text-sm font-semibold text-[#4d5865] shadow-md md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-3 hover:bg-[#edf7ff] hover:text-[#2463eb]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
