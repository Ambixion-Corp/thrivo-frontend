export type UserRole = "founder" | "investor" | "creator" | "consumer";

export interface FeedItem {
  id: string;
  startupName: string;
  startupUsername: string;
  founderName: string;
  founderUsername: string;
  founderAvatar: string;
  founderRole: string;
  founderId: string;
  oneLiner: string;
  description: string;
  mediaUrl?: string;
  imageUrl?: string;
  roundLabel: string;
  mrr: string;
  momGrowth: string;
  raisingAmount: string;
  committedAmount: string;
  committedPercent: number;
  valuationCap: string;
  runway: string;
  likesCount: string;
  commentsCount: string;
  savesCount: string;
  mrrHistory: number[];
  metrics: {
    raised?: string;
    arr?: string;
    users?: string;
  };
  tags: string[];

  // Role specific fields
  bountyAmount?: string;
  affiliateCommission?: string;
  price?: string;
  ticketSize?: string;
}

export interface FeedResponse {
  items: FeedItem[];
  nextCursor?: number;
}
