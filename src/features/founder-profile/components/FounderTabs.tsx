"use client";

import { motion } from "framer-motion";
import { Building2, Briefcase, Target } from "lucide-react";

export type FounderTabType = "startups" | "experience" | "thesis";

interface FounderTabsProps {
  activeTab: FounderTabType;
  onTabChange: (tab: FounderTabType) => void;
  startupsCount: number;
  experienceCount: number;
  hasThesis: boolean;
}

export function FounderTabs({
  activeTab,
  onTabChange,
  startupsCount,
  experienceCount,
  hasThesis,
}: FounderTabsProps) {
  const tabs = [
    {
      id: "startups" as FounderTabType,
      label: "Startups",
      count: startupsCount,
      icon: Building2,
    },
    {
      id: "experience" as FounderTabType,
      label: "About & Experience",
      count: experienceCount,
      icon: Briefcase,
    },
    {
      id: "thesis" as FounderTabType,
      label: "Investment Thesis",
      badge: hasThesis ? "Active" : undefined,
      icon: Target,
    },
  ];

  return (
    <div className="w-full border-b border-border mb-8 overflow-x-auto no-scrollbar">
      <div className="flex items-center gap-6 sm:gap-8 min-w-max">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`group flex items-center gap-2.5 pb-4 text-sm font-bold tracking-wide transition-transform transition-opacity duration-200 relative ${
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-zinc-200"
              }`}
            >
              <Icon
                className={`w-4 h-4 transition-opacity ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-muted-foreground"
                }`}
              />

              <span>{tab.label}</span>

              {tab.count !== undefined && (
                <span
                  className={`text-xs font-extrabold px-2 py-0.5 rounded-full transition-opacity ${
                    isActive
                      ? "bg-primary/20 text-primary border border-primary/30"
                      : "bg-secondary text-muted-foreground border border-border"
                  }`}
                >
                  {tab.count}
                </span>
              )}

              {tab.badge && (
                <span
                  className={`text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full ${
                    isActive
                      ? "bg-primary/20 text-primary border border-primary/30"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {tab.badge}
                </span>
              )}

              {/* Framer Motion Active Indicator Underline */}
              {isActive && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-primary shadow-sm"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
