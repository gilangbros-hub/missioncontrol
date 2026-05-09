"use client";

import { useQuery } from "@tanstack/react-query";
import { SEED_TASKS } from "@/lib/seed-data";
import type { Task } from "@/types/database";

export type PersonalTask = Pick<Task, "id" | "title" | "status" | "due_date" | "priority">;

export function usePersonalTasks() {
  return useQuery<PersonalTask[]>({
    queryKey: ["dashboard", "personal-tasks"],
    queryFn: async () => {
      const managerId = "u-lead-01";

      return SEED_TASKS
        .filter(t => t.is_personal && t.assignee_id === managerId && !["done", "cancelled"].includes(t.status))
        .sort((a, b) => {
          if (!a.due_date) return 1;
          if (!b.due_date) return -1;
          return a.due_date.localeCompare(b.due_date);
        })
        .map(t => ({ id: t.id, title: t.title, status: t.status, due_date: t.due_date, priority: t.priority }));
    },
    staleTime: 60 * 1000,
    refetchInterval: 120 * 1000,
  });
}
