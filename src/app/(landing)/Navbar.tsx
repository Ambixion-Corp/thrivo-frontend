"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-[#0a0a0a]/70  border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group active-squish"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary flex items-center justify-center shadow-sm group-hover:shadow-sm transition-transform transition-opacity">
              <span className="text-black font-extrabold text-xl">U</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">
              Unify
            </span>
          </Link>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/login"
              className="text-sm font-semibold text-foreground/80 hover:text-foreground transition-opacity active-squish"
            >
              Log In
            </Link>
            <Link href="/signup" className="text-sm btn-premium active-squish">
              Join Unify
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-muted-foreground hover:text-foreground p-3 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-lg hover:bg-secondary transition-opacity"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden  bg-background glass-panel border-b border-border text-foreground">
          <div className="px-4 pt-2 pb-6 space-y-4">
            <Link
              href="/login"
              className="block w-full text-center py-3 text-foreground/80 hover:text-foreground hover:bg-secondary rounded-xl transition-opacity font-semibold min-h-[48px] flex items-center justify-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="block w-full text-center py-3 btn-premium min-h-[48px] flex items-center justify-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Join Unify
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
