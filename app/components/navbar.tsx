
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { name: "Myths", href: "/myths" },
  { name: "Gods", href: "/gods" },
  { name: "Heroes", href: "/heroes" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="relative z-50 w-full bg-[#030613] border-b border-white/10">

      <div className="h-[76px] md:h-[90px] lg:h-[100px] flex items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/logo.svg"
            alt="Mythos"
            width={90}
            height={90}
            priority
            className="w-[65px] h-[65px] md:w-[80px] md:h-[80px] lg:w-[90px] lg:h-[90px] object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-3 lg:gap-7">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="
                px-4 lg:px-5 py-2
                border border-white/15
                rounded-full
                text-white text-base lg:text-lg tracking-wide
                transition-all duration-300 ease-in-out
                hover:bg-white/10
                hover:border-white/50
                hover:shadow-[0_0_12px_rgba(255,255,255,0.08)]
              "
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col justify-center items-center gap-[6px] w-11 h-11 border border-white/20 rounded-full"
        >
          <span
            className={`w-5 h-px bg-white transition-transform duration-300 ${
              menuOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`w-5 h-px bg-white transition-transform duration-300 ${
              menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-5 pb-5 pt-2 gap-3">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="
                w-full px-5 py-3
                border border-white/15
                rounded-xl
                text-white text-base tracking-wide
                transition-colors duration-300
                hover:bg-white/10
                hover:border-white/40
              "
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>

    </nav>
  );
}
