"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        
        {/* Logo */}
        <Link href="/" className="font-serif text-xl font-bold text-black no-underline tracking-tight">
          Charity
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className={`text-sm font-medium transition-colors ${pathname === "/" ? "text-black border-b-2 border-black pb-1" : "text-gray-500 hover:text-black"}`}>
            Browse
          </Link>
          <Link href="/donate" className={`text-sm font-medium transition-colors ${pathname === "/donate" ? "text-black border-b-2 border-black pb-1" : "text-gray-500 hover:text-black"}`}>
            Donate
          </Link>
          <Link href="/donate" className="btn-primary !py-2 !px-5 text-sm">
            Give Now
          </Link>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 border border-gray-200"
          aria-label="Toggle menu"
        >
          <span className="block w-5 h-0.5 bg-black" />
          <span className="block w-5 h-0.5 bg-black" />
          <span className="block w-5 h-0.5 bg-black" />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-6 flex flex-col gap-5">
          <Link href="/" onClick={() => setMenuOpen(false)} className="text-base font-medium text-black no-underline">
            Browse
          </Link>
          <Link href="/donate" onClick={() => setMenuOpen(false)} className="text-base font-medium text-black no-underline">
            Donate
          </Link>
          <Link href="/donate" onClick={() => setMenuOpen(false)} className="btn-primary text-center">
            Give Now
          </Link>
        </div>
      )}
    </nav>
  );
}