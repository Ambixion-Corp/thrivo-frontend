"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getFeed } from "@/features/feed/api/getFeed";
import {
  Loader2,
  ArrowUpRight,
  Search,
  Briefcase,
  TrendingUp,
  Users,
  Filter,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useDiscoveryStore } from "@/store/useDiscoveryStore";
import { motion } from "framer-motion";

const SECTORS = ["All", "AI", "SaaS", "B2B", "Fintech", "Consumer"];

export function StartupsClient() {
  const { searchQuery, setSearchQuery } = useDiscoveryStore();
  const [selectedSector, setSelectedSector] = useState("All");

  const { data: feedData, isLoading } = useQuery({
    queryKey: ["startups-directory"],
    queryFn: () => getFeed(0, "founder"), // use founder feed to get startups
  });

  const startups =
    feedData?.items.filter((item) => {
      const matchesSearch =
        item.startupName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.startupUsername
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        item.tags.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase()),
        );

      const matchesSector =
        selectedSector === "All" ||
        item.tags.some((t) => t.toLowerCase() === selectedSector.toLowerCase());

      return matchesSearch && matchesSector;
    }) || [];

  return (
    <div className="min-h-screen w-full bg-background p-6 md:p-12 overflow-y-auto">
      <div className="max-w-7xl mx-auto space-y-8 pb-24">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-[#38BDF8] to-[#2563EB] text-black shadow-[0_0_20px_rgba(56,189,248,0.4)]">
                <Briefcase className="w-7 h-7" />
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
                Startup{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#2563EB]">
                  Directory
                </span>
              </h1>
            </div>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">
              Explore products, verified metrics, and pitch decks from top
              emerging startups in the Unify ecosystem.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-muted-foreground" />
            </div>
            <input
              type="text"
              placeholder="Search by name or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/50 transition-all"
            />
          </div>
        </div>

        {/* Sector Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 hide-scrollbar">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5 mr-2">
            <Filter className="w-3.5 h-3.5" /> Sector:
          </span>
          {SECTORS.map((sector) => {
            const isSelected = selectedSector === sector;
            return (
              <button
                key={sector}
                onClick={() => setSelectedSector(sector)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all ${
                  isSelected
                    ? "bg-[#38BDF8] text-black shadow-[0_0_15px_rgba(56,189,248,0.3)] scale-105"
                    : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/5"
                }`}
              >
                {sector}
              </button>
            );
          })}
        </div>

        {isLoading ? (
          <div className="flex justify-center py-32">
            <Loader2 className="w-12 h-12 text-[#38BDF8] animate-spin" />
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.08 },
              },
            }}
          >
            {startups.map((startup, index) => {
              const imageSrc =
                startup.imageUrl ||
                (index % 2 === 0
                  ? "/startup_feed_1.png"
                  : "/startup_feed_2.png");
              return (
                <motion.div
                  key={startup.id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 },
                  }}
                >
                  <Link
                    href={`/startups/${startup.id}`}
                    className="group flex flex-col glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-[#38BDF8]/50 hover:shadow-[0_0_30px_rgba(56,189,248,0.15)] transition-all duration-300 h-full"
                  >
                    <div className="h-44 w-full relative bg-zinc-900 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-black/30 z-10 opacity-90" />
                      <Image
                        src={imageSrc}
                        alt={startup.startupName}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-70"
                        unoptimized
                      />
                      <div className="absolute top-3 left-3 z-20 flex gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider border border-white/10 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                          Verified
                        </span>
                      </div>
                      <div className="absolute top-3 right-3 z-20">
                        <span className="px-3 py-1 rounded-full bg-[#38BDF8]/20 backdrop-blur-md text-[10px] font-bold text-[#38BDF8] uppercase tracking-wider border border-[#38BDF8]/30">
                          {startup.metrics.raised
                            ? `${startup.metrics.raised} Raised`
                            : "Seed Round"}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 md:p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#38BDF8] to-[#2563EB] p-[1.5px] shrink-0">
                          <div className="w-full h-full bg-background rounded-xl flex items-center justify-center font-bold text-foreground text-sm">
                            {startup.startupName.charAt(0)}
                          </div>
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base font-bold text-foreground group-hover:text-[#38BDF8] transition-colors flex items-center gap-2 truncate">
                            {startup.startupName}
                            <span className="text-[10px] font-bold text-[#38BDF8] bg-[#38BDF8]/10 px-1.5 py-0.5 rounded-full border border-[#38BDF8]/20">
                              {startup.startupUsername}
                            </span>
                          </h3>
                          <p className="text-xs text-muted-foreground font-medium truncate">
                            Founder: {startup.founderName}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-4 flex-1">
                        {startup.oneLiner}
                      </p>

                      {/* Traction Metrics Row */}
                      <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-white/5 border border-white/5 mb-4 text-xs">
                        <div className="flex items-center gap-1.5">
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-zinc-400 text-[11px]">
                            Raised:
                          </span>
                          <span className="font-bold text-white">
                            {startup.metrics.raised || "$1.2M"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-[#38BDF8]" />
                          <span className="text-zinc-400 text-[11px]">
                            Traction:
                          </span>
                          <span className="font-bold text-white">
                            {startup.metrics.users || "10k+"}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {startup.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-semibold text-zinc-400 border border-white/5"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto pt-3 border-t border-white/5 flex items-center justify-between">
                        <span className="text-[11px] font-bold text-muted-foreground group-hover:text-[#38BDF8] transition-colors uppercase tracking-wider">
                          View Pitch Deck
                        </span>
                        <div className="p-1.5 rounded-full bg-white/5 group-hover:bg-[#38BDF8]/20 transition-colors">
                          <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-[#38BDF8]" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {!isLoading && startups.length === 0 && (
          <div className="py-20 text-center text-muted-foreground font-medium">
            No startups found matching &quot;{searchQuery}&quot;.
          </div>
        )}
      </div>
    </div>
  );
}
