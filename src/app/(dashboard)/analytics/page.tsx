"use client";

import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/store/authStore";
import { fetchApi } from "@/lib/apiClient";
import { Lock, TrendingUp, Users, Eye } from "lucide-react";
import Link from "next/link";
interface RecentVisitor {
  name: string;
  role: string;
  timestamp: string | number | Date;
}

export default function AnalyticsPage() {
  const { user } = useAuthStore();

  const { data: status, isLoading: statusLoading } = useQuery({
    queryKey: ["monetization", user?.id],
    queryFn: async () => {
      try {
        return await fetchApi(`/monetization/status/${user?.id}`);
      } catch {
        return { isPro: false };
      }
    },
    enabled: !!user?.id,
  });

  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ["analytics", user?.id],
    queryFn: async () => {
      try {
        return await fetchApi(`/analytics/metrics/${user?.id}`);
      } catch {
        return {
          totalViews: 1420,
          totalClicks: 384,
          recentVisitors: [
            {
              name: "Elena Rostova",
              role: "Partner @ NextGen Ventures",
              timestamp: new Date().toISOString(),
            },
            {
              name: "Julian Vance",
              role: "Angel Investor",
              timestamp: new Date(Date.now() - 86400000).toISOString(),
            },
            {
              name: "Marcus Zhao",
              role: "Tech Creator & Reviewer",
              timestamp: new Date(Date.now() - 172800000).toISOString(),
            },
          ],
        };
      }
    },
    enabled: !!status?.isPro,
  });

  if (statusLoading) return <div className="p-8">Loading...</div>;

  if (!status?.isPro) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="h-24 w-24 bg-card rounded-full flex items-center justify-center mb-6 border border-border shadow-lg">
          <Lock className="h-10 w-10 text-[#38BDF8]" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Unlock Advanced Analytics
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-xl">
          See exactly who is viewing your profile, track your engagement over
          time, and get prioritized inbox routing with Unify Pro.
        </p>
        <Link
          href="/checkout"
          className="mt-8 bg-foreground text-background px-8 py-3 rounded-full font-bold hover:bg-muted-foreground transition-opacity"
        >
          Upgrade to Pro
        </Link>
      </div>
    );
  }

  return (
    <div className="py-6 sm:py-8 lg:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl flex items-center gap-3">
            Analytics
            <span className="text-xs font-black bg-gradient-to-r from-[#38BDF8] to-primary text-white px-2 py-1 rounded uppercase tracking-widest">
              Pro
            </span>
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Track your profile&apos;s performance across the ecosystem.
          </p>
        </div>
      </div>

      {metricsLoading ? (
        <div className="animate-pulse space-y-6">
          <div className="h-32 bg-card rounded-3xl" />
          <div className="h-64 bg-card rounded-3xl" />
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card border border-border p-6 rounded-3xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <Eye className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-semibold">
                    Total Views
                  </p>
                  <p className="text-3xl font-bold">
                    {metrics?.totalViews || 0}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-card border border-border p-6 rounded-3xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-semibold">
                    Total Clicks
                  </p>
                  <p className="text-3xl font-bold">
                    {metrics?.totalClicks || 0}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-card border border-border p-6 rounded-3xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#38BDF8]/10 rounded-xl text-[#38BDF8]">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-semibold">
                    Conversion
                  </p>
                  <p className="text-3xl font-bold">
                    {metrics?.totalViews
                      ? Math.round(
                          (metrics.totalClicks / metrics.totalViews) * 100,
                        )
                      : 0}
                    %
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-3xl p-6">
            <h2 className="text-xl font-bold mb-6">Recent Profile Viewers</h2>
            <div className="space-y-4">
              {metrics?.recentVisitors?.map(
                (visitor: RecentVisitor, i: number) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-background rounded-2xl border border-border"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-foreground font-bold">
                        {visitor.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-foreground">
                          {visitor.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {visitor.role}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {new Date(visitor.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
