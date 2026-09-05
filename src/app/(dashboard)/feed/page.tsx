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
      {/* Role Switcher - Flow Layout instead of Absolute Overlaps */}
      <div className="w-full max-w-[450px] mx-auto pt-24 px-4 flex justify-end z-40 relative">
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-card  border border-border hover:bg-secondary transition-opacity shadow-lg min-h-[48px]"
          >
            <Eye className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-bold text-foreground uppercase tracking-wider">
              {currentRole.label}
            </span>
            <ChevronDown className="w-3 h-3 text-muted-foreground" />
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full right-0 mt-2 w-40 bg-card  border border-border rounded-2xl overflow-hidden shadow-2xl flex flex-col py-1 z-50">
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
                  className={`px-4 py-3 text-xs font-bold uppercase tracking-wider text-left transition-opacity min-h-[48px] flex items-center ${
                    currentRoleId === r.id
                      ? `${r.color} shadow-inner`
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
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
