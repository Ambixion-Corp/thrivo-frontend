"use client";

import { StartupProfile } from "../types";
import { PitchDeckViewer } from "./PitchDeckViewer";
import { AlertTriangle, Sparkles, PieChart, Info } from "lucide-react";

interface StartupOverviewTabProps {
  startup: StartupProfile;
}

export function StartupOverviewTab({ startup }: StartupOverviewTabProps) {
  const { pitch } = startup;

  return (
    <div className="space-y-10">
      {/* 1. Pitch Deck Showcase Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-foreground tracking-tight flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" /> Interactive Pitch Deck
          </h2>
          <span className="text-xs text-muted-foreground font-medium">
            {pitch?.slides?.length || 0} Slides Available
          </span>
        </div>

        <PitchDeckViewer
          slides={pitch?.slides || []}
          startupName={startup.name}
        />
      </section>

      {/* 2. Deep Mission & Company Overview Card */}
      <section className="glass-panel rounded-3xl p-6 md:p-8 space-y-4 border border-border">
        <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
          <Info className="w-5 h-5 text-primary" /> About {startup.name}
        </h3>
        <p className="text-base text-muted-foreground leading-relaxed font-normal">
          {startup.description}
        </p>
      </section>

      {/* 3. Problem vs Solution Split Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Problem Card */}
        <div className="rounded-3xl p-6 md:p-8 bg-red-500/5 border border-red-500/20 shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">The Problem</h3>
              <p className="text-xs text-red-300 font-medium">
                Market Friction & Pain Points
              </p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed font-medium">
            {pitch?.problemSummary || "Detailed problem statement loading..."}
          </p>

          {pitch?.problemPoints && pitch.problemPoints.length > 0 && (
            <ul className="space-y-2 pt-2 border-t border-red-500/15">
              {pitch.problemPoints.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-muted-foreground"
                >
                  <span className="text-red-400 font-bold">•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Solution Card */}
        <div className="rounded-3xl p-6 md:p-8 bg-primary/5 border border-primary/20 shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">
                The Solution
              </h3>
              <p className="text-xs text-primary font-medium">
                Unfair Advantage & Product
              </p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed font-medium">
            {pitch?.solutionSummary || "Detailed solution statement loading..."}
          </p>

          {pitch?.solutionPoints && pitch.solutionPoints.length > 0 && (
            <ul className="space-y-2 pt-2 border-t border-primary/15">
              {pitch.solutionPoints.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-muted-foreground"
                >
                  <span className="text-primary font-bold">✓</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 4. TAM / SAM / SOM Market Metrics */}
      {pitch?.marketSize && (
        <section className="glass-panel rounded-3xl p-6 md:p-8 border border-border space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <PieChart className="w-5 h-5 text-primary" /> Market Opportunity
              Breakdown
            </h3>
            <span className="text-xs text-muted-foreground font-medium">
              TAM / SAM / SOM Analysis
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* TAM */}
            <div className="glass-panel p-5 rounded-2xl border border-border space-y-2">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                TAM (Total Addressable)
              </span>
              <p className="text-3xl font-black text-gradient">
                {pitch.marketSize.tamFormatted}
              </p>
              <p className="text-[11px] text-muted-foreground font-medium">
                Global TAM Potential
              </p>
            </div>

            {/* SAM */}
            <div className="glass-panel p-5 rounded-2xl border border-border space-y-2">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                SAM (Serviceable Addressable)
              </span>
              <p className="text-3xl font-black text-gradient">
                {pitch.marketSize.samFormatted}
              </p>
              <p className="text-[11px] text-muted-foreground font-medium">
                Target Service Segment
              </p>
            </div>

            {/* SOM */}
            <div className="glass-panel p-5 rounded-2xl border border-border space-y-2">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                SOM (Obtainable Market)
              </span>
              <p className="text-3xl font-black text-gradient">
                {pitch.marketSize.somFormatted}
              </p>
              <p className="text-[11px] text-muted-foreground font-medium">
                3-Year Captured Market
              </p>
            </div>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed pt-2 border-t border-border font-medium">
            <span className="text-foreground font-bold">
              Calculation methodology:
            </span>{" "}
            {pitch.marketSize.description}
          </p>
        </section>
      )}
    </div>
  );
}
