"use client";

import { CapTableSummary as CapTableSummaryType } from "../types";
import { PieChart, Shield } from "lucide-react";

interface CapTableSummaryProps {
  capTable: CapTableSummaryType;
}

const CATEGORY_COLORS: Record<
  string,
  { bg: string; text: string; bar: string }
> = {
  Founders: { bg: "bg-primary/10", text: "text-primary", bar: "bg-primary" },
  Investors: { bg: "bg-primary/10", text: "text-primary", bar: "bg-primary" },
  ESOP: {
    bg: "bg-indigo-500/10",
    text: "text-indigo-400",
    bar: "bg-indigo-500",
  },
  Advisors: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    bar: "bg-amber-500",
  },
};

export function CapTableSummary({ capTable }: CapTableSummaryProps) {
  if (!capTable || !capTable.breakdown || capTable.breakdown.length === 0) {
    return null;
  }

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8 border border-border space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
            <PieChart className="w-5 h-5 text-primary" /> Cap Table Ownership
            Breakdown
          </h3>
          <p className="text-xs text-muted-foreground font-medium">
            Equity distribution across founders, institutional investors, and
            option pools.
          </p>
        </div>

        {capTable.lastValuationCapFormatted && (
          <div className="px-4 py-2 rounded-xl bg-card border border-border text-right shrink-0">
            <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider block">
              Last Valuation Cap
            </span>
            <span className="text-lg font-extrabold text-gradient">
              {capTable.lastValuationCapFormatted}
            </span>
          </div>
        )}
      </div>

      {/* Stacked Equity Distribution Bar */}
      <div className="space-y-2">
        <div className="h-4 w-full rounded-full overflow-hidden flex bg-card p-0.5 border border-border">
          {capTable.breakdown.map((item) => {
            const colors = CATEGORY_COLORS[item.category] || {
              bar: "bg-zinc-500",
            };
            return (
              <div
                key={item.category}
                style={{ width: `${item.percentage}%` }}
                className={`h-full ${colors.bar} first:rounded-l-full last:rounded-r-full transition-transform transition-opacity duration-500`}
                title={`${item.category}: ${item.percentage}%`}
              />
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-muted-foreground pt-1">
          {capTable.breakdown.map((item) => {
            const colors = CATEGORY_COLORS[item.category] || {
              text: "text-muted-foreground",
              bar: "bg-zinc-500",
            };
            return (
              <div key={item.category} className="flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${colors.bar}`} />
                <span>{item.category}:</span>
                <span className={`font-extrabold ${colors.text}`}>
                  {item.formattedPercentage}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Cards Breakdown Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        {capTable.breakdown.map((item) => {
          const colors = CATEGORY_COLORS[item.category] || {
            bg: "bg-secondary",
            text: "text-foreground",
            bar: "bg-zinc-400",
          };

          return (
            <div
              key={item.category}
              className={`p-4 rounded-2xl border border-border space-y-2 ${colors.bg}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-extrabold uppercase tracking-wide ${colors.text}`}
                >
                  {item.category}
                </span>
                <span className="text-sm font-extrabold text-foreground">
                  {item.formattedPercentage}
                </span>
              </div>

              {item.shareholderNames && item.shareholderNames.length > 0 ? (
                <div className="space-y-1 pt-1 border-t border-border">
                  <span className="text-[10px] text-muted-foreground font-semibold uppercase block">
                    Key Entities
                  </span>
                  <p className="text-xs text-muted-foreground font-medium truncate">
                    {item.shareholderNames.join(",")}
                  </p>
                </div>
              ) : (
                <p className="text-[11px] text-muted-foreground font-medium">
                  Standard allocation
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* ESOP Protection Note */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t border-border font-medium">
        <Shield className="w-4 h-4 text-primary shrink-0" />
        <span>
          Includes reserved ESOP option pool of {capTable.esopReservedPercent}%
          for key hires.
        </span>
      </div>
    </div>
  );
}
