"use client";

import { Search, LogIn, ShoppingBag } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { NotificationDropdown } from "./NotificationDropdown";
import { useCartStore, selectTotalItems } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useCommandPaletteStore } from "@/store/commandPaletteStore";

export function Header() {
  const { isAuthenticated, user } = useAuthStore();
  const { items, openDrawer } = useCartStore();
  const openCommandPalette = useCommandPaletteStore((s) => s.open);
  const totalItems = selectTotalItems({ items } as never);

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-border bg-background/80 backdrop-blur-md px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        {/* Search Bar / Quick Launcher */}
        <button
          type="button"
          onClick={openCommandPalette}
          className="relative flex flex-1 items-center text-left py-2 px-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/40 group transition-colors my-2"
        >
          <Search
            className="h-4 w-4 mr-2.5 text-muted-foreground group-hover:text-[#38BDF8] transition-colors"
            aria-hidden="true"
          />
          <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors hidden sm:inline">
            Quick search startups, investors, products...
          </span>
          <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors sm:hidden">
            Search...
          </span>
          <kbd className="ml-auto hidden sm:inline-flex items-center gap-1 rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[10px] font-mono font-bold text-muted-foreground">
            ⌘K
          </kbd>
        </button>

        <div className="flex items-center gap-x-3 sm:gap-x-4 lg:gap-x-5">
          {/* Shopping Cart Button */}
          <button
            type="button"
            onClick={openDrawer}
            className="relative p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
            title="Shopping Cart"
          >
            <span className="sr-only">Open cart</span>
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-[10px] font-black text-black shadow-md animate-in zoom-in">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </button>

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
                    {user.name?.charAt(0).toUpperCase() || "U"}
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
