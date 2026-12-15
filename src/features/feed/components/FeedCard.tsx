"use client";

import { FeedItem, UserRole } from "../types";
import {
  Heart,
  MessageCircle,
  Bookmark,
  Redo2,
  Lock,
  BarChart3,
  Check,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { RequestAccessModal } from "@/features/escrow/components/RequestAccessModal";
import { useRouter } from "next/navigation";
import { useActiveDealStore } from "@/store/activeDealStore";

function parseCount(val: string): number {
  if (!val) return 0;
  const clean = val.toLowerCase().trim();
  if (clean.endsWith("k")) {
    return Math.round(parseFloat(clean) * 1000);
  }
  if (clean.endsWith("m")) {
    return Math.round(parseFloat(clean) * 1000000);
  }
  return parseInt(clean, 10) || 0;
}

function formatCount(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return num.toString();
}

interface FeedCardProps {
  item: FeedItem;
  role?: UserRole;
}

export function FeedCard({ item }: FeedCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likesCount, setLikesCount] = useState<number>(() =>
    parseCount(item.likesCount),
  );
  const [savesCount, setSavesCount] = useState<number>(() =>
    parseCount(item.savesCount),
  );
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (liked) {
      setLiked(false);
      setLikesCount((c) => Math.max(0, c - 1));
    } else {
      setLiked(true);
      setLikesCount((c) => c + 1);
    }
  };

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (saved) {
      setSaved(false);
      setSavesCount((c) => Math.max(0, c - 1));
    } else {
      setSaved(true);
      setSavesCount((c) => c + 1);
    }
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        })
        .catch(() => {
          // Fallback if clipboard permission is denied
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        });
    }
  };

  const { activeDeal, setActiveDeal, setMobileSheetOpen } =
    useActiveDealStore();
  const isSelected = activeDeal?.id === item.id;

  // Automatically sync Contextual Deal Sheet when user scrolls this Reel into center view
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setActiveDeal(item);
        }
      },
      { threshold: 0.65 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [item, setActiveDeal]);

  const handleAccessGranted = () => {
    router.push(`/founders/${item.founderId}`);
  };

  return (
    <>
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={() => setActiveDeal(item)}
        className="w-full flex items-end justify-center gap-3 sm:gap-4 select-none"
      >
        {/* 9:16 Vertical Pitch Reel Container (Slide 1 Center Stage) */}
        <div
          className={`relative w-full max-w-[360px] sm:max-w-[375px] aspect-[9/15.2] rounded-[28px] overflow-hidden bg-[#111115] cursor-pointer transition-all duration-300 shadow-[0_20px_60px_rgba(0,0,0,0.75)] ${
            isSelected
              ? "border border-white/25 ring-1 ring-white/10"
              : "border border-white/10 hover:border-white/20"
          }`}
        >
          {/* Full-Bleed Vertical Founder Pitch Media */}
          <Image
            src={
              item.imageUrl ||
              "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=900&auto=format&fit=crop&q=85"
            }
            alt={item.startupName}
            fill
            sizes="(max-width: 640px) 92vw, 380px"
            className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
            priority
            unoptimized
          />

          {/* Top & Bottom Cinema Scrims */}
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/75 via-black/30 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/95 via-black/65 to-transparent pointer-events-none" />

          {/* Top Floating Glassmorphic Telemetry Pills (Slide 1 Top Overlay) */}
          <div className="absolute top-4 inset-x-3 flex flex-col items-center gap-2 z-10 pointer-events-none">
            <div className="px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-xl border border-white/15 flex items-center gap-2 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span className="text-[11px] font-bold text-white tracking-wider uppercase">
                {item.roundLabel || "LIVE PITCH • SEED ROUND"}
              </span>
            </div>

            <div className="px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-xl border border-white/15 flex items-center gap-1.5 shadow-lg">
              <span className="text-[11px] font-medium text-zinc-200">
                Stripe Verified:{" "}
                <strong className="text-white">{item.mrr} MRR</strong>
              </span>
              <span className="text-[11px] font-bold text-[#2EE59D]">
                ({item.momGrowth})
              </span>
            </div>
          </div>

          {/* Mobile-Only Inline Action Rail (Inside Right Edge on < sm screens) */}
          <div
            className="sm:hidden absolute right-2.5 bottom-20 z-20 flex flex-col items-center gap-2.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-full bg-[#141418]/85 backdrop-blur-xl border border-white/15 py-3 px-2 flex flex-col items-center gap-3 shadow-xl">
              <button
                type="button"
                onClick={handleLike}
                className="flex flex-col items-center gap-0.5 text-white"
              >
                <Heart
                  className={`w-4 h-4 transition-transform active:scale-125 ${
                    liked ? "fill-rose-500 text-rose-500" : "text-white"
                  }`}
                />
                <span className="text-[10px] font-semibold">
                  {formatCount(likesCount)}
                </span>
              </button>
              <Link
                href="/messages"
                className="flex flex-col items-center gap-0.5 text-white"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="text-[10px] font-semibold">
                  {item.commentsCount}
                </span>
              </Link>
              <button
                type="button"
                onClick={handleSave}
                className="flex flex-col items-center gap-0.5 text-white"
              >
                <Bookmark
                  className={`w-4 h-4 transition-colors ${
                    saved ? "fill-[#2EE59D] text-[#2EE59D]" : "text-white"
                  }`}
                />
                <span className="text-[10px] font-semibold">
                  {formatCount(savesCount)}
                </span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="flex flex-col items-center gap-0.5 text-white relative"
                title="Share Pitch"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#2EE59D]" />
                ) : (
                  <Redo2 className="w-4 h-4" />
                )}
                <span className="text-[10px] font-semibold">
                  {copied ? "Done" : "Share"}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="rounded-2xl bg-[#141418]/90 backdrop-blur-xl border border-white/15 py-2.5 px-2 flex flex-col items-center gap-1 text-white shadow-xl"
            >
              <Lock className="w-4 h-4 text-[#2EE59D]" />
              <span className="text-[9px] font-bold leading-tight text-center">
                Unlock
                <br />
                NDA
              </span>
            </button>
          </div>

          {/* Bottom Overlay Inside Reel (Slide 1 Bottom Stack: Clean Founder Identity Row) */}
          <div className="absolute inset-x-3.5 bottom-3.5 z-10 flex flex-col items-start gap-2">
            {/* Founder Identity Row */}
            <div className="w-full flex items-center justify-between gap-2 pt-0.5">
              <Link
                href={`/founders/${item.founderId}`}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-2.5 min-w-0 flex-1 group"
              >
                <div className="relative h-9 w-9 shrink-0 rounded-full overflow-hidden border border-white/30 bg-zinc-900">
                  <Image
                    src={item.founderAvatar}
                    alt={item.founderName}
                    fill
                    sizes="36px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#2EE59D] transition-colors truncate">
                    {item.founderUsername} • {item.startupName}
                  </span>
                  <span className="text-[11px] text-zinc-300 truncate">
                    {item.oneLiner}
                  </span>
                </div>
              </Link>

              {/* Mobile / Laptop Quick Deal Sheet Trigger (< xl) */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveDeal(item);
                  setMobileSheetOpen(true);
                }}
                className="xl:hidden shrink-0 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-[#2EE59D] via-[#38BDF8] to-[#A855F7] text-black font-bold text-[10px] flex items-center gap-1 shadow-md"
              >
                <BarChart3 className="w-3 h-3" />
                Deal Sheet
              </button>
            </div>
          </div>
        </div>

        {/* External Right-Side Floating Action Rail (Slide 1 Desktop & Tablet Pill Rail) */}
        <div
          className="hidden sm:flex flex-col items-center gap-3 pb-2 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Engagement Capsule */}
          <div className="rounded-full bg-[#141419]/95 backdrop-blur-xl border border-white/10 py-4 px-3 flex flex-col items-center gap-4 shadow-[0_12px_32px_rgba(0,0,0,0.6)]">
            <button
              type="button"
              onClick={handleLike}
              className="flex flex-col items-center gap-1 group"
            >
              <Heart
                className={`w-5 h-5 transition-transform active:scale-125 ${
                  liked
                    ? "fill-rose-500 text-rose-500"
                    : "text-white group-hover:text-rose-400"
                }`}
              />
              <span className="text-[11px] font-semibold text-zinc-300">
                {formatCount(likesCount)}
              </span>
            </button>

            <Link
              href="/messages"
              className="flex flex-col items-center gap-1 group"
            >
              <MessageCircle className="w-5 h-5 text-white group-hover:text-[#38BDF8] transition-colors" />
              <span className="text-[11px] font-semibold text-zinc-300">
                {item.commentsCount}
              </span>
            </Link>

            <button
              type="button"
              onClick={handleSave}
              className="flex flex-col items-center gap-1 group"
            >
              <Bookmark
                className={`w-5 h-5 transition-colors ${
                  saved
                    ? "fill-[#2EE59D] text-[#2EE59D]"
                    : "text-white group-hover:text-[#2EE59D]"
                }`}
              />
              <span className="text-[11px] font-semibold text-zinc-300">
                {formatCount(savesCount)}
              </span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="flex flex-col items-center gap-1 group text-white hover:text-[#38BDF8] transition-colors relative"
              title={copied ? "Link Copied!" : "Share Pitch"}
            >
              {copied ? (
                <Check className="w-5 h-5 text-[#2EE59D]" />
              ) : (
                <Redo2 className="w-5 h-5" />
              )}
              {copied && (
                <span className="absolute -top-7 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-zinc-800 text-[9px] font-bold text-[#2EE59D] whitespace-nowrap shadow-md">
                  Copied!
                </span>
              )}
            </button>
          </div>

          {/* Unlock NDA Capsule (Slide 1 Bottom Right Pill) */}
          <button
            type="button"
            onClick={() => {
              setActiveDeal(item);
              setIsModalOpen(true);
            }}
            className="w-[62px] rounded-2xl bg-[#141419]/95 backdrop-blur-xl border border-white/10 hover:border-[#2EE59D]/50 py-3.5 px-2 flex flex-col items-center justify-center gap-1.5 text-white transition-all shadow-[0_12px_32px_rgba(0,0,0,0.6)] group"
          >
            <Lock className="w-4 h-4 text-zinc-200 group-hover:text-[#2EE59D] transition-colors" />
            <span className="text-[10px] font-semibold text-zinc-200 group-hover:text-white leading-tight text-center">
              Unlock
              <br />
              NDA
            </span>
          </button>
        </div>
      </motion.div>

      <RequestAccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAccessGranted={handleAccessGranted}
        founderName={item.founderName}
      />
    </>
  );
}
