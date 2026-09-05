"use client";

import { FounderMetrics } from "../types";
import { TrendingUp, DollarSign, Building2, Rocket, Lock } from "lucide-react";

interface FounderMetricsGridProps {
  metrics: FounderMetrics;
  isRestricted?: boolean;
  onRequestAccess?: () => void;
}

export function FounderMetricsGrid({
  metrics,
  isRestricted = false,
  onRequestAccess,
}: FounderMetricsGridProps) {
  const cards = [
    {
      id: "total-raised",
      label: "Total Raised",
      value: metrics.totalRaisedFormatted,
      icon: TrendingUp,
      iconColor: "text-primary",
      gradientValue: true,
      subtitle: `${metrics.startupsFoundedCount} ventures launched`,
    },
    {
      id: "combined-arr",
      label: "Combined ARR",
      value: metrics.combinedArrFormatted,
      icon: DollarSign,
      iconColor: "text-primary",
      gradientValue: false,
      subtitle: "Across active startups",
    },
    {
      id: "active-startups",
      label: "Active Startups",
      value: metrics.activeStartupsCount.toString(),
      icon: Building2,
      iconColor: "text-cyan-400",
      gradientValue: false,
      subtitle: "Currently building",
    },
    {
      id: "exits",
      label: "Track Record / Exits",
      value: `${metrics.exitsCount} Exit${metrics.exitsCount === 1 ? "" : "s"}`,
      icon: Rocket,
      iconColor: "text-primary",
      gradientValue: false,
      subtitle: "Acquisitions & liquidity",
    },
  ];

  return (
    <div className="relative w-full mb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.id}
              className={`glass-panel p-6 rounded-3xl relative overflow-hidden transition-transform transition-opacity duration-300 hover:border-border/60 hover:shadow-sm group ${
                isRestricted ? "select-none" : ""
              }`}
            >
              {/* Card Ambient Glow Spot */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-transform transition-opacity duration-500 pointer-events-none" />

              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                  {card.label}
                </span>
                <div className="p-2.5 rounded-2xl bg-secondary border border-border group-hover:border-border/60 transition-opacity">
                  <Icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
              </div>

              <div className="space-y-1">
                <div
                  className={`text-2xl sm:text-3xl font-black tracking-tight ${
                    isRestricted
                      ? "blur-md text-muted-foreground select-none"
                      : card.gradientValue
                        ? "text-gradient"
                        : "text-foreground"
                  }`}
                >
                  {isRestricted ? "$XX.XM" : card.value}
                </div>
                <p className="text-xs text-muted-foreground font-medium">
                  {card.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* NDA Restriction Overlay (If locked for guests) */}
      {isRestricted && (
        <div className="absolute inset-0 bg-background backdrop-blur-md rounded-3xl border border-border flex flex-col items-center justify-center p-6 text-center z-10 shadow-2xl">
          <div className="w-12 h-12 rounded-2xl glass-panel border border-primary/30 flex items-center justify-center mb-3 shadow-sm">
            <Lock className="w-6 h-6 text-primary" />
          </div>
          <h4 className="text-lg font-extrabold text-foreground tracking-tight mb-1">
            Private Financial Metrics
          </h4>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mb-4 leading-relaxed">
            Detailed financial metrics and venture revenue data are locked
            behind NDA for verified investors.
          </p>
          {onRequestAccess && (
            <button
              onClick={onRequestAccess}
              className="btn-premium active-squish text-xs sm:text-sm px-6 py-2.5 font-bold shadow-lg"
            >
              Request Investor Access
            </button>
          )}
        </div>
      )}
    </div>
  );
}
