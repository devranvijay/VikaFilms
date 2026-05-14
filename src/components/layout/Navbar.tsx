"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { name: "Work",     href: "#portfolio" },
  { name: "Services", href: "#services"  },
  { name: "About",    href: "#about"     },
  { name: "Process",  href: "#process"   },
  { name: "Contact",  href: "#contact"   },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-[#080808]/96 border-b border-white/[0.07]"
          : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-8 md:px-14 h-[68px]">

        {/* Logo */}
        <Link
          href="/"
          className="font-display text-[0.85rem] tracking-[0.32em] text-text shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          VIKA <span className="text-gold">F</span>ILMS
        </Link>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-sans text-[0.62rem] font-medium tracking-[0.2em] uppercase
                text-text-muted hover:text-text transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:block shrink-0">
          <Link
            href="#contact"
            className="font-sans font-medium text-[0.62rem] tracking-[0.2em] uppercase
              border border-white/[0.18] text-text px-5 py-2.5
              hover:bg-white hover:border-white hover:text-black
              transition-all duration-300"
          >
            Book a Film
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-end gap-[6px] w-7 h-5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-[1px] bg-text transition-all duration-300 ${mobileOpen ? "w-full rotate-45 translate-y-[7px]" : "w-full"}`} />
          <span className={`block h-[1px] bg-text transition-all duration-300 ${mobileOpen ? "opacity-0 w-0" : "w-3/4"}`} />
          <span className={`block h-[1px] bg-text transition-all duration-300 ${mobileOpen ? "w-full -rotate-45 -translate-y-[7px]" : "w-full"}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#080808] border-t border-white/[0.07] px-8 pt-8 pb-10 flex flex-col gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-sans text-sm font-medium tracking-[0.2em] uppercase
                text-text-muted hover:text-text transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            className="font-sans font-medium text-[0.62rem] tracking-[0.2em] uppercase
              border border-white/[0.18] text-text px-6 py-3.5 text-center
              hover:bg-white hover:text-black transition-all duration-300 mt-2"
            onClick={() => setMobileOpen(false)}
          >
            Book a Film
          </Link>
        </div>
      )}
    </header>
  );
}
