"use client";

import { useState } from "react";
import { StartupProfile, DataRoomAccessState } from "../types";
import { CapTableSummary } from "./CapTableSummary";
import {
  Lock,
  TrendingUp,
  ShieldCheck,
  ArrowUpRight,
  Crown,
} from "lucide-react";
import Link from "next/link";

interface StartupMetricsTabProps {
  startup: StartupProfile;
}

export function StartupMetricsTab({ startup }: StartupMetricsTabProps) {
  const [accessState, setAccessState] = useState<DataRoomAccessState>(
    startup.dataRoom?.accessState || "none",
  );

  const handleRequestAccess = () => {
    // Simulate access request state flow
    const rand = Math.random();
    if (rand > 0.66) {
      setAccessState("upgrade_required");
    } else if (rand > 0.33) {
      setAccessState("pending");
    } else {
      setAccessState("approved");
    }
  };

  const { publicMetricsDetails, privateMetrics } = startup;

  return (
    <div className="space-y-10">
      {/* 1. Public Metrics Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-foreground tracking-tight flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" /> Public Metrics &
            Highlights
          </h2>
          <span className="text-xs text-muted-foreground font-medium">
            Verified Public Data
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="glass-panel p-5 rounded-2xl border border-border space-y-1">
            <span className="text-[11px] font-bold text-muted-foreground uppercase">
              Founded
            </span>
            <p className="text-2xl font-black text-foreground">
              {publicMetricsDetails?.foundedYear ||
                startup.foundedYear ||
                "2023"}
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-border space-y-1">
            <span className="text-[11px] font-bold text-muted-foreground uppercase">
              Team Size
            </span>
            <p className="text-2xl font-black text-foreground">
              {publicMetricsDetails?.teamSize || "12"}
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-border space-y-1">
            <span className="text-[11px] font-bold text-muted-foreground uppercase">
              Total Raised
            </span>
            <p className="text-2xl font-black text-gradient">
              {publicMetricsDetails?.totalRaisedFormatted || "$5.5M"}
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-border space-y-1">
            <span className="text-[11px] font-bold text-muted-foreground uppercase">
              Runway
            </span>
            <p className="text-2xl font-black text-primary">
              {publicMetricsDetails?.runwayMonths
                ? `${publicMetricsDetails.runwayMonths} mos`
                : "18 mos"}
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-border space-y-1 col-span-2">
            <span className="text-[11px] font-bold text-muted-foreground uppercase">
              Lead Investors
            </span>
            <p className="text-sm font-bold text-foreground truncate">
              {publicMetricsDetails?.leadInvestors?.join(",") ||
                "Sequoia Capital, YC"}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Cap Table Breakdown */}
      {startup.capTable && <CapTableSummary capTable={startup.capTable} />}

      {/* 3. Gated Private Growth & Financial Metrics Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-foreground tracking-tight flex items-center gap-2">
            <Lock className="w-5 h-5 text-primary" /> Private Financials &
            Growth Unit Economics
          </h2>
          <span className="text-xs text-muted-foreground font-medium">
            NDA Protection Gated
          </span>
        </div>

        <div className="relative glass-panel rounded-3xl border border-border overflow-hidden min-h-[320px]">
          {/* Blurred/Unlocked Data Grid */}
          <div
            className={`grid grid-cols-2 sm:grid-cols-3 gap-6 p-6 md:p-8 transition-transform transition-opacity duration-500 ${
              accessState !== "approved"
                ? "blur-md opacity-25 select-none pointer-events-none"
                : ""
            }`}
          >
            {privateMetrics && privateMetrics.length > 0 ? (
              privateMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="glass-panel p-5 rounded-2xl border border-border space-y-1"
                >
                  <span className="text-xs font-semibold text-muted-foreground">
                    {metric.label}
                  </span>
                  <p className="text-2xl font-extrabold text-foreground">
                    {metric.value}
                  </p>
                  {metric.change && (
                    <span className="text-[10px] font-bold text-primary block">
                      {metric.change}
                    </span>
                  )}
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center text-muted-foreground py-6">
                No private metrics listed.
              </div>
            )}

            {accessState === "approved" && (
              <div className="col-span-2 sm:col-span-3 pt-6 border-t border-border">
                <Link
                  href={`/startups/${startup.id}/dataroom`}
                  className="btn-premium active-squish w-full py-4 flex items-center justify-center font-bold text-base gap-2"
                >
                  Enter Secure Data Room Vault{" "}
                  <ArrowUpRight className="w-5 h-5" />
                </Link>
              </div>
            )}
          </div>

          {/* Gating Lock Overlay */}
          {accessState !== "approved" && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background backdrop-blur-xs p-6">
              <div className="glass-panel border border-white/15 shadow-2xl rounded-3xl p-6 text-center max-w-md w-full space-y-4 relative overflow-hidden bg-[#1e1e1e]/90">
                {accessState === "upgrade_required" && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-yellow-500" />
                )}

                <div
                  className={`mx-auto h-12 w-12 rounded-2xl flex items-center justify-center ${
                    accessState === "upgrade_required"
                      ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      : "bg-primary/20 text-primary border border-primary/30"
                  }`}
                >
                  {accessState === "upgrade_required" ? (
                    <Crown className="h-6 w-6" />
                  ) : (
                    <Lock className="h-6 w-6" />
                  )}
                </div>

                {accessState === "none" && (
                  <>
                    <div className="space-y-1">
                      <h3 className="text-lg font-extrabold text-foreground">
                        Investor Access Required
                      </h3>
                      <p className="text-xs text-muted-foreground font-medium">
                        Detailed monthly MRR, ARR, CAC, LTV, and unit economics
                        are protected under NDA.
                      </p>
                    </div>
                    <button
                      onClick={handleRequestAccess}
                      className="btn-premium active-squish w-full py-3 text-sm font-bold flex items-center justify-center gap-2"
                    >
                      <ShieldCheck className="w-4 h-4" /> Request Data Room
                      Access
                    </button>
                  </>
                )}

                {accessState === "pending" && (
                  <>
                    <div className="space-y-1">
                      <h3 className="text-lg font-extrabold text-foreground">
                        Request Submitted
                      </h3>
                      <p className="text-xs text-muted-foreground font-medium">
                        Your NDA request has been sent to the founding team. You
                        will be notified upon approval.
                      </p>
                    </div>
                    <button
                      disabled
                      className="w-full rounded-xl bg-card text-muted-foreground py-3 text-sm font-semibold cursor-not-allowed border border-border"
                    >
                      Awaiting Founder Approval
                    </button>
                  </>
                )}

                {accessState === "upgrade_required" && (
                  <>
                    <div className="space-y-1">
                      <h3 className="text-lg font-extrabold text-amber-400 flex items-center justify-center gap-1.5">
                        <Crown className="w-5 h-5" /> Unify Pro Required
                      </h3>
                      <p className="text-xs text-muted-foreground font-medium">
                        You have exhausted your free monthly investor requests.
                        Upgrade to Unify Pro for unlimited data room access.
                      </p>
                    </div>

                    <button className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-black text-sm active-squish shadow-sm transition-transform transition-opacity">
                      Upgrade to Unify Pro
                    </button>

                    <button
                      onClick={() => setAccessState("none")}
                      className="text-xs text-muted-foreground hover:text-foreground transition-opacity"
                    >
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
