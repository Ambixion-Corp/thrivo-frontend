"use client";

import { useState } from "react";
import {
  Search,
  LogIn,
  ShoppingBag,
  X,
  Home,
  Briefcase,
  CircleDollarSign,
  Sparkles,
  Package,
  BarChart3,
  MessageSquare,
  Bell,
  PlusSquare,
  User,
  Settings,
  LogOut,
  Zap,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NotificationDropdown } from "./NotificationDropdown";
import { useCartStore, selectTotalItems } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useCommandPaletteStore } from "@/store/commandPaletteStore";

const mobileNavLinks = [
  { name: "Pitch Reels Feed", href: "/feed", icon: Home },
  { name: "Startups", href: "/founders", icon: Briefcase },
  { name: "Investors & Deals", href: "/investors", icon: CircleDollarSign },
  { name: "Creators", href: "/creators", icon: Sparkles },
  { name: "Marketplace", href: "/products", icon: ShoppingBag },
  { name: "Orders & Escrow", href: "/orders", icon: Package },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Messages", href: "/messages", icon: MessageSquare },
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Post Pitch", href: "/add", icon: PlusSquare },
  { name: "Profile", href: "/profile", icon: User },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Header() {
  const pathname = usePathname();
  const { isAuthenticated, user, logout, setRole } = useAuthStore();
  const { items, openDrawer } = useCartStore();
  const openCommandPalette = useCommandPaletteStore((s) => s.open);
  const totalItems = selectTotalItems({ items } as never);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 flex h-14 w-full shrink-0 items-center justify-between gap-2 border-b border-white/[0.08] bg-[#09090B]/95 backdrop-blur-xl px-3.5 sm:px-6">
        {/* Left on Mobile (< lg): Circular Avatar Button (Exact Slide 1 iPhone Header) */}
        <div className="flex items-center gap-2.5 lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            className="relative h-8 w-8 rounded-full overflow-hidden border border-white/25 bg-zinc-900 focus:outline-none"
            aria-label="Open menu"
          >
            <Image
              src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=160&auto=format&fit=crop&q=80"
              alt="Profile Menu"
              fill
              sizes="32px"
              className="object-cover"
              unoptimized
            />
          </button>
        </div>

        {/* Center on Mobile (< lg): UNIFY Wordmark (Exact Slide 1 iPhone Header) */}
        <Link
          href="/feed"
          className="lg:hidden absolute left-1/2 -translate-x-1/2 text-sm font-extrabold tracking-[0.14em] text-white"
        >
          UNIFY
        </Link>

        {/* Left/Center on Desktop (>= lg): Quick Search Bar */}
        <button
          type="button"
          onClick={openCommandPalette}
          className="hidden lg:flex flex-1 max-w-md min-w-0 items-center text-left py-2 px-3.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20 group transition-colors h-9"
        >
          <Search className="h-3.5 w-3.5 mr-2.5 text-zinc-400 group-hover:text-white transition-colors shrink-0" />
          <span className="text-xs text-zinc-400 group-hover:text-zinc-200 transition-colors truncate">
            Search startups, pitch reels, investors...
          </span>
          <kbd className="ml-auto inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 shrink-0">
            ⌘K
          </kbd>
        </button>

        {/* Right Actions: Search + Cart + Bell (Exact Slide 1 iPhone & Desktop Match) */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0 ml-auto">
          <button
            type="button"
            onClick={openCommandPalette}
            className="lg:hidden p-2 rounded-full text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={openDrawer}
            className="relative p-2 rounded-full text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            {totalItems > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#2EE59D] text-[8px] font-black text-black">
                {totalItems > 9 ? "9+" : totalItems}
              </span>
            )}
          </button>

          <NotificationDropdown />

          {!isAuthenticated && (
            <Link
              href="/login"
              className="hidden sm:flex items-center gap-1.5 rounded-full bg-white text-black px-3 py-1.5 text-xs font-bold shrink-0"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </header>

      {/* Mobile Navigation Drawer (< lg) */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[82vw] bg-[#09090B] border-r border-white/10 h-full flex flex-col justify-between overflow-y-auto p-4 shadow-2xl">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 mb-3 border-b border-white/10">
                <Link
                  href="/feed"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="flex items-center gap-2"
                >
                  <div className="h-7 w-7 rounded-lg bg-gradient-to-tr from-[#2EE59D] via-[#38BDF8] to-[#A855F7] p-[1.5px]">
                    <div className="h-full w-full bg-[#09090B] rounded-[6px] flex items-center justify-center font-black text-xs text-white">
                      U
                    </div>
                  </div>
                  <span className="text-base font-extrabold tracking-wider text-white">
                    UNIFY
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Quick Role Switcher on Mobile */}
              {user && (
                <div className="mb-4 p-2.5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                    Active View Mode
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      ["founder", "investor", "creator", "consumer"] as const
                    ).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={`px-2 py-1.5 rounded-xl text-[11px] font-bold capitalize transition-colors ${
                          user.role === r
                            ? "bg-gradient-to-r from-[#2EE59D] to-[#38BDF8] text-black"
                            : "bg-black/40 text-zinc-400 hover:text-white"
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* All Navigation Links */}
              <nav className="space-y-1">
                {mobileNavLinks.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/feed" && pathname?.startsWith(item.href));
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileDrawerOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                        isActive
                          ? "bg-white/10 text-white"
                          : "text-zinc-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <item.icon className="w-4 h-4 shrink-0" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Pro + Logout */}
            <div className="pt-4 mt-4 border-t border-white/10 space-y-3">
              <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#2EE59D]" />
                  <div>
                    <p className="text-xs font-bold text-white">Unify Pro</p>
                    <p className="text-[10px] text-zinc-400">
                      Unlock deep metrics
                    </p>
                  </div>
                </div>
                <Link
                  href="/checkout"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#2EE59D] to-[#38BDF8] text-black font-bold text-[10px]"
                >
                  Upgrade
                </Link>
              </div>

              {isAuthenticated && user && (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileDrawerOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-bold"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out ({user.name})
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
