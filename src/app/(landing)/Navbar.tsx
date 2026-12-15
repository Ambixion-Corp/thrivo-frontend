"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Compass } from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#38BDF8] to-[#2563EB] flex items-center justify-center shadow-lg shadow-[#38BDF8]/20 group-hover:scale-105 transition-transform">
              <span className="text-black font-black text-lg leading-none">
                U
              </span>
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">
              Unify
            </span>
          </Link>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-5">
            <Link
              href="/feed"
              className="text-sm font-semibold text-zinc-300 hover:text-[#38BDF8] transition-colors flex items-center gap-1.5"
            >
              <Compass className="w-4 h-4 text-[#38BDF8]" />
              Explore App
            </Link>
            <Link
              href="/login"
              className="text-sm font-semibold text-foreground/80 hover:text-foreground transition-colors px-3 py-2"
            >
              Log In
            </Link>
            <Link href="/signup" className="text-sm btn-premium">
              Join Unify
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <Link
              href="/login"
              className="text-xs font-bold text-zinc-300 hover:text-white px-3 py-2 rounded-lg bg-white/5 border border-white/10"
            >
              Sign In
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-muted-foreground hover:text-foreground p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-secondary transition-colors"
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
        <div className="md:hidden bg-[#0A0F1A]/95 backdrop-blur-2xl border-b border-white/10 text-foreground animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="px-4 pt-3 pb-6 space-y-3">
            <Link
              href="/feed"
              className="w-full text-center py-3 text-[#38BDF8] bg-[#38BDF8]/10 border border-[#38BDF8]/20 rounded-xl font-bold min-h-[48px] flex items-center justify-center gap-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Compass className="w-4 h-4" />
              Explore Live Feed
            </Link>
            <Link
              href="/login"
              className="w-full text-center py-3 text-foreground/90 hover:text-foreground bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors font-semibold min-h-[48px] flex items-center justify-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="w-full text-center py-3 btn-premium min-h-[48px] flex items-center justify-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Join Unify Free
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
