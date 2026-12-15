import { Investor, InvestmentStage, InvestmentSector } from "../types";

export interface InvestorProfile extends Investor {
  username: string;
  headline: string;
  bio: string;
  investmentThesis: {
    checkSize: string;
    targetSectors: InvestmentSector[];
    overview: string;
  };
  portfolio: Array<{
    id: string;
    startupName: string;
    amount: string;
    stage: InvestmentStage;
    status: "Active" | "Exited" | "Failed";
  }>;
  metrics: {
    totalDeployed: string;
    portfolioCount: number;
    avgTicketSize: string;
    exits: number;
  };
  socials: {
    twitter: string;
    linkedin: string;
  };
  isVerified: boolean;
  isPro: boolean;
}

const mockInvestors: InvestorProfile[] = [
  {
    id: "inv-1",
    name: "Alex Rivera",
    username: "arivera_vc",
    firmName: "NextGen Ventures",
    headline: "Partner at NextGen Ventures | Seed & Series A",
    bio: "Ex-founder turned VC. I love backing technical founders building the next generation of B2B SaaS and AI platforms. Have led investments in over 30 successful startups.",
    avatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80",
    location: "San Francisco, CA",
    stages: ["Seed", "Series A"],
    sectors: ["AI", "SaaS"],
    checkSize: "$250k - $1M",
    thesis:
      "Investing in founders who leverage AI to 10x productivity in legacy industries.",
    investmentThesis: {
      checkSize: "$250k - $1M",
      targetSectors: ["AI", "SaaS"],
      overview:
        "We believe the next wave of unicorn companies will be AI-native, focusing on solving hard B2B workflow problems.",
    },
    portfolio: [
      {
        id: "p1",
        startupName: "AutoGen",
        amount: "$500k",
        stage: "Seed",
        status: "Active",
      },
      {
        id: "p2",
        startupName: "DataFlow",
        amount: "$1M",
        stage: "Series A",
        status: "Exited",
      },
    ],
    metrics: {
      totalDeployed: "$45M",
      portfolioCount: 32,
      avgTicketSize: "$750k",
      exits: 4,
    },
    socials: {
      twitter: "https://twitter.com/arivera_vc",
      linkedin: "https://linkedin.com/in/arivera",
    },
    isVerified: true,
    isPro: true,
  },
  {
    id: "inv-2",
    name: "Sarah Chen",
    username: "schen_invests",
    firmName: "Horizon Capital",
    headline: "Angel Investor | Fintech & DeepTech",
    bio: "Early stage angel investor with a focus on fintech infrastructure and deeptech. Always looking for contrarian ideas.",
    avatarUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=240&auto=format&fit=crop&q=80",
    location: "New York, NY",
    stages: ["Pre-seed", "Seed"],
    sectors: ["Fintech", "DeepTech"],
    checkSize: "$50k - $250k",
    thesis:
      "Finding asymmetrical upside in fundamental infrastructure technologies.",
    investmentThesis: {
      checkSize: "$50k - $250k",
      targetSectors: ["Fintech", "DeepTech"],
      overview:
        "I back gritty founders who are building complex infrastructure products that other businesses rely on.",
    },
    portfolio: [
      {
        id: "p3",
        startupName: "PayRail",
        amount: "$150k",
        stage: "Pre-seed",
        status: "Active",
      },
      {
        id: "p4",
        startupName: "QuantumDB",
        amount: "$250k",
        stage: "Seed",
        status: "Active",
      },
    ],
    metrics: {
      totalDeployed: "$12M",
      portfolioCount: 45,
      avgTicketSize: "$150k",
      exits: 2,
    },
    socials: {
      twitter: "https://twitter.com/schen_invests",
      linkedin: "https://linkedin.com/in/sarahchen",
    },
    isVerified: true,
    isPro: false,
  },
  {
    id: "inv-3",
    name: "Marcus Johnson",
    username: "marcus_j",
    firmName: "Elevate Partners",
    headline: "General Partner | Consumer Tech",
    bio: "Building the future of consumer experiences. I invest in marketplaces, social networks, and D2C brands that have strong community moats.",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&auto=format&fit=crop&q=80",
    location: "Los Angeles, CA",
    stages: ["Series A", "Series B+"],
    sectors: ["Consumer", "SaaS"],
    checkSize: "$2M - $5M",
    thesis:
      "Community is the new moat. Backing products that people truly love.",
    investmentThesis: {
      checkSize: "$2M - $5M",
      targetSectors: ["Consumer"],
      overview:
        "Consumer behavior is shifting rapidly. We invest in the platforms that capture these new behaviors and build sticky communities.",
    },
    portfolio: [
      {
        id: "p5",
        startupName: "CreatorHub",
        amount: "$3M",
        stage: "Series A",
        status: "Active",
      },
      {
        id: "p6",
        startupName: "Socialize",
        amount: "$5M",
        stage: "Series B+",
        status: "Active",
      },
    ],
    metrics: {
      totalDeployed: "$150M",
      portfolioCount: 18,
      avgTicketSize: "$3.5M",
      exits: 7,
    },
    socials: {
      twitter: "https://twitter.com/marcus_j",
      linkedin: "https://linkedin.com/in/mjohnson",
    },
    isVerified: true,
    isPro: true,
  },
  {
    id: "inv-4",
    name: "Elena Rodriguez",
    username: "elena_ventures",
    firmName: "Catalyst Fund",
    headline: "Managing Partner at Catalyst Fund",
    bio: "Passionate about sustainable tech and AI. 15 years operating experience before moving to the dark side of VC.",
    avatarUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=240&auto=format&fit=crop&q=80",
    location: "Austin, TX",
    stages: ["Seed"],
    sectors: ["AI", "DeepTech"],
    checkSize: "$500k - $1.5M",
    thesis: "AI applied to real-world physical problems.",
    investmentThesis: {
      checkSize: "$500k - $1.5M",
      targetSectors: ["AI", "DeepTech"],
      overview:
        "We look for deep technical moats applied to massive, archaic industries like manufacturing, logistics, and agriculture.",
    },
    portfolio: [
      {
        id: "p7",
        startupName: "AgriTech AI",
        amount: "$800k",
        stage: "Seed",
        status: "Active",
      },
      {
        id: "p8",
        startupName: "RoboLogistics",
        amount: "$1.2M",
        stage: "Seed",
        status: "Active",
      },
    ],
    metrics: {
      totalDeployed: "$28M",
      portfolioCount: 24,
      avgTicketSize: "$1M",
      exits: 3,
    },
    socials: {
      twitter: "https://twitter.com/elena_ventures",
      linkedin: "https://linkedin.com/in/erodriguez",
    },
    isVerified: false,
    isPro: true,
  },
];

