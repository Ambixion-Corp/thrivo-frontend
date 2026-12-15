"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  Flame,
} from "lucide-react";

interface StoryItem {
  id: string;
  founderName: string;
  startupName: string;
  handle: string;
  avatar: string;
  storyImage: string;
  milestone: string;
  caption: string;
  timeAgo: string;
  isLive?: boolean;
}

const STORIES: StoryItem[] = [
  {
    id: "s1",
    founderName: "Alex Rivera",
    startupName: "Synthetix AI",
    handle: "@alexrivera",
    avatar:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=240&auto=format&fit=crop&q=80",
    storyImage:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=900&auto=format&fit=crop&q=85",
    milestone: "Stripe Verified • $42.5K MRR",
    caption:
      "Just crossed $42.5K MRR (+31% MoM) after deploying our Dubai & SF GPU inference nodes.",
    timeAgo: "12m ago",
    isLive: true,
  },
  {
    id: "s2",
    founderName: "Elena Rostova",
    startupName: "Veloce Robotics",
    handle: "@elena_builds",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=240&auto=format&fit=crop&q=80",
    storyImage:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&auto=format&fit=crop&q=85",
    milestone: "Series A • 78% Committed",
    caption:
      "Live warehouse stress test: 1,400 autonomous picks/hour with zero human intervention.",
    timeAgo: "34m ago",
  },
  {
    id: "s3",
    founderName: "Marcus Vance",
    startupName: "Krono Pay",
    handle: "@marcus_vance",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80",
    storyImage:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&auto=format&fit=crop&q=85",
    milestone: "Pre-Seed • $28.4K MRR",
    caption:
      "DIFC & India instant B2B treasury corridor is now processing $1.2M weekly escrow volume.",
    timeAgo: "1h ago",
  },
  {
    id: "s4",
    founderName: "Sarah Chen",
    startupName: "Hyperion Vault",
    handle: "@sarah_chen",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=240&auto=format&fit=crop&q=80",
    storyImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop&q=85",
    milestone: "Seed • $64K MRR",
    caption:
      "Zero-trust cryptographic NDA rooms now support instant SAFE execution.",
    timeAgo: "2h ago",
  },
  {
    id: "s5",
    founderName: "Tariq Al-Mansoor",
    startupName: "Oasis Compute",
    handle: "@tariq_ai",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&auto=format&fit=crop&q=80",
    storyImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&auto=format&fit=crop&q=85",
    milestone: "Abu Dhabi Hub71 Cohort",
    caption: "Liquid-cooled solar AI cluster online in Masdar City.",
    timeAgo: "3h ago",
  },
  {
    id: "s6",
    founderName: "Maya Lin",
    startupName: "Aura Bio",
    handle: "@maya_bio",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=240&auto=format&fit=crop&q=80",
    storyImage:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&auto=format&fit=crop&q=85",
    milestone: "FDA Fast-Track Cleared",
    caption:
      "Continuous metabolic wearable shipping to first 5,000 preorder backers.",
    timeAgo: "4h ago",
  },
  {
    id: "s7",
    founderName: "Liam O'Connor",
    startupName: "Arcadia Grid",
    handle: "@liam_grid",
    avatar:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=240&auto=format&fit=crop&q=80",
    storyImage:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=900&auto=format&fit=crop&q=85",
    milestone: "YC W26 • $35K MRR",
    caption: "Automated micro-grid battery arbitrage live across 14 cities.",
    timeAgo: "5h ago",
  },
  {
    id: "s8",
    founderName: "Zayd Siddiqui",
    startupName: "Vector Labs",
    handle: "@zayd_vector",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=240&auto=format&fit=crop&q=80",
    storyImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&auto=format&fit=crop&q=85",
    milestone: "Seed • Raising $1.5M",
    caption: "Sub-millisecond vector search engine written in pure Rust.",
    timeAgo: "6h ago",
  },
  {
    id: "s9",
    founderName: "Chloe Laurent",
    startupName: "Lumina Studio",
    handle: "@chloe_lumina",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=240&auto=format&fit=crop&q=80",
    storyImage:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900&auto=format&fit=crop&q=85",
    milestone: "$92K Creator GMV",
    caption:
      "3D spatial product renders generated in 4 seconds from phone scan.",
    timeAgo: "7h ago",
  },
];

