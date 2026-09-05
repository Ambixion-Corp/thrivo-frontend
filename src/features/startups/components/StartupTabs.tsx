"use client";

import { motion } from "framer-motion";
import { Presentation, TrendingUp, Users, Lock } from "lucide-react";

export type StartupTabId = "overview" | "metrics" | "team" | "dataroom";

interface StartupTabsProps {
  activeTab: StartupTabId;
  setActiveTab: (tab: StartupTabId) => void;
}

const TABS = [
  { id: "overview" as const, label: "Overview & Pitch", icon: Presentation },
  { id: "metrics" as const, label: "Metrics & Traction", icon: TrendingUp },
  { id: "team" as const, label: "Team & Advisors", icon: Users },
  { id: "dataroom" as const, label: "Investor Data Room", icon: Lock },
];

export function StartupTabs({ activeTab, setActiveTab }: StartupTabsProps) {
  return (
    <div className="sticky top-4 z-30 w-full glass-panel p-1.5 rounded-2xl border border-border shadow-xl overflow-x-auto no-scrollbar">
      <div className="flex items-center gap-1.5 min-w-max" role="tablist">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-bold active-squish transition-opacity duration-200 ${
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-zinc-200 hover:bg-secondary"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="startupTabUnderline"
                  className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/20 border border-primary/40 rounded-xl shadow-sm"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <Icon
                className={`w-4 h-4 relative z-10 ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
