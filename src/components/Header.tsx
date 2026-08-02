"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-offwhite/95 shadow-sm backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="container-architect flex h-20 items-center justify-between">
        <Link href="/" className="group">
          <div className="flex flex-col leading-none transition duration-300 group-hover:scale-105">
            <span className="font-display text-3xl font-bold tracking-tight text-deepgreen-800">
              GreennBugg
            </span>
            <span className="mt-1 text-[11px] uppercase tracking-[0.35em] text-gold-600">
              House Deziign
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-9 lg:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="relative text-[15px] font-medium text-charcoal-800 transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-gold-500 after:transition-all after:duration-300 hover:text-deepgreen-700 hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close Menu" : "Open Menu"}
          onClick={() => setMenuOpen((o) => !o)}
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition hover:bg-gray-100 lg:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-charcoal-900/10 bg-offwhite lg:hidden"
        >
          <div className="container-architect flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-[15px] font-medium text-charcoal-800 transition-colors hover:bg-deepgreen-700/5 hover:text-deepgreen-700"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
