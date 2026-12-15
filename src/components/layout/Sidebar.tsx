"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  Clapperboard,
  Compass,
  BarChart2,
  Users,
  Sparkles,
  ShoppingBag,
  MessageSquare,
  Plus,
  Settings,
  LogOut,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";

const navigation = [
  { name: "Home", href: "/feed", icon: Home, exact: true },
  { name: "Pitch Reels", href: "/startups/1", icon: Clapperboard },
  { name: "Explore", href: "/search", icon: Compass },
  { name: "Startups", href: "/founders", icon: BarChart2 },
  { name: "Investors", href: "/investors", icon: Users },
  { name: "Creators", href: "/creators", icon: Sparkles },
  { name: "Marketplace", href: "/products", icon: ShoppingBag },
  { name: "Messages", href: "/messages", icon: MessageSquare, badge: 3 },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuthStore();

  return (
    <aside className="hidden lg:flex lg:w-60 lg:flex-col lg:h-full shrink-0 border-r border-white/[0.08] bg-[#09090B] px-4 py-5 justify-between select-none">
      <div className="space-y-6">
        {/* Top UNIFY Brand Mark (Exact Slide 1 Match) */}
        <Link href="/feed" className="flex items-center gap-2.5 px-2 group">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-[#2EE59D] via-[#38BDF8] to-[#A855F7] p-[2px] shadow-[0_0_20px_rgba(46,229,157,0.25)] group-hover:scale-105 transition-transform">
            <div className="h-full w-full bg-[#09090B] rounded-[10px] flex items-center justify-center">
              <span className="font-black text-sm bg-gradient-to-tr from-[#2EE59D] via-[#38BDF8] to-[#A855F7] bg-clip-text text-transparent">
                U
              </span>
            </div>
          </div>
          <span className="text-lg font-extrabold tracking-wider text-white">
            UNIFY
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="space-y-1">
          {navigation.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname === item.href || pathname?.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white/[0.08] text-white font-semibold shadow-sm"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-zinc-400 group-hover:text-white"
                    }`}
                    strokeWidth={isActive ? 2.2 : 1.8}
                  />
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-zinc-200">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* + Post Pitch Gradient Pill CTA (Exact Slide 1 Match) */}
        <div className="pt-1">
          <Link
            href="/add"
            className="w-full py-3 px-4 rounded-full bg-gradient-to-r from-[#2EE59D] via-[#38BDF8] to-[#A855F7] text-black font-bold text-xs flex items-center justify-center gap-1.5 shadow-[0_6px_24px_rgba(46,229,157,0.28)] hover:brightness-110 active:scale-[0.99] transition-all"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Post Pitch</span>
          </Link>
        </div>
      </div>

      {/* Bottom Profile Card (Exact Slide 1 Obsidian Footer) */}
      <div className="pt-4 border-t border-white/[0.07] space-y-2">
        <div className="flex items-center justify-between px-2 py-1.5 rounded-2xl hover:bg-white/[0.04] transition-colors">
          <Link href="/profile" className="flex items-center gap-2.5 min-w-0">
            <div className="relative h-9 w-9 rounded-full overflow-hidden border border-white/15 shrink-0 bg-zinc-900">
              <Image
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80"
                alt={user?.name || "Alex Rivera"}
                fill
                sizes="36px"
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">
                {user?.name || "Obsidian"}
              </p>
              <p className="text-[10px] font-mono text-zinc-500 truncate">
                #09090B • {user?.role || "founder"}
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-1 shrink-0">
            <Link
              href="/settings"
              title="Settings"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Settings className="w-3.5 h-3.5" />
            </Link>
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => logout()}
                title="Sign Out"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
