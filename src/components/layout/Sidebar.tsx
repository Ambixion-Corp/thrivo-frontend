"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Briefcase,
  CircleDollarSign,
  Settings,
  MessageSquare,
  Sparkles,
  Bell,
  PlusSquare,
  User,
  LogOut,
  Zap,
  ShoppingBag,
  Package,
  BarChart3,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import {
  useNotificationStore,
  selectUnreadCount,
} from "@/store/notificationStore";

const navigation = [
  { name: "Home", href: "/feed", icon: Home },
  { name: "Startups", href: "/startups", icon: Briefcase },
  { name: "Investors", href: "/investors", icon: CircleDollarSign },
  { name: "Creators", href: "/creators", icon: Sparkles },
  { name: "Marketplace", href: "/products", icon: ShoppingBag },
  { name: "Orders", href: "/orders", icon: Package },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Messages", href: "/messages", icon: MessageSquare, badge: 3 },
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Create", href: "/add", icon: PlusSquare },
  { name: "Profile", href: "/profile", icon: User },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { notifications } = useNotificationStore();
  const unreadCount = selectUnreadCount({ notifications });

  return (
    <div className="hidden lg:flex lg:w-64 lg:flex-col lg:sticky lg:top-0 lg:h-screen shrink-0 lg:border-r lg:border-border lg:bg-background/80 lg:backdrop-blur-md">
      {/* Logo Section */}
      <div className="flex h-16 shrink-0 items-center justify-between px-6 border-b border-white/5">
        <Link href="/feed" className="flex items-center gap-2 group">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-[#38BDF8] to-[#2563EB] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <span className="text-black font-bold text-lg leading-none tracking-tighter">
              U
            </span>
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Unify
          </span>
        </Link>
        <div className="px-2 py-0.5 rounded-full bg-[#38BDF8]/10 border border-[#38BDF8]/20 text-[10px] font-bold text-[#38BDF8]">
          v1.0
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex flex-1 flex-col overflow-y-auto no-scrollbar px-3 py-2 justify-between">
        <nav className="flex-1 space-y-0.5">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/feed" && pathname?.startsWith(item.href));

            const badgeValue =
              item.name === "Notifications"
                ? unreadCount > 0
                  ? unreadCount > 9
                    ? "9+"
                    : unreadCount
                  : undefined
                : item.badge;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-[#38BDF8]/10 text-[#38BDF8] shadow-[0_0_15px_rgba(56,189,248,0.15)] border-l-2 border-[#38BDF8]"
                    : "text-zinc-400 hover:text-foreground hover:bg-secondary/40"
                }`}
              >
                <div className="flex items-center gap-x-3">
                  <item.icon
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                      isActive
                        ? "text-[#38BDF8]"
                        : "text-zinc-400 group-hover:text-foreground"
                    }`}
                    aria-hidden="true"
                    strokeWidth={isActive ? 2.25 : 1.75}
                  />
                  <span>{item.name}</span>
                </div>
                {badgeValue && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                      isActive
                        ? "bg-[#38BDF8] text-black"
                        : "bg-white/10 text-zinc-300"
                    }`}
                  >
                    {badgeValue}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Pro Banner - Compact & Non-overflowing */}
        <div className="mt-2 mb-1 p-2.5 rounded-xl bg-gradient-to-br from-[#38BDF8]/10 via-[#2563EB]/10 to-transparent border border-[#38BDF8]/20 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
            <div>
              <p className="text-xs font-bold text-[#38BDF8] leading-none">
                Unify Pro
              </p>
              <p className="text-[10px] text-zinc-400 mt-0.5 leading-none">
                Analytics & Deals
              </p>
            </div>
          </div>
          <Link
            href="/checkout"
            className="py-1 px-2.5 rounded-lg bg-[#38BDF8] text-black font-extrabold text-[10px] hover:brightness-110 transition-all shrink-0"
          >
            Upgrade
          </Link>
        </div>
      </div>

      {/* Bottom Actions & User Profile */}
      <div className="p-2.5 border-t border-border space-y-1.5 shrink-0">
        <Link
          href="/settings"
          className={`flex w-full items-center gap-x-3 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-200 ${
            pathname?.startsWith("/settings")
              ? "bg-[#38BDF8]/10 text-[#38BDF8] font-semibold border border-[#38BDF8]/20"
              : "text-muted-foreground hover:bg-secondary hover:text-foreground"
          }`}
        >
          <Settings className="h-4 w-4 shrink-0" aria-hidden="true" />
          Settings
        </Link>

        {isAuthenticated && user && (
          <div className="flex items-center justify-between p-1.5 px-2 rounded-xl bg-white/5 border border-white/5">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#38BDF8] to-[#2563EB] flex items-center justify-center font-bold text-black text-xs shrink-0">
                {user.name?.charAt(0) || "U"}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-foreground truncate leading-tight">
                  {user.name}
                </p>
                <p className="text-[9px] text-muted-foreground uppercase leading-tight font-mono">
                  {user.role}
                </p>
              </div>
            </div>
            <button
              onClick={() => logout()}
              title="Sign Out"
              className="p-1 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-colors shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
