"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export function useReviewQueue() {
  const supabase = createClient();

  return useQuery({
    queryKey: ["dashboard", "review-queue"],
    queryFn: async () => {
      const { data: users } = await supabase
        .from("users")
        .select("id, full_name, avatar_url")
        .eq("role", "qc");

      const { data: reviews } = await supabase
        .from("reviews")
        .select("id, reviewer_id, status, created_at, reviewed_at")
        .eq("status", "pending");

      const usersList = (users || []) as any[];
      const reviewsList = (reviews || []) as any[];

      if (usersList.length === 0 || reviewsList.length === 0) return [];

      const now = new Date();

      return usersList.map((reviewer) => {
        const reviewerReviews = reviewsList.filter((r) => r.reviewer_id === reviewer.id);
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
          reviewer,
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
