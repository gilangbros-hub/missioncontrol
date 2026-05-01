"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export function useWeekAtRisk() {
  const supabase = createClient();

  return useQuery({
    queryKey: ["dashboard", "week-at-risk"],
    queryFn: async () => {
      const today = new Date();
      const nextWeek = new Date(today);
      nextWeek.setDate(nextWeek.getDate() + 7);
      
      const todayStr = today.toISOString().split("T")[0];
      const nextWeekStr = nextWeek.toISOString().split("T")[0];

      const { data: tasks } = await supabase
        .from("tasks")
        .select("id, title, status, due_date, priority")
        .in("status", ["new", "blocked"])
        .gte("due_date", todayStr)
        .lte("due_date", nextWeekStr)
        .order("priority", { ascending: false });

      return (tasks || []) as any[];
    },
    staleTime: 60 * 1000,
    refetchInterval: 120 * 1000,
  });
}
