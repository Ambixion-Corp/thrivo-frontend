"use client";

import { Search, LogIn } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { NotificationDropdown } from "./NotificationDropdown";
import { useAuthStore } from "@/store/authStore";

export function Header() {
  const { user, isAuthenticated } = useAuthStore();

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-border bg-background/80 backdrop-blur-md px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        {/* Search Bar */}
        <form className="relative flex flex-1" action="/search" method="GET">
          <label htmlFor="search-field" className="sr-only">
            Search
          </label>
          <Search
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-muted-foreground ml-2"
            aria-hidden="true"
          />
          <input
            id="search-field"
            className="block h-full w-full border-0 py-0 pl-9 pr-12 text-foreground bg-transparent placeholder:text-muted-foreground focus:ring-0 sm:text-sm"
            placeholder="Search founders, startups, investors..."
            type="search"
            name="q"
          />
          <div className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 items-center pointer-events-none">
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 bg-white/5 border border-white/10 rounded">
              ⌘K
            </kbd>
          </div>
        </form>

        <div className="flex items-center gap-x-4 lg:gap-x-6">
          {/* Notifications */}
          <NotificationDropdown />

          {/* Separator */}
          <div
            className="hidden lg:block lg:h-6 lg:w-px lg:bg-border"
            aria-hidden="true"
          />

          {/* Profile or Login CTA */}
          {isAuthenticated && user ? (
            <Link
              href="/profile"
              className="flex items-center gap-2.5 p-1.5 rounded-full hover:bg-secondary/60 transition-colors group"
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#38BDF8] to-[#2563EB] p-[1.5px] shrink-0">
                {user.avatar ? (
                  <div className="w-full h-full rounded-full overflow-hidden relative">
                    <Image
                      src={user.avatar}
                      alt={user.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                ) : (
                  <div className="w-full h-full rounded-full bg-[#0F172A] flex items-center justify-center font-bold text-white text-xs">
                    {user.name?.charAt(0) || "U"}
                  </div>
                )}
              </div>
              <div className="hidden md:flex flex-col text-left">
                <span className="text-xs font-bold text-foreground leading-tight group-hover:text-[#38BDF8] transition-colors">
                  {user.name}
                </span>
                <span className="text-[10px] text-[#38BDF8] font-semibold uppercase tracking-wider">
                  {user.role}
                </span>
              </div>
            </Link>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-foreground/10"
            >
              <LogIn className="h-4 w-4" />
              <span className="hidden sm:inline">Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
