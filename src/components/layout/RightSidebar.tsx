"use client";

import { TrendingUp, Users, ChevronRight, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface TrendingStartup {
  id: string;
  name: string;
  badge: string;
  sector: string;
  tag: string;
}

interface TrendingConnect {
  id: string;
  name: string;
  role: string;
  firm: string;
  initials: string;
}

const TRENDING_STARTUPS: TrendingStartup[] = [
  {
    id: "1",
    name: "Synthetix AI",
    badge: "SX",
    sector: "Agentic Workflows",
    tag: "$1.8M Seed",
  },
  {
    id: "2",
    name: "Veloce Robotics",
    badge: "VR",
    sector: "Humanoid Logistics",
    tag: "YC W25",
  },
  {
    id: "3",
    name: "Aether Cloud",
    badge: "AC",
    sector: "Decentralized Compute",
    tag: "98% Match",
  },
];

const RECOMMENDED_CONNECTS: TrendingConnect[] = [
  {
    id: "1",
    name: "Marc Andreessen",
    role: "General Partner",
    firm: "a16z",
    initials: "MA",
  },
  {
    id: "2",
    name: "Roelof Botha",
    role: "Managing Partner",
    firm: "Sequoia",
    initials: "RB",
  },
  {
    id: "3",
    name: "Mia Chang",
    role: "Creator & Host",
    firm: "Tech Unbox",
    initials: "MC",
  },
];

export function RightSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div
      className={`hidden lg:flex lg:flex-col lg:sticky lg:top-0 lg:h-screen shrink-0 lg:border-l lg:border-border lg:bg-background/50 lg:backdrop-blur-md transition-all duration-300 relative ${
        isCollapsed ? "lg:w-16" : "lg:w-80"
      }`}
    >
      {/* Header */}
      <div
        className={`flex h-16 shrink-0 items-center border-b border-border/50 transition-all ${isCollapsed ? "px-0 justify-center" : "px-5 justify-between"}`}
      >
        {!isCollapsed ? (
          <>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
              <h2 className="text-xs font-bold text-foreground tracking-tight">
                Live Ecosystem
              </h2>
              <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 font-bold ml-1">
                Realtime
              </span>
            </div>
            <button
              onClick={() => setIsCollapsed(true)}
              title="Collapse sidebar"
              className="p-1 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        ) : (
          <button
            onClick={() => setIsCollapsed(false)}
            title="Expand sidebar"
            className="w-full flex justify-center p-2 hover:bg-white/5 text-zinc-400 hover:text-[#38BDF8] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      <div
        className={`flex flex-1 flex-col overflow-y-auto no-scrollbar py-4 gap-4 transition-all ${isCollapsed ? "px-2 items-center" : "px-4"}`}
      >
        {/* Trending Startups Widget */}
        <div
          className={`rounded-2xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm flex flex-col ${isCollapsed ? "p-2" : "p-4"}`}
        >
          {!isCollapsed && (
            <div className="flex items-center justify-between mb-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-300">
                <TrendingUp className="h-3.5 w-3.5 text-[#38BDF8]" />
                Hot Deal Flow
              </div>
              <span className="text-[10px] text-zinc-500 font-semibold">
                Top 3
              </span>
            </div>
          )}
          <div className="space-y-3">
            {TRENDING_STARTUPS.map((startup) => (
              <Link
                key={startup.id}
                href="/startups"
                className={`flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-all group ${isCollapsed ? "justify-center" : ""}`}
              >
                <div className="h-9 w-9 shrink-0 rounded-lg bg-gradient-to-br from-[#38BDF8]/20 to-[#2563EB]/20 border border-[#38BDF8]/30 flex items-center justify-center font-bold text-[#38BDF8] text-xs group-hover:scale-105 transition-transform">
                  {startup.badge}
                </div>
                {!isCollapsed && (
                  <div className="flex flex-col flex-1 overflow-hidden min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-foreground group-hover:text-[#38BDF8] truncate transition-colors">
                        {startup.name}
                      </span>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#38BDF8]/10 text-[#38BDF8] shrink-0">
                        {startup.tag}
                      </span>
                    </div>
                    <span className="text-[11px] text-muted-foreground truncate">
                      {startup.sector}
                    </span>
                  </div>
                )}
              </Link>
            ))}
          </div>
          {!isCollapsed && (
            <Link
              href="/startups"
              className="block mt-3 pt-2.5 border-t border-zinc-800/60 text-[11px] font-bold text-center text-[#38BDF8] hover:underline"
            >
              Explore All Pitches &rarr;
            </Link>
          )}
        </div>

        {/* Recommended Connections Widget */}
        <div
          className={`rounded-2xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm flex flex-col ${isCollapsed ? "p-2" : "p-4"}`}
        >
          {!isCollapsed && (
            <div className="flex items-center justify-between mb-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-300">
                <Users className="h-3.5 w-3.5 text-[#60A5FA]" />
                Top Connections
              </div>
              <span className="text-[10px] text-zinc-500 font-semibold">
                Active
              </span>
            </div>
          )}
          <div className="space-y-3">
            {RECOMMENDED_CONNECTS.map((person) => (
              <Link
                key={person.id}
                href="/investors"
                className={`flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-all group ${isCollapsed ? "justify-center" : ""}`}
              >
                <div className="h-9 w-9 shrink-0 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold text-xs text-zinc-200 group-hover:border-[#60A5FA] transition-colors">
                  {person.initials}
                </div>
                {!isCollapsed && (
                  <div className="flex flex-col flex-1 overflow-hidden min-w-0">
                    <span className="text-xs font-bold text-foreground group-hover:text-[#60A5FA] truncate transition-colors">
                      {person.name}
                    </span>
                    <span className="text-[11px] text-muted-foreground truncate">
                      {person.role} • {person.firm}
                    </span>
                  </div>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
