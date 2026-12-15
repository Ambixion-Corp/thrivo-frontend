"use client";

import { useState } from "react";
import Link from "next/link";
import { Feed } from "@/features/feed/components/Feed";
import { FounderStoriesBar } from "@/features/feed/components/FounderStoriesBar";
import { ContextualDealSheetCard } from "@/components/layout/RightSidebar";
import { UserRole } from "@/features/feed/types";
import { useAuthStore } from "@/store/authStore";
import { useActiveDealStore } from "@/store/activeDealStore";

export default function Home() {
  const authUser = useAuthStore((state) => state.user);
  const [localRole] = useState<UserRole>("founder");
  const { setMobileSheetOpen } = useActiveDealStore();

  const currentRoleId = authUser?.role || localRole;

  return (
    <div className="w-full min-h-full bg-[#09090B] px-2.5 sm:px-5 py-3 sm:py-4 space-y-4">
      {/* Mobile Top Category Pills (Exact Slide 1 iPhone Sub-Header: Pitch Reels | Messages | Founders) */}
      <div className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
        <button
          type="button"
          className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white shrink-0"
        >
          Pitch Reels
        </button>
        <Link
          href="/messages"
          className="px-3.5 py-1.5 rounded-full bg-transparent hover:bg-white/5 text-xs font-medium text-zinc-400 hover:text-white shrink-0 transition-colors"
        >
          Messages
        </Link>
        <Link
          href="/founders"
          className="px-3.5 py-1.5 rounded-full bg-transparent hover:bg-white/5 text-xs font-medium text-zinc-400 hover:text-white shrink-0 transition-colors"
        >
          Founders
        </Link>
        <button
          type="button"
          onClick={() => setMobileSheetOpen(true)}
          className="ml-auto px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-[#2EE59D] shrink-0"
        >
          Deal Sheet
        </button>
      </div>

      {/* Top Founder Stories Bar (Exact Slide 1 Full-Width Bento Header) */}
      <FounderStoriesBar />

      {/* Main 2-Column Workspace Below Stories: Center 9:16 Pitch Reels Stage + Right Contextual Deal Sheet */}
      <div className="flex items-start gap-5 w-full">
        {/* Center 9:16 Vertical Pitch Reels Stage Card */}
        <div className="flex-1 min-w-0 rounded-3xl bg-[#0E0E12]/90 border border-white/[0.07] py-4 sm:py-6 px-2 sm:px-6 flex flex-col items-center">
          <Feed key={currentRoleId} role={currentRoleId} />
        </div>

        {/* Right Sticky Contextual Deal Sheet (Exact Slide 1 Right Panel) */}
        <ContextualDealSheetCard />
      </div>
    </div>
  );
}
