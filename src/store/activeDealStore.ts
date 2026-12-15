import { create } from "zustand";
import { FeedItem } from "@/features/feed/types";
import { STARTUP_PRESETS } from "@/features/feed/api/getFeed";

const DEFAULT_DEAL: FeedItem = {
  ...STARTUP_PRESETS[0],
  id: "feed_0",
  ticketSize: "$25k min check",
};

interface ActiveDealState {
  activeDeal: FeedItem;
  isMobileSheetOpen: boolean;
  isNdaModalOpen: boolean;
  setActiveDeal: (deal: FeedItem) => void;
  setMobileSheetOpen: (open: boolean) => void;
  setNdaModalOpen: (open: boolean) => void;
}

export const useActiveDealStore = create<ActiveDealState>((set) => ({
  activeDeal: DEFAULT_DEAL,
  isMobileDealSheetOpen: false,
  isMobileSheetOpen: false,
  isNdaModalOpen: false,
  setActiveDeal: (deal) => set({ activeDeal: deal }),
  setMobileSheetOpen: (open) => set({ isMobileSheetOpen: open }),
  setNdaModalOpen: (open) => set({ isNdaModalOpen: open }),
}));
