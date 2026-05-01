"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export function useManagerDecisions() {
  const supabase = createClient();

  return useQuery({
    queryKey: ["dashboard", "manager-decisions"],
    queryFn: async () => {
      const [
        { data: blockedTasks },
        { data: reworkReviews },
        { data: clarificationRequests },
      ] = await Promise.all([
        supabase
          .from("tasks")
          .select("id, title, status, priority, updated_at")
          .eq("status", "blocked")
          .order("updated_at", { ascending: false })
          .limit(5),
        supabase
          .from("reviews")
          .select("id, status, severity, updated_at, tasks!inner(id, title)")
          .eq("status", "rework_needed")
          .order("updated_at", { ascending: false })
          .limit(5),
        supabase
          .from("requests")
          .select("id, title, status, priority_score, updated_at")
          .eq("status", "clarification_needed")
          .order("updated_at", { ascending: false })
          .limit(5),
      ]);

      return {
        blockedTasks: (blockedTasks || []) as any[],
        reworkReviews: (reworkReviews || []) as any[],
        clarificationRequests: (clarificationRequests || []) as any[],
      };
    },
    staleTime: 60 * 1000,
    refetchInterval: 120 * 1000,
  });
}
