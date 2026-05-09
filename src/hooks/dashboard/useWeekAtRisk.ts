"use client";

import { useQuery } from "@tanstack/react-query";
import { SEED_TASKS } from "@/lib/seed-data";
import type { Task } from "@/types/database";

export type WeekAtRiskTask = Pick<Task, "id" | "title" | "status" | "due_date" | "priority">;

export function useWeekAtRisk() {
  return useQuery<WeekAtRiskTask[]>({
    queryKey: ["dashboard", "week-at-risk"],
    queryFn: async () => {
      const today = new Date();
      const nextWeek = new Date(today);
      nextWeek.setDate(nextWeek.getDate() + 7);

      const todayStr = today.toISOString().split("T")[0];
      const nextWeekStr = nextWeek.toISOString().split("T")[0];

      return SEED_TASKS
        .filter(t =>
          ["new", "blocked"].includes(t.status) &&
          t.due_date &&
          t.due_date >= todayStr &&
          t.due_date <= nextWeekStr
        )
        .sort((a, b) => {
          const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        })
        .map(t => ({ id: t.id, title: t.title, status: t.status, due_date: t.due_date, priority: t.priority }));
    },
    staleTime: 60 * 1000,
    refetchInterval: 120 * 1000,
  });
}
