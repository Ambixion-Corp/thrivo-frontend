"use client";

import { useState } from "react";
import { Feed } from "@/features/feed/components/Feed";
import { UserRole } from "@/features/feed/types";
import { Eye, ChevronDown } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function Home() {
  const authUser = useAuthStore((state) => state.user);
  const setAuthRole = useAuthStore((state) => state.setRole);

  const [localRole, setLocalRole] = useState<UserRole>("founder");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const currentRoleId = authUser?.role || localRole;

  const roles: { id: UserRole; label: string; color: string }[] = [
    { id: "founder", label: "Founder", color: "bg-white text-black" },
    { id: "investor", label: "Investor", color: "bg-primary text-black" },
    { id: "creator", label: "Creator", color: "bg-primary text-black" },
    { id: "consumer", label: "Consumer", color: "bg-blue-500 text-foreground" },
  ];

  const currentRole = roles.find((r) => r.id === currentRoleId)!;

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-4rem)] flex flex-col bg-background">
      {/* Feed Top Control Bar */}
      <div className="w-full max-w-[480px] mx-auto pt-4 pb-2 px-4 flex items-center justify-between z-30 shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
          <span className="text-xs font-bold text-foreground tracking-tight">
            Feed Stream
          </span>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20">
            {currentRole.label} View
          </span>
        </div>

        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-700 hover:border-[#38BDF8] transition-colors shadow-sm"
          >
            <Eye className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span className="text-xs font-bold text-foreground uppercase tracking-wider">
              {currentRole.label}
            </span>
            <ChevronDown className="w-3 h-3 text-muted-foreground" />
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full right-0 mt-2 w-40 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col py-1 z-50">
              {roles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => {
                    if (authUser) {
                      setAuthRole(r.id);
                    } else {
                      setLocalRole(r.id);
                    }
                    setIsDropdownOpen(false);
                  }}
                  className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-left transition-colors flex items-center ${
                    currentRoleId === r.id
                      ? "bg-[#38BDF8]/20 text-[#38BDF8]"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        {/* We add key={currentRoleId} to force remount and reset infinite query when role changes */}
        <Feed key={currentRoleId} role={currentRoleId} />
      </div>
    </div>
  );
}
