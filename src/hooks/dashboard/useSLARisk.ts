"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export function useSLARisk() {
  const supabase = createClient();

  return useQuery({
    queryKey: ["dashboard", "sla-risk"],
    queryFn: async () => {
      const { data: tasks } = await supabase
        .from("tasks")
        .select("id, created_at")
        .not("status", "in", '("done","cancelled")');

      const buckets = {
        under1: 0,
        days1to3: 0,
        days3to7: 0,
        over7: 0,
      };

      const tasksList = (tasks || []) as any[];

      if (tasksList.length === 0) return buckets;

      const now = new Date();

      tasksList.forEach((task) => {
        const diffTime = Math.abs(now.getTime() - new Date(task.created_at).getTime());
        const days = diffTime / (1000 * 60 * 60 * 24);

        if (days < 1) buckets.under1++;
        else if (days < 3) buckets.days1to3++;
        else if (days < 7) buckets.days3to7++;
        else buckets.over7++;
      });

      return buckets;
    },
    staleTime: 60 * 1000,
    refetchInterval: 120 * 1000,
  });
}
