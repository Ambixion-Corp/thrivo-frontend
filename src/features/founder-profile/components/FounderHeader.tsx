"use client";

import Image from "next/image";
import { FounderProfile } from "../types";
import {
  CheckCircle2,
  MapPin,
  Users,
  Globe,
  MessageSquare,
  UserPlus,
  UserCheck,
} from "lucide-react";
import { useState } from "react";
import { toggleFollowFounder } from "../api/getFounder";

interface FounderHeaderProps {
  founder: FounderProfile;
}

export function FounderHeader({ founder }: FounderHeaderProps) {
  const [isFollowing, setIsFollowing] = useState<boolean>(
    Boolean(founder.isFollowing),
  );
  const [followersCount, setFollowersCount] = useState<number>(
    founder.followersCount,
  );
  const [isMutating, setIsMutating] = useState<boolean>(false);

  const handleFollowToggle = async () => {
    if (isMutating) return;
    setIsMutating(true);
    // Optimistic UI update
    const nextFollowing = !isFollowing;
    setIsFollowing(nextFollowing);
    setFollowersCount((prev) =>
      nextFollowing ? prev + 1 : Math.max(0, prev - 1),
    );

    try {
      const res = await toggleFollowFounder(founder.id);
      setIsFollowing(res.isFollowing);
      setFollowersCount(res.followersCount);
    } catch (err) {
      // Revert optimistic update on failure
      setIsFollowing(!nextFollowing);
      setFollowersCount(founder.followersCount);
      console.error("Failed to toggle follow status:", err);
    } finally {
      setIsMutating(false);
    }
  };

  return (
    <div className="relative w-full mb-8">
      {/* Banner / Backdrop container */}
      <div className="relative h-44 sm:h-56 md:h-64 w-full rounded-3xl overflow-hidden glass-panel border border-border shadow-2xl mb-[-4rem] sm:mb-[-5rem]">
        {founder.bannerUrl ? (
          <Image
            src={founder.bannerUrl}
            alt={`${founder.name} banner`}
            fill
            priority
            className="object-cover opacity-60"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-primary/20 via-blue-900/20 to-primary/10" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-transparent" />
      </div>

      {/* Header Info Layer */}
      <div className="relative px-4 sm:px-8 flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
        {/* Avatar & Main Metadata */}
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5 text-center sm:text-left">
          {/* Avatar Container with Glowing Gradient Ring */}
          <div className="relative shrink-0">
            <div className="h-28 w-28 sm:h-36 sm:w-36 rounded-full bg-gradient-to-tr from-primary to-primary p-[2px] shadow-sm relative">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#121212] relative">
                <Image
                  src={founder.avatarUrl}
                  alt={founder.name}
                  width={144}
                  height={144}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            {/* Verified Icon Badge */}
            {founder.isVerified && (
              <div
                className="absolute bottom-1 right-1 bg-[#121212] rounded-full p-1 shadow-lg border border-border"
                title="Verified Founder"
              >
                <CheckCircle2 className="w-6 h-6 text-primary fill-primary/20" />
              </div>
            )}
          </div>

          {/* Name & Headline */}
          <div className="pb-1 space-y-1.5">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
                {founder.name}
              </h1>

              {/* Unify Pro Subscription Badge */}
              {founder.isPro && (
                <span className="bg-primary/10 text-primary border border-primary/30 px-3 py-0.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-sm">
                  PRO
                </span>
              )}
            </div>

            <p className="text-primary font-semibold text-sm sm:text-base">
              {founder.username}
            </p>

            <p className="text-foreground/80 text-sm md:text-base max-w-xl leading-relaxed font-medium">
              {founder.headline}
            </p>

            {/* Location & Followers info */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-1 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{founder.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-primary" />
                <span>
                  <strong className="text-foreground font-bold">
                    {followersCount.toLocaleString()}
                  </strong>{" "}
                  followers
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links & Action Buttons */}
        <div className="flex flex-col sm:flex-row md:flex-col items-center md:items-end gap-4 w-full md:w-auto pb-1">
          {/* Social Icons Bar */}
          <div className="flex items-center gap-2">
            {founder.socials.twitter && (
              <a
                href={founder.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 min-h-[48px] min-w-[48px] flex items-center justify-center rounded-xl glass-panel text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-transform transition-opacity duration-200 active-squish"
                title="Twitter / X"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            )}
            {founder.socials.linkedin && (
              <a
                href={founder.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 min-h-[48px] min-w-[48px] flex items-center justify-center rounded-xl glass-panel text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-transform transition-opacity duration-200 active-squish"
                title="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            )}
            {founder.socials.github && (
              <a
                href={founder.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 min-h-[48px] min-w-[48px] flex items-center justify-center rounded-xl glass-panel text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-transform transition-opacity duration-200 active-squish"
                title="GitHub"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
              </a>
            )}
            {founder.socials.website && (
              <a
                href={founder.socials.website}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 min-h-[48px] min-w-[48px] flex items-center justify-center rounded-xl glass-panel text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-transform transition-opacity duration-200 active-squish"
                title="Personal Website"
              >
                <Globe className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleFollowToggle}
              disabled={isMutating}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 font-bold active-squish px-6 py-3 rounded-xl transition-transform transition-opacity duration-300 ${
                isFollowing
                  ? "glass-panel text-foreground border-border/60 hover:border-red-500/50 hover:text-red-400"
                  : "btn-premium"
              }`}
            >
              {isFollowing ? (
                <>
                  <UserCheck className="w-4 h-4" />
                  <span>Following</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Follow</span>
                </>
              )}
            </button>

            <button className="flex-1 sm:flex-initial flex items-center justify-center gap-2 glass-panel text-foreground hover:border-border/60 font-bold px-5 py-3 rounded-xl transition-transform transition-opacity duration-200 active-squish">
              <MessageSquare className="w-4 h-4 text-primary" />
              <span>Message</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bio text paragraph */}
      <div className="mt-8 px-4 sm:px-8">
        <div className="glass-panel p-6 rounded-2xl border border-border">
          <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-2">
            Bio & Background
          </h3>
          <p className="text-foreground/80 text-sm sm:text-base leading-relaxed">
            {founder.bio}
          </p>
        </div>
      </div>
    </div>
  );
}