import { fetchApi } from "@/lib/apiClient";

export const getInvestorById = async (
  id: string,
): Promise<InvestorProfile | null> => {
  try {
    const backendData = await fetchApi(`/profiles/investor/${id}`);
    return {
      id: backendData.id,
      name: "Investor", // Need user join for name
      username: `investor_${id.substring(0, 4)}`,
      firmName: backendData.fund_name || "Venture Fund",
      headline: backendData.tagline || "Investing in startups",
      bio: "An investor on Unify.",
      avatarUrl:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=240&auto=format&fit=crop&q=80",
      location: backendData.location || "Global",
      stages: ["Seed"],
      sectors: backendData.focus_sectors
        ? [backendData.focus_sectors as InvestmentSector]
        : ["AI"],
      checkSize: `$${backendData.min_check_size}k - $${backendData.max_check_size}k`,
      thesis: backendData.tagline || "General thesis",
      investmentThesis: {
        checkSize: `$${backendData.min_check_size}k - $${backendData.max_check_size}k`,
        targetSectors: backendData.focus_sectors
          ? [backendData.focus_sectors as InvestmentSector]
          : [],
        overview: "Overview",
      },
      portfolio: [],
      metrics: {
        totalDeployed: `$${backendData.aum || 0}M`,
        portfolioCount: 0,
        avgTicketSize: `$${backendData.max_check_size}k`,
        exits: 0,
      },
      socials: { twitter: "", linkedin: "" },
      isVerified: true,
      isPro: true,
    };
  } catch {
    // Fallback to mock data if backend fails
    const normalized = id.toLowerCase().replace("_", "-");
    const investor =
      mockInvestors.find(
        (inv) =>
          inv.id === id ||
          inv.id === normalized ||
          inv.id.replace("-", "_") === id ||
          inv.id.endsWith(id.replace(/\D/g, "")),
      ) || mockInvestors[0];
    return investor || null;
  }
};

export const getFeaturedInvestors = async (): Promise<InvestorProfile[]> => {
  try {
    // We haven't built a featured investors endpoint yet, so we just use the mock data for now.
    return mockInvestors;
  } catch {
    return mockInvestors;
  }
};
