import { Founder } from "../types";

// Mock Data
const MOCK_FOUNDERS: Record<string, Founder> = {
  "1": {
    id: "1",
    name: "Dev Tribhuwan",
    username: "@dev",
    headline: "Building the Operating System for Entrepreneurship",
    bio: "Serial entrepreneur passionate about removing friction from the startup journey. Previously built and scaled two B2B SaaS platforms. Now focused on unifying founders, creators, and investors through Unify.",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80",
    location: "San Francisco, CA",
    socials: {
      twitter: "https://twitter.com/devtribhuwan",
      linkedin: "https://linkedin.com/in/devtribhuwan",
    },
    metrics: {
      totalRaised: "$12.5M",
      exits: 1,
      startupsFounded: 3,
    },
    startups: [
      {
        id: "s1",
        name: "Unify",
        username: "@unify",
        description:
          "The unified platform connecting founders, creators, investors, and consumers.",
        role: "Founder & CEO",
        status: "Active",
        metrics: {
          raised: "$4.5M",
        },
      },
      {
        id: "s2",
        name: "Ambixion Corp",
        username: "@ambixion",
        description:
          "Parent company incubating next-gen startup infrastructure.",
        role: "Founder",
        status: "Active",
      },
      {
        id: "s3",
        name: "PrevSaaS",
        username: "@prevsaas",
        description: "B2B Analytics tool for mid-market.",
        role: "Co-founder",
        status: "Acquired",
        metrics: {
          arr: "$2M+",
        },
      },
    ],
  },
  "2": {
    id: "2",
    name: "Alex Chen",
    username: "@alexchen",
    headline: "AI Researcher turned Founder",
    bio: "Ex-DeepMind researcher building applied AI tools for developers. Obsessed with developer experience and generative models.",
    avatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80",
    location: "London, UK",
    socials: {
      twitter: "https://twitter.com/alexchen",
    },
    metrics: {
      totalRaised: "$2M",
      exits: 0,
      startupsFounded: 1,
    },
    startups: [
      {
        id: "s4",
        name: "NeuralDev",
        username: "@neuraldev",
        description:
          "AI pair programmer that understands your entire codebase context.",
        role: "CEO & Co-founder",
        status: "Active",
        metrics: {
          users: "10,000+",
          raised: "$2M",
        },
      },
    ],
  },
};

/**
 * Simulates fetching a founder profile by ID with a network delay.
 */
export async function getFounderById(id: string): Promise<Founder> {
  // Simulate network latency (200ms)
  await new Promise((r) => setTimeout(r, 200));

  const founder = MOCK_FOUNDERS[id] || MOCK_FOUNDERS["1"];
  return founder;
}

/**
 * Simulates fetching a list of featured founders.
 */
export async function getFeaturedFounders(): Promise<Founder[]> {
  const delay = Math.floor(Math.random() * 800) + 400;
  await new Promise((r) => setTimeout(r, delay));

  return Object.values(MOCK_FOUNDERS);
}
