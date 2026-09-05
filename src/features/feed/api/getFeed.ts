import { FeedResponse } from "../types";

import { UserRole } from "../types";

const STARTUP_PRESETS = [
  {
    startupName: "Synthetix AI",
    startupUsername: "@synthetix",
    founderName: "Alex Rivera",
    founderUsername: "@alex_rivera",
    oneLiner: "Autonomous AI agents that execute complex enterprise workflows.",
    tags: ["AI", "SaaS", "Automation"],
    raised: "$1.8M",
    users: "38k",
  },
  {
    startupName: "Veloce Robotics",
    startupUsername: "@veloce_bot",
    founderName: "Elena Rostova",
    founderUsername: "@elena_builds",
    oneLiner:
      "Next-gen humanoid robots for high-throughput fulfillment centers.",
    tags: ["Robotics", "Hardware", "B2B"],
    raised: "$3.5M",
    users: "12k",
  },
  {
    startupName: "Aether Cloud",
    startupUsername: "@aether_compute",
    founderName: "Marcus Vance",
    founderUsername: "@marcus_v",
    oneLiner:
      "Decentralized GPU orchestration network with 99.99% fault tolerance.",
    tags: ["Fintech", "Compute", "Cloud"],
    raised: "$2.2M",
    users: "54k",
  },
  {
    startupName: "Hyperion Vault",
    startupUsername: "@hyperion_sec",
    founderName: "Sarah Chen",
    founderUsername: "@sarah_chen",
    oneLiner:
      "Zero-trust cryptography and sovereign data rooms for venture rounds.",
    tags: ["Security", "Enterprise", "B2B"],
    raised: "$4.0M",
    users: "89k",
  },
];

// Mock data generator for infinite scroll
const generateMockFeedItems = (page: number, limit: number, role: UserRole) => {
  return Array.from({ length: limit }).map((_, i) => {
    const globalIndex = page * limit + i;
    const preset = STARTUP_PRESETS[globalIndex % STARTUP_PRESETS.length];

    let bountyAmount, affiliateCommission, price, ticketSize;
    let description = preset.oneLiner;

    if (role === "creator") {
      bountyAmount = `$${250 + (globalIndex % 4) * 100}`;
      affiliateCommission = `${10 + (globalIndex % 3) * 5}%`;
      description = `Seeking high-converting creators to review ${preset.startupName}. We offer ${affiliateCommission} rev-share plus a ${bountyAmount} flat bounty for verified signups.`;
    } else if (role === "consumer") {
      price = `$${29 + (globalIndex % 4) * 20}`;
      description = `Exclusive early bird access to ${preset.startupName}. Back our milestone deployment today for ${price}.`;
    } else if (role === "investor") {
      ticketSize = `$${50 + (globalIndex % 4) * 25}k check`;
      description = `Raising our Seed round. ARR grew 140% MoM with $48k MRR. Looking for value-add syndicate leads.`;
    }

    return {
      id: `feed_${globalIndex}`,
      startupName: preset.startupName,
      startupUsername: preset.startupUsername,
      founderName: preset.founderName,
      founderUsername: preset.founderUsername,
      founderId: `${(globalIndex % 2) + 1}`,
      oneLiner: preset.oneLiner,
      description,
      metrics: {
        raised: preset.raised,
        users: `${preset.users}+`,
      },
      tags: preset.tags,
      bountyAmount,
      affiliateCommission,
      price,
      ticketSize,
      imageUrl:
        globalIndex % 2 === 0 ? "/startup_feed_1.png" : "/startup_feed_2.png",
    };
  });
};

export async function getFeed(
  pageParam = 0,
  role: UserRole = "founder",
): Promise<FeedResponse> {
  const limit = 5;
  // Removed simulated latency for snappy UX

  const items = generateMockFeedItems(pageParam, limit, role);

  return {
    items,
    // Simulate end of feed after 5 pages
    nextCursor: pageParam < 4 ? pageParam + 1 : undefined,
  };
}
