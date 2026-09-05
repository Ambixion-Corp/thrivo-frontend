"use client";

import Link from "next/link";
import { UserX, ArrowLeft, Compass } from "lucide-react";

interface FounderNotFoundProps {
  id: string;
}

export function FounderNotFound({ id }: FounderNotFoundProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[65vh] px-4 text-center py-16">
      <div className="glass-panel border border-border rounded-3xl p-8 sm:p-12 max-w-lg w-full shadow-sm  relative overflow-hidden">
        {/* Glow Accent Ambient Spots */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-primary/15 rounded-full blur-3xl pointer-events-none" />

        {/* Icon */}
        <div className="w-20 h-20 rounded-2xl glass-panel border border-primary/30 flex items-center justify-center mx-auto mb-6 shadow-xl relative z-10">
          <UserX className="w-10 h-10 text-primary" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-3">
          Founder Profile Not Found
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8">
          We couldn&apos;t locate a founder profile matching ID{" "}
          <code className="text-primary bg-secondary border border-border px-2 py-0.5 rounded font-mono text-xs">
            {id}
          </code>
          . The profile may have been removed, made private, or the link is
          incorrect.
        </p>

        {/* Fallback Action CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/founders"
            className="btn-premium active-squish text-xs sm:text-sm px-6 py-3 font-bold flex items-center justify-center gap-2 shadow-lg"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Founders</span>
          </Link>
          <Link
            href="/"
            className="glass-panel active-squish text-xs sm:text-sm px-6 py-3 font-bold text-foreground/80 hover:text-foreground hover:border-border/60 flex items-center justify-center gap-2 rounded-xl transition-transform transition-opacity"
          >
            <ArrowLeft className="w-4 h-4 text-primary" />
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
