"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Plus, MessageSquare, User } from "lucide-react";

export function MobileNav() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/feed", icon: Home },
    { name: "Explore", href: "/search", icon: Search },
    { name: "Post", href: "/add", icon: Plus, isFab: true },
    { name: "Inbox", href: "/messages", icon: MessageSquare },
    { name: "Profile", href: "/profile", icon: User },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-[#09090B]/95 backdrop-blur-2xl border-t border-white/[0.08] px-2 pb-safe">
      <div className="grid h-full w-full grid-cols-5 items-center mx-auto">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname?.startsWith(item.href));

          if (item.isFab) {
            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center justify-center"
                aria-label="Post Pitch"
              >
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-[#2EE59D] via-[#38BDF8] to-[#A855F7] text-black flex items-center justify-center shadow-[0_0_18px_rgba(46,229,157,0.4)] active:scale-95 transition-transform">
                  <Plus className="w-5 h-5 stroke-[2.75]" />
                </div>
              </Link>
            );
          }

          return (
            <Link
              key={item.name}
              href={item.href}
              className="relative inline-flex flex-col items-center justify-center group transition-colors rounded-xl py-1 active:bg-white/5 min-w-0"
            >
              <item.icon
                className={`w-5 h-5 mb-0.5 transition-all shrink-0 ${
                  isActive
                    ? "text-white"
                    : "text-zinc-500 group-hover:text-zinc-300"
                }`}
                strokeWidth={isActive ? 2.4 : 1.9}
              />
              <span
                className={`text-[10px] font-medium tracking-tight truncate max-w-full px-0.5 transition-all ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-zinc-500 group-hover:text-zinc-300"
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
