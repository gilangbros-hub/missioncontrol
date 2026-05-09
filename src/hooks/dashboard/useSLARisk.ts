"use client";

import { useQuery } from "@tanstack/react-query";
import { SEED_TASKS } from "@/lib/seed-data";

export interface SLABuckets {
  under1: number;
  days1to3: number;
  days3to7: number;
  over7: number;
}

export function useSLARisk() {
  return useQuery<SLABuckets>({
    queryKey: ["dashboard", "sla-risk"],
    queryFn: async () => {
      const activeTasks = SEED_TASKS.filter(t => !["done", "cancelled"].includes(t.status));

      const buckets: SLABuckets = {
        under1: 0,
        days1to3: 0,
        days3to7: 0,
        over7: 0,
      };

      const now = new Date();

      activeTasks.forEach((task) => {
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
