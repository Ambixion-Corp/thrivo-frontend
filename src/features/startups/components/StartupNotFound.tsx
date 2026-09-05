"use client";

import Link from "next/link";
import { Building2, ArrowLeft, Search } from "lucide-react";

export function StartupNotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
      <div className="glass-panel border border-border shadow-2xl rounded-3xl p-8 md:p-12 text-center max-w-lg w-full space-y-6">
        {/* Glow Icon Container */}
        <div className="mx-auto h-20 w-20 rounded-3xl bg-gradient-to-tr from-primary/20 to-primary/20 border border-primary/30 flex items-center justify-center text-primary shadow-sm">
          <Building2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
            Startup Profile Not Found
          </h2>
          <p className="text-sm text-muted-foreground font-medium leading-relaxed">
            The startup portfolio you are attempting to view does not exist, has
            been restricted, or was moved to another location.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/startups"
            className="btn-premium active-squish py-3 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <Search className="w-4 h-4" /> Browse Startup Directory
          </Link>

          <Link
            href="/dashboard"
            className="glass-panel active-squish py-3 px-6 rounded-xl border border-border font-bold text-sm text-muted-foreground hover:text-foreground hover:border-border/60 transition-transform transition-opacity flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <ArrowLeft className="w-4 h-4" /> Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