export function FounderStoriesBar() {
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -240 : 240,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="w-full rounded-2xl bg-[#111115]/90 border border-white/[0.08] px-3.5 sm:px-5 py-3 flex items-center justify-between gap-4 shadow-lg">
        {/* Left Title (Desktop) */}
        <div className="hidden sm:flex flex-col shrink-0 pr-2 border-r border-white/[0.07]">
          <span className="text-sm font-semibold text-white tracking-tight">
            Founder Stories
          </span>
          <span className="text-[11px] text-zinc-500">Live pitch updates</span>
        </div>

        {/* Scroll Left Button */}
        <button
          type="button"
          onClick={() => scroll("left")}
          aria-label="Scroll stories left"
          className="hidden md:flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/[0.04] hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Avatar Rings List */}
        <div
          ref={scrollRef}
          className="flex-1 flex items-center gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar py-0.5"
        >
          {STORIES.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setActiveStory(story)}
              className="group flex flex-col items-center gap-1 shrink-0 focus:outline-none"
            >
              <div className="relative p-[2.5px] rounded-full bg-gradient-to-tr from-[#2EE59D] via-[#38BDF8] to-[#A855F7] group-hover:scale-105 transition-transform duration-200 shadow-[0_0_16px_rgba(46,229,157,0.2)]">
                <div className="relative h-12 w-12 sm:h-13 sm:w-13 rounded-full overflow-hidden bg-[#09090B] ring-2 ring-[#09090B]">
                  <Image
                    src={story.avatar}
                    alt={story.founderName}
                    fill
                    sizes="52px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
                {story.isLive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-1.5 py-0.2 rounded-full bg-rose-500 text-[8px] font-black uppercase tracking-wider text-white ring-2 ring-[#09090B]">
                    LIVE
                  </span>
                )}
              </div>
              <span className="text-[10px] text-zinc-400 group-hover:text-white font-medium truncate max-w-[60px] transition-colors">
                {story.startupName.split(" ")[0]}
              </span>
            </button>
          ))}
        </div>

        {/* Scroll Right Button */}
        <button
          type="button"
          onClick={() => scroll("right")}
          aria-label="Scroll stories right"
          className="hidden md:flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/[0.04] hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Story Viewer Modal */}
      {activeStory && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="relative w-full max-w-[380px] aspect-[9/16] rounded-3xl overflow-hidden border border-white/15 bg-[#09090B] shadow-2xl flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeStory.storyImage}
              alt={activeStory.startupName}
              fill
              sizes="380px"
              className="object-cover"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/90 pointer-events-none" />

            {/* Top Progress & Founder Info */}
            <div className="relative z-10 p-4 space-y-3">
              <div className="w-full h-1 rounded-full bg-white/25 overflow-hidden">
                <div className="h-full w-2/3 bg-gradient-to-r from-[#2EE59D] to-[#38BDF8] rounded-full" />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-9 w-9 rounded-full overflow-hidden border border-[#2EE59D]">
                    <Image
                      src={activeStory.avatar}
                      alt={activeStory.founderName}
                      fill
                      sizes="36px"
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-bold text-white">
                        {activeStory.startupName}
                      </span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2EE59D]" />
                    </div>
                    <span className="text-[11px] text-zinc-300">
                      {activeStory.handle} • {activeStory.timeAgo}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveStory(null)}
                  className="p-1.5 rounded-full bg-black/50 text-zinc-300 hover:text-white border border-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom Story Milestone & Caption */}
            <div className="relative z-10 p-5 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#2EE59D]/40 text-xs font-semibold text-[#2EE59D]">
                <Flame className="w-3.5 h-3.5" />
                {activeStory.milestone}
              </div>
              <p className="text-sm text-white font-medium leading-relaxed">
                {activeStory.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
