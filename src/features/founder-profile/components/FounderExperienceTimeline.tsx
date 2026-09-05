"use client";

import { ExperienceItem } from "../types";
import { Briefcase, Calendar, MapPin, Award } from "lucide-react";

interface FounderExperienceTimelineProps {
  experience: ExperienceItem[];
}

export function FounderExperienceTimeline({
  experience,
}: FounderExperienceTimelineProps) {
  if (!experience || experience.length === 0) {
    return (
      <div className="glass-panel p-8 rounded-3xl text-center text-muted-foreground">
        No experience details available.
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-2xl glass-panel border border-primary/30 text-primary">
          <Briefcase className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl font-extrabold text-foreground tracking-tight">
            Career & Experience History
          </h3>
          <p className="text-xs text-muted-foreground">
            Track record of leadership positions, past ventures, and liquidity
            events.
          </p>
        </div>
      </div>

      <div className="relative pl-6 sm:pl-8 border-l-2 border-border space-y-8">
        {experience.map((item) => (
          <div key={item.id} className="relative group">
            {/* Timeline Dot Indicator */}
            <div
              className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 transition-transform transition-opacity duration-300 ${
                item.isCurrent
                  ? "bg-primary border-[#121212] shadow-sm"
                  : item.isExit
                    ? "bg-primary border-[#121212] shadow-sm"
                    : "bg-card border-zinc-600"
              }`}
            />

            {/* Timeline Card Content */}
            <div className="glass-panel p-6 sm:p-7 rounded-3xl relative transition-transform transition-opacity duration-300 hover:border-border/60 hover:shadow-sm">
              {/* Exit Highlight Banner */}
              {item.isExit && item.exitDetails && (
                <div className="mb-4 p-3 rounded-2xl bg-primary/10 border border-primary/30 flex items-center gap-2.5 text-primary">
                  <Award className="w-5 h-5 shrink-0" />
                  <span className="text-xs sm:text-sm font-extrabold tracking-wide">
                    {item.exitDetails}
                  </span>
                </div>
              )}

              {/* Role & Company Title */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div>
                  <h4 className="text-lg font-extrabold text-foreground tracking-tight flex items-center gap-2">
                    {item.role}
                    <span className="text-primary font-bold">
                      @ {item.companyName}
                    </span>
                  </h4>
                </div>

                <div className="flex items-center gap-3 text-xs text-muted-foreground font-medium">
                  <div className="flex items-center gap-1 bg-secondary px-2.5 py-1 rounded-md border border-border">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>
                      {item.startDate} —{" "}
                      {item.isCurrent ? "Present" : item.endDate}
                    </span>
                  </div>

                  {item.location && (
                    <div className="flex items-center gap-1 hidden sm:flex">
                      <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                      <span>{item.location}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              {item.description && (
                <p className="text-foreground/80 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
              )}

              {/* Highlights Bullet List */}
              {item.highlights && item.highlights.length > 0 && (
                <ul className="space-y-1.5 pt-2 border-t border-border">
                  {item.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2"
                    >
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
