export function StartupProfileSkeleton() {
  return (
    <div className="max-w-6xl mx-auto pb-16 px-4 sm:px-6 lg:px-8 pt-4 space-y-8 animate-pulse">
      {/* Hero Banner Skeleton */}
      <div className="glass-panel rounded-3xl overflow-hidden border border-border bg-background">
        <div className="h-48 md:h-64 w-full bg-card" />
        <div className="px-6 md:px-10 pb-8 -mt-16 md:-mt-20 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
            <div className="h-24 w-24 md:h-28 md:w-28 rounded-2xl bg-card border border-border shrink-0" />
            <div className="space-y-3 flex-1">
              <div className="h-8 w-48 bg-card rounded-lg" />
              <div className="h-4 w-96 max-w-full bg-card rounded" />
              <div className="h-3 w-64 bg-card rounded" />
            </div>
          </div>
          <div className="flex gap-2 pt-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-6 w-16 bg-secondary rounded-lg" />
            ))}
          </div>
        </div>
      </div>

      {/* Tabs Skeleton */}
      <div className="h-12 w-full glass-panel rounded-2xl bg-background border border-border" />

      {/* Content Skeleton Grid */}
      <div className="space-y-6">
        <div className="aspect-video w-full glass-panel rounded-3xl bg-background border border-border" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-48 glass-panel rounded-3xl bg-background border border-border" />
          <div className="h-48 glass-panel rounded-3xl bg-background border border-border" />
        </div>
      </div>
    </div>
  );
}
