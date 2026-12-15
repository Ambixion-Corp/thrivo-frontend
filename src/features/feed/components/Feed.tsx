"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getFeed } from "../api/getFeed";
import { FeedCard } from "./FeedCard";
import { useEffect, useRef } from "react";
import { UserRole } from "../types";

interface FeedProps {
  role?: UserRole;
}

export function Feed({ role = "founder" }: FeedProps) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status } =
    useInfiniteQuery({
      queryKey: ["feed", role],
      queryFn: ({ pageParam = 0 }) => getFeed(pageParam, role),
      initialPageParam: 0,
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    });

  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 },
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (status === "pending") {
    return (
      <div className="w-full flex flex-col items-center justify-center py-2 gap-6">
        <div className="w-full max-w-[375px] aspect-[9/15.2] rounded-[28px] bg-white/[0.04] border border-white/10 animate-pulse shadow-2xl" />
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="py-20 text-center text-rose-400">
        Error loading pitch reels. Please try again.
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-8 w-full mx-auto">
      {data.pages.map((page, pageIndex) => (
        <div key={pageIndex} className="contents">
          {page.items.map((item) => (
            <div key={item.id} className="w-full flex justify-center">
              <FeedCard item={item} role={role} />
            </div>
          ))}
        </div>
      ))}

      <div
        ref={loadMoreRef}
        className="w-full flex items-center justify-center py-6"
      >
        {isFetchingNextPage ? (
          <div className="h-7 w-7 rounded-full border-2 border-zinc-700 border-t-[#2EE59D] animate-spin" />
        ) : !hasNextPage ? (
          <p className="text-zinc-500 text-xs font-medium">
            You&apos;re all caught up on live pitches
          </p>
        ) : null}
      </div>
    </div>
  );
}
