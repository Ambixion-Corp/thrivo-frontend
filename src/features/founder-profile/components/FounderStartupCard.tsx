"use client";

import Image from "next/image";
import { FounderStartup } from "../types";
import {
  Building2,
  Lock,
  FileText,
  TrendingUp,
  DollarSign,
  Users,
  ShieldAlert,
  ArrowUpRight,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";

interface FounderStartupCardProps {
  startup: FounderStartup;
  onRequestDeckAccess?: (startupId: string) => void;
}

export function FounderStartupCard({
  startup,
  onRequestDeckAccess,
}: FounderStartupCardProps) {
  const { user } = useAuthStore();
  const isInvestor = user?.role === "investor";

  // Venture status style helper
  const getStatusBadge = (status: FounderStartup["status"]) => {
    switch (status) {
      case "Active":
        return "bg-primary/10 text-primary border-primary/30";
      case "Acquired":
        return "bg-primary/10 text-primary border-primary/30";
      case "Stealth":
        return "bg-blue-500/10 text-blue-400 border-blue-500/30";
      default:
        return "bg-card text-muted-foreground border-border";
    }
  };

  return (
    <div className="glass-panel p-6 sm:p-7 rounded-3xl relative overflow-hidden transition-transform transition-opacity duration-300 hover:border-primary/40 hover:shadow-sm flex flex-col justify-between group">
      {/* Top Ambient Glow */}
      <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-transform transition-opacity duration-500 pointer-events-none" />

      <div>
        {/* Startup Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/20 border border-border flex items-center justify-center overflow-hidden shrink-0 shadow-lg relative">
              {startup.logoUrl ? (
                <Image
                  src={startup.logoUrl}
                  alt={startup.name}
                  width={56}
                  height={56}
                  className="object-cover w-full h-full"
                />
              ) : (
                <Building2 className="w-7 h-7 text-primary" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-extrabold text-foreground tracking-tight group-hover:text-primary transition-opacity">
                  {startup.name}
                </h3>
              </div>
              <p className="text-xs font-semibold text-primary">
                {startup.username} • {startup.role}
              </p>
            </div>
          </div>

          {/* Status Badge */}
          <span
            className={`text-xs font-extrabold px-3 py-1 rounded-full border uppercase tracking-wider ${getStatusBadge(
              startup.status,
            )}`}
          >
            {startup.status}
          </span>
        </div>

        {/* One Liner & Description */}
        <h4 className="text-base font-bold text-foreground mb-2 leading-snug">
          {startup.oneLiner}
        </h4>
        <p className="text-muted-foreground text-sm leading-relaxed mb-5 line-clamp-3">
          {startup.description}
        </p>

        {/* Tag Badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-foreground bg-secondary px-2.5 py-1 rounded-md border border-border">
            {startup.stage}
          </span>
          {startup.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-extrabold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-1 rounded-md border border-primary/20"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* High-Level Metrics Summary */}
        <div className="grid grid-cols-2 gap-3 mb-6 p-4 rounded-2xl bg-background border border-border">
          {startup.metrics.raised && (
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-primary" /> Total Raised
              </span>
              <p className="text-sm font-extrabold text-foreground">
                {startup.metrics.raised}
              </p>
            </div>
          )}
          {startup.metrics.arr && (
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-primary" /> ARR
              </span>
              <p className="text-sm font-extrabold text-primary">
                {startup.metrics.arr}
              </p>
            </div>
          )}
          {startup.metrics.users && (
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                <Users className="w-3 h-3 text-cyan-400" /> Users / Traction
              </span>
              <p className="text-sm font-extrabold text-foreground">
                {startup.metrics.users}
              </p>
            </div>
          )}
          {startup.metrics.growthRate && (
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-primary" /> Growth
              </span>
              <p className="text-sm font-extrabold text-primary">
                {startup.metrics.growthRate}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Pitch Deck / Data Room CTA Box */}
      <div className="pt-4 border-t border-border flex items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest block mb-0.5">
            Data Room
          </span>
          <p className="text-xs font-semibold text-foreground/80">
            {startup.isDeckAvailable ? "Pitch Deck Available" : "Deck Archived"}
          </p>
        </div>

        {startup.isDeckAvailable && (
          <>
            {!startup.isDeckNdaLocked || isInvestor ? (
              <a
                href={startup.deckUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium active-squish text-xs px-4 py-2.5 font-bold flex items-center gap-1.5 shadow-md"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Deck</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <button
                onClick={() => onRequestDeckAccess?.(startup.id)}
                className="glass-panel active-squish hover:border-primary/50 text-xs px-4 py-2.5 font-bold text-foreground flex items-center gap-1.5 transition-opacity"
              >
                <Lock className="w-3.5 h-3.5 text-primary" />
                <span>Request NDA Deck</span>
              </button>
            )}
          </>
        )}

        {!startup.isDeckAvailable && (
          <div className="px-3 py-1.5 rounded-lg bg-secondary border border-border flex items-center gap-1.5 text-muted-foreground text-xs font-semibold">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Private</span>
          </div>
        )}
      </div>
    </div>
  );
}
