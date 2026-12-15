import { CreatorProfile, Platform } from "../types";

export interface RichCreatorProfile extends CreatorProfile {
  username: string;
  niche: string[];
  audienceMetrics: {
    totalFollowers: string;
    platformBreakdown: Array<{ platform: Platform; followers: string }>;
  };
  dealMetrics: {
    totalEarned: string;
    activeDeals: number;
    avgRating: number;
  };
  pricing: {
    shortForm: string;
    longForm: string;
    integration: string;
  };
  pastBrands: string[];
  isVerified: boolean;
  isPro: boolean;
  location: string;
}

const mockCreators: RichCreatorProfile[] = [
  {
    id: "creator-1",
    name: "Mia Chang",
    handle: "@mia_tech",
    username: "mia_tech",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=240&auto=format&fit=crop&q=80",
    bio: "Unboxing the future. I review the latest gadgets, software, and AI tools for a tech-savvy audience.",
    primaryPlatform: "YouTube",
    audienceSize: "1.2M",
    engagementRate: "8.5%",
    topSectors: ["Tech", "AI", "Gadgets"],
    pastSponsors: ["Notion", "Figma", "Sony"],
    niche: ["Tech", "Productivity", "AI"],
    audienceMetrics: {
      totalFollowers: "1.2M",
      platformBreakdown: [
        { platform: "YouTube", followers: "850k" },
        { platform: "X (Twitter)", followers: "200k" },
        { platform: "Instagram", followers: "150k" },
      ],
    },
    dealMetrics: {
      totalEarned: "$125k",
      activeDeals: 4,
      avgRating: 4.9,
    },
    pricing: {
      shortForm: "$2.5k",
      longForm: "$8k",
      integration: "$5k",
    },
    pastBrands: ["Notion", "Figma", "Sony", "Vercel"],
    isVerified: true,
    isPro: true,
    location: "Seattle, WA",
  },
  {
    id: "creator-2",
    name: "David Lee",
    handle: "@david_finance",
    username: "david_finance",
    avatarUrl:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=240&auto=format&fit=crop&q=80",
    bio: "Making finance accessible. I breakdown complex fintech products, startup investing, and personal finance.",
    primaryPlatform: "X (Twitter)",
    audienceSize: "450K",
    engagementRate: "12%",
    topSectors: ["Fintech", "Investing"],
    pastSponsors: ["Robinhood", "Coinbase"],
    niche: ["Fintech", "Crypto", "Startups"],
    audienceMetrics: {
      totalFollowers: "500k",
      platformBreakdown: [
        { platform: "X (Twitter)", followers: "350k" },
        { platform: "Newsletter", followers: "150k" },
      ],
    },
    dealMetrics: {
      totalEarned: "$80k",
      activeDeals: 2,
      avgRating: 4.7,
    },
    pricing: {
      shortForm: "$1.5k",
      longForm: "$4k",
      integration: "$3k",
    },
    pastBrands: ["Robinhood", "Coinbase", "Stripe", "Wealthfront"],
    isVerified: true,
    isPro: false,
    location: "New York, NY",
  },
  {
    id: "creator-3",
    name: "Emma Wilson",
    handle: "@emma_codes",
    username: "emma_codes",
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=240&auto=format&fit=crop&q=80",
    bio: "Software engineering, career advice, and building in public. Documenting my journey as a self-taught dev.",
    primaryPlatform: "TikTok",
    audienceSize: "2.1M",
    engagementRate: "15%",
    topSectors: ["SaaS", "Education"],
    pastSponsors: ["Codecademy", "GitHub"],
    niche: ["Coding", "Career", "SaaS"],
    audienceMetrics: {
      totalFollowers: "2.5M",
      platformBreakdown: [
        { platform: "TikTok", followers: "1.8M" },
        { platform: "Instagram", followers: "600k" },
        { platform: "YouTube", followers: "100k" },
      ],
    },
    dealMetrics: {
      totalEarned: "$210k",
      activeDeals: 5,
      avgRating: 5.0,
    },
    pricing: {
      shortForm: "$4k",
      longForm: "$12k",
      integration: "$7k",
    },
    pastBrands: ["Codecademy", "GitHub", "Vercel", "DigitalOcean"],
    isVerified: true,
    isPro: true,
    location: "Austin, TX",
  },
  {
    id: "creator-4",
    name: "Julian Brooks",
    handle: "@julian_creates",
    username: "julian_creates",
    avatarUrl:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=240&auto=format&fit=crop&q=80",
    bio: "Design, art direction, and creative tools. Showing you how to build beautiful things.",
    primaryPlatform: "Instagram",
    audienceSize: "850K",
    engagementRate: "6%",
    topSectors: ["Design", "SaaS"],
    pastSponsors: ["Adobe", "Canva"],
    niche: ["Design", "Art", "Tools"],
    audienceMetrics: {
      totalFollowers: "900k",
      platformBreakdown: [
        { platform: "Instagram", followers: "700k" },
        { platform: "YouTube", followers: "200k" },
      ],
    },
    dealMetrics: {
      totalEarned: "$65k",
      activeDeals: 1,
      avgRating: 4.8,
    },
    pricing: {
      shortForm: "$1.8k",
      longForm: "$5k",
      integration: "$3.5k",
    },
    pastBrands: ["Adobe", "Canva", "Framer", "Webflow"],
    isVerified: false,
    isPro: true,
    location: "London, UK",
  },
];

export const getCreatorById = async (
  id: string,
): Promise<RichCreatorProfile | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const normalized = id.toLowerCase().replace("_", "-");
      const creator =
        mockCreators.find(
          (c) =>
            c.id === id ||
            c.id === normalized ||
            c.id.replace("-", "_") === id ||
            c.id.endsWith(id.replace(/\D/g, "")),
        ) || mockCreators[0];
      resolve(creator);
    }, 200);
  });
};

export const getFeaturedCreators = async (): Promise<RichCreatorProfile[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockCreators);
    }, 350);
  });
};
