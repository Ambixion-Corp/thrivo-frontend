/**
 * Unify 2.0 - Founder Profile Domain Interfaces
 * Strictly typed definitions for Founder Profiles, Metrics, Linked Startups, and Career Timeline.
 */

export interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  github?: string;
  website?: string;
}

export interface FounderMetrics {
  /** Formatted string representation for UI display (e.g. "$14.5M") */
  totalRaisedFormatted: string;
  /** Raw numeric value in USD for calculations/sorting (e.g. 14500000) */
  totalRaisedNumeric: number;
  /** Formatted combined ARR across active startups (e.g. "$3.2M") */
  combinedArrFormatted: string;
  /** Raw numeric combined ARR in USD (e.g. 3200000) */
  combinedArrNumeric: number;
  /** Count of currently active startups */
  activeStartupsCount: number;
  /** Number of successful exits (acquisitions/IPOs) */
  exitsCount: number;
  /** Total number of startups founded */
  startupsFoundedCount: number;
}

export type StartupRole =
  | "Founder & CEO"
  | "Co-Founder & CTO"
  | "Co-Founder & CPO"
  | "Co-Founder"
  | "Founding Engineer"
  | "Board Member";

export type StartupStatus = "Active" | "Acquired" | "Stealth" | "Inactive";

export type StartupStage =
  "Idea" | "Pre-Seed" | "Seed" | "Series A" | "Series B+";

export interface FounderStartupMetrics {
  raised?: string;
  arr?: string;
  mrr?: string;
  users?: string;
  valuation?: string;
  growthRate?: string;
}

export interface FounderStartup {
  id: string;
  name: string;
  username: string;
  logoUrl?: string;
  bannerUrl?: string;
  oneLiner: string;
  description: string;
  role: StartupRole;
  status: StartupStatus;
  stage: StartupStage;
  foundedYear: number;
  tags: string[];
  metrics: FounderStartupMetrics;
  /** Indicates if pitch deck exists */
  isDeckAvailable: boolean;
  /** Indicates if pitch deck is gated behind NDA/Investor role */
  isDeckNdaLocked: boolean;
  /** URL to pitch deck PDF/viewer (if accessible) */
  deckUrl?: string;
}

export interface ExperienceItem {
  id: string;
  companyName: string;
  logoUrl?: string;
  role: string;
  location?: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  description?: string;
  highlights?: string[];
  /** Flag indicating if this past company resulted in an acquisition/exit */
  isExit?: boolean;
  /** Text details of the exit (e.g. "Acquired by Ambixion Corp for $18M") */
  exitDetails?: string;
}

export interface InvestmentThesis {
  checkSize: string;
  targetSectors: string[];
  portfolioCount: number;
  syndicateName?: string;
  overview: string;
}

export interface FounderProfile {
  id: string;
  name: string;
  username: string;
  headline: string;
  bio: string;
  avatarUrl: string;
  bannerUrl?: string;
  location: string;
  followersCount: number;
  followingCount: number;
  /** Indicates if current logged in user follows this founder */
  isFollowing?: boolean;
  /** Unify Pro subscription badge indicator */
  isPro: boolean;
  /** Identity verification badge */
  isVerified: boolean;
  socials: SocialLinks;
  metrics: FounderMetrics;
  startups: FounderStartup[];
  experience: ExperienceItem[];
  investmentThesis?: InvestmentThesis;
  createdAt: string;
  updatedAt: string;
}

export interface ToggleFollowFounderResponse {
  founderId: string;
  isFollowing: boolean;
  followersCount: number;
}
