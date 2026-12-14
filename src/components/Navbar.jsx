
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "All Tiles", href: "/all-tiles" },
  { name: "My Profile", href: "/my-profile" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#faf9f6]/95 backdrop-blur-md border-b border-[#e9e4da]">
      <nav className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 h-[82px] flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#8b7355] text-white flex items-center justify-center rounded-sm text-xl font-serif">
            T
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-[0.12em] text-[#292820]">
              TERRA
            </h1>
            <p className="text-[9px] tracking-[0.3em] text-[#8b7355]">
              TILE GALLERY
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#625e54] hover:text-[#a17c52] transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Login */}
        <div className="hidden md:block">
          <Link
            href="/login"
            className="flex items-center gap-2 bg-[#292820] text-white px-6 py-3 text-sm hover:bg-[#8b7355] transition-colors"
          >
            Login
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#292820] p-2"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-[#faf9f6] border-t border-[#e9e4da] px-6 py-6 space-y-5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-[#625e54] hover:text-[#a17c52]"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 bg-[#292820] text-white px-5 py-3 text-sm"
          >
            Login <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}
