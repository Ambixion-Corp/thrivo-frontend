"use client";

export function FounderProfileSkeleton() {
  return (
    <div className="w-full max-w-5xl mx-auto py-6 sm:py-8 px-4 sm:px-6 lg:px-8 animate-pulse space-y-8">
      {/* Banner & Header Skeleton */}
      <div className="relative w-full mb-8">
        <div className="h-44 sm:h-56 md:h-64 w-full rounded-3xl bg-background border border-border mb-[-4rem] sm:mb-[-5rem]" />

        <div className="relative px-4 sm:px-8 flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5 text-center sm:text-left w-full">
            {/* Avatar Placeholder */}
            <div className="h-28 w-28 sm:h-36 sm:w-36 rounded-full bg-card border-2 border-primary/20 shrink-0 shadow-sm" />

            {/* Info Placeholder */}
            <div className="space-y-3 w-full max-w-lg">
              <div className="h-8 w-60 bg-card rounded-xl mx-auto sm:mx-0" />
              <div className="h-4 w-32 bg-primary/20 rounded-md mx-auto sm:mx-0" />
              <div className="h-4 w-full bg-card rounded-md" />
              <div className="flex gap-4 justify-center sm:justify-start pt-1">
                <div className="h-4 w-28 bg-background rounded" />
                <div className="h-4 w-32 bg-background rounded" />
              </div>
            </div>
          </div>

          {/* Action Buttons Placeholder */}
          <div className="flex gap-3 w-full md:w-auto min-w-[200px]">
            <div className="h-12 flex-1 md:w-32 bg-card rounded-xl" />
            <div className="h-12 flex-1 md:w-32 bg-background border border-border rounded-xl" />
          </div>
        </div>
      </div>

      {/* Metrics Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="glass-panel p-6 rounded-3xl space-y-3 border border-border"
          >
            <div className="flex justify-between items-center">
              <div className="h-3 w-24 bg-card rounded" />
              <div className="w-8 h-8 rounded-xl bg-card" />
            </div>
            <div className="h-7 w-28 bg-card rounded-lg" />
            <div className="h-3 w-32 bg-background rounded" />
          </div>
        ))}
      </div>

      {/* Tabs Skeleton */}
      <div className="flex gap-8 border-b border-border pb-4">
        <div className="h-5 w-24 bg-card rounded-md" />
        <div className="h-5 w-36 bg-background rounded-md" />
        <div className="h-5 w-32 bg-background rounded-md" />
      </div>

      {/* Startup Cards Skeleton Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="glass-panel p-6 sm:p-7 rounded-3xl space-y-4 border border-border"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-card shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="h-5 w-36 bg-card rounded" />
                <div className="h-3 w-24 bg-background rounded" />
              </div>
            </div>
            <div className="h-4 w-full bg-card rounded" />
            <div className="h-4 w-3/4 bg-secondary rounded" />
            <div className="flex gap-2 pt-2">
              <div className="h-6 w-16 bg-primary/10 rounded border border-primary/20" />
              <div className="h-6 w-16 bg-primary/10 rounded border border-primary/20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
