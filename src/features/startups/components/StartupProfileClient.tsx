"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getStartupById } from "../api/getStartup";
import { StartupProfile } from "../types";
import { StartupHero } from "./StartupHero";
import { StartupTabs, StartupTabId } from "./StartupTabs";
import { StartupOverviewTab } from "./StartupOverviewTab";
import { StartupMetricsTab } from "./StartupMetricsTab";
import { StartupTeamTab } from "./StartupTeamTab";
import { StartupDataRoomTab } from "./StartupDataRoomTab";
import { StartupProfileSkeleton } from "./StartupProfileSkeleton";
import { StartupNotFound } from "./StartupNotFound";

interface StartupProfileClientProps {
  initialData?: StartupProfile | null;
  id: string;
}

export function StartupProfileClient({
  initialData,
  id,
}: StartupProfileClientProps) {
  const [activeTab, setActiveTab] = useState<StartupTabId>("overview");

  const {
    data: startup,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["startup", id],
    queryFn: () => getStartupById(id),
    initialData,
  });

  if (isLoading) return <StartupProfileSkeleton />;
  if (error || !startup) return <StartupNotFound />;

  return (
    <div className="max-w-6xl mx-auto pb-16 px-4 sm:px-6 lg:px-8 pt-4 space-y-8">
      {/* Dark Luxury Hero Header */}
      <StartupHero
        startup={startup}
        onOpenPitchDeck={() => setActiveTab("overview")}
        onRequestDataRoom={() => setActiveTab("dataroom")}
      />

      {/* Framer Motion 4-Tab Navigation */}
      <StartupTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Dynamic Tab Contents */}
      <main className="mt-6">
        {activeTab === "overview" && <StartupOverviewTab startup={startup} />}
        {activeTab === "metrics" && <StartupMetricsTab startup={startup} />}
        {activeTab === "team" && <StartupTeamTab startup={startup} />}
        {activeTab === "dataroom" && <StartupDataRoomTab startup={startup} />}
      </main>
    </div>
  );
}
