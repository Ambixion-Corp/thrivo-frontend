import { FeedResponse, FeedItem, UserRole } from "../types";

export const STARTUP_PRESETS: Omit<
  FeedItem,
  "id" | "bountyAmount" | "affiliateCommission" | "price" | "ticketSize"
>[] = [
  {
    startupName: "Synthetix AI",
    startupUsername: "@synthetix_ai",
    founderName: "Alex Rivera",
    founderUsername: "@alexrivera",
    founderRole: "Co-Founder & CEO (Ex-DeepMind)",
    founderAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80",
    founderId: "1",
    oneLiner:
      "Autonomous GPU cluster scheduling & hardware telemetry cutting enterprise AI inference costs by 64%.",
    description:
      "Autonomous GPU cluster scheduling & hardware telemetry cutting enterprise AI inference costs by 64%.",
    imageUrl:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=900&auto=format&fit=crop&q=85",
    roundLabel: "LIVE PITCH • SEED ROUND",
    mrr: "$42.5K",
    momGrowth: "+31% MoM",
    raisingAmount: "$2.0M",
    committedAmount: "$1.45M",
    committedPercent: 72,
    valuationCap: "$14M Cap",
    runway: "19 mos",
    likesCount: "4.2k",
    commentsCount: "318",
    savesCount: "890",
    mrrHistory: [12, 18, 24, 29, 35, 42.5],
    metrics: {
      raised: "$1.45M",
      arr: "$510K",
      users: "38k+",
    },
    tags: ["AI_Infra", "SeedRound", "StripeVerified"],
  },
  {
    startupName: "Krono Pay",
    startupUsername: "@kronopay",
    founderName: "Marcus Vance",
    founderUsername: "@marcus_vance",
    founderRole: "Founder & CEO (Ex-Stripe)",
    founderAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80",
    founderId: "2",
    oneLiner:
      "Cross-border B2B treasury & instant programmable smart escrow rails for MENA and global corridors.",
    description:
      "Cross-border B2B treasury & instant programmable smart escrow rails for MENA and global corridors.",
    imageUrl:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&auto=format&fit=crop&q=85",
    roundLabel: "LIVE PITCH • PRE-SEED",
    mrr: "$28.4K",
    momGrowth: "+24% MoM",
    raisingAmount: "$1.2M",
    committedAmount: "$840K",
    committedPercent: 70,
    valuationCap: "$10M Cap",
    runway: "22 mos",
    likesCount: "3.1k",
    commentsCount: "204",
    savesCount: "640",
    mrrHistory: [8, 11, 15, 19, 23, 28.4],
    metrics: {
      raised: "$840K",
      arr: "$340K",
      users: "14k+",
    },
    tags: ["Fintech", "Escrow", "UAE_Corridor"],
  },
  {
    startupName: "Veloce Robotics",
    startupUsername: "@veloce_bot",
    founderName: "Elena Rostova",
    founderUsername: "@elena_builds",
    founderRole: "Co-Founder & CTO (MIT Robotics)",
    founderAvatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=240&auto=format&fit=crop&q=80",
    founderId: "1",
    oneLiner:
      "Tactile dexterous robotic arms for autonomous micro-fulfillment centers with 99.4% pick accuracy.",
    description:
      "Tactile dexterous robotic arms for autonomous micro-fulfillment centers with 99.4% pick accuracy.",
    imageUrl:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&auto=format&fit=crop&q=85",
    roundLabel: "LIVE PITCH • SERIES A",
    mrr: "$118.0K",
    momGrowth: "+38% MoM",
    raisingAmount: "$5.0M",
    committedAmount: "$3.9M",
    committedPercent: 78,
    valuationCap: "$32M Cap",
    runway: "24 mos",
    likesCount: "8.9k",
    commentsCount: "542",
    savesCount: "1.9k",
    mrrHistory: [42, 58, 71, 86, 99, 118],
    metrics: {
      raised: "$3.9M",
      arr: "$1.4M",
      users: "120 Enterprise",
    },
    tags: ["Robotics", "DeepTech", "Hardware"],
  },
  {
    startupName: "Hyperion Vault",
    startupUsername: "@hyperion_sec",
    founderName: "Sarah Chen",
    founderUsername: "@sarah_chen",
    founderRole: "Founder & CEO",
    founderAvatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=240&auto=format&fit=crop&q=80",
    founderId: "2",
    oneLiner:
      "Zero-trust cryptographic data rooms and automated cap-table compliance for institutional venture rounds.",
    description:
      "Zero-trust cryptographic data rooms and automated cap-table compliance for institutional venture rounds.",
    imageUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop&q=85",
    roundLabel: "LIVE PITCH • SEED ROUND",
    mrr: "$64.0K",
    momGrowth: "+29% MoM",
    raisingAmount: "$2.5M",
    committedAmount: "$1.8M",
    committedPercent: 74,
    valuationCap: "$18M Cap",
    runway: "20 mos",
    likesCount: "5.4k",
    commentsCount: "412",
    savesCount: "1.1k",
    mrrHistory: [22, 29, 36, 45, 53, 64],
    metrics: {
      raised: "$1.8M",
      arr: "$768K",
      users: "89k+",
    },
    tags: ["CyberSecurity", "VentureOS", "SaaS"],
  },
];

const generateMockFeedItems = (
  page: number,
  limit: number,
  role: UserRole,
): FeedItem[] => {
  return Array.from({ length: limit }).map((_, i) => {
    const globalIndex = page * limit + i;
    const preset = STARTUP_PRESETS[globalIndex % STARTUP_PRESETS.length];

    let bountyAmount: string | undefined;
    let affiliateCommission: string | undefined;
    let price: string | undefined;
    let ticketSize: string | undefined;

    if (role === "creator") {
      bountyAmount = `$${250 + (globalIndex % 4) * 100}`;
      affiliateCommission = `${10 + (globalIndex % 3) * 5}%`;
    } else if (role === "consumer") {
      price = `$${199 + (globalIndex % 4) * 50}`;
    } else if (role === "investor") {
      ticketSize = `$${25 + (globalIndex % 4) * 25}k min check`;
    }

    return {
      ...preset,
      id: `feed_${globalIndex}`,
      bountyAmount,
      affiliateCommission,
      price,
      ticketSize,
    };
  });
};

export async function getFeed(
  pageParam = 0,
  role: UserRole = "founder",
): Promise<FeedResponse> {
  const limit = 4;
  const items = generateMockFeedItems(pageParam, limit, role);

  return {
    items,
    nextCursor: pageParam < 4 ? pageParam + 1 : undefined,
  };
}
