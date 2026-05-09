"use client";

import { useQuery } from "@tanstack/react-query";
import { SEED_USERS, SEED_REVIEWS } from "@/lib/seed-data";
import type { User } from "@/types/database";

export interface ReviewerQueueItem {
  reviewer: Pick<User, "id" | "full_name" | "avatar_url">;
  pendingCount: number;
  oldestDays: number;
  isAtRisk: boolean;
}

export function useReviewQueue() {
  return useQuery<ReviewerQueueItem[]>({
    queryKey: ["dashboard", "review-queue"],
    queryFn: async () => {
      const qcUsers = SEED_USERS.filter(u => u.role === "qc");
      const pendingReviews = SEED_REVIEWS.filter(r => r.status === "pending");

      if (qcUsers.length === 0 || pendingReviews.length === 0) return [];

      const now = new Date();

      return qcUsers.map((reviewer) => {
        const reviewerReviews = pendingReviews.filter((r) => r.reviewer_id === reviewer.id);
        const count = reviewerReviews.length;

        let oldestDays = 0;
        if (count > 0) {
          const oldestReview = reviewerReviews.reduce((oldest, current) =>
            new Date(current.created_at) < new Date(oldest.created_at) ? current : oldest
          );
          const diffTime = Math.abs(now.getTime() - new Date(oldestReview.created_at).getTime());
          oldestDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        }

        const isAtRisk = oldestDays > 2;

        return {
          reviewer: { id: reviewer.id, full_name: reviewer.full_name, avatar_url: reviewer.avatar_url },
          pendingCount: count,
          oldestDays,
          isAtRisk,
        };
      }).sort((a, b) => b.pendingCount - a.pendingCount);
    },
    staleTime: 60 * 1000,
    refetchInterval: 120 * 1000,
  });
}
