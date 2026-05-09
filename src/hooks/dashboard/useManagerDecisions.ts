"use client";

import { useQuery } from "@tanstack/react-query";
import { SEED_TASKS, SEED_REVIEWS, SEED_REQUESTS } from "@/lib/seed-data";
import type { Task, Review, Request } from "@/types/database";

export interface ManagerDecisionsData {
  blockedTasks: Pick<Task, "id" | "title" | "status" | "priority" | "updated_at">[];
  reworkReviews: (Pick<Review, "id" | "status" | "severity" | "updated_at"> & { taskTitle: string })[];
  clarificationRequests: Pick<Request, "id" | "title" | "status" | "priority_score" | "updated_at">[];
}

export function useManagerDecisions() {
  return useQuery<ManagerDecisionsData>({
    queryKey: ["dashboard", "manager-decisions"],
    queryFn: async () => {
      const blockedTasks = SEED_TASKS
        .filter(t => t.status === "blocked")
        .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
        .slice(0, 5)
        .map(t => ({ id: t.id, title: t.title, status: t.status, priority: t.priority, updated_at: t.updated_at }));

      const reworkReviews = SEED_REVIEWS
        .filter(r => r.status === "rework_needed")
        .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
        .slice(0, 5)
        .map(r => {
          const task = SEED_TASKS.find(t => t.id === r.task_id);
          return { id: r.id, status: r.status, severity: r.severity, updated_at: r.updated_at, taskTitle: task?.title || "Unknown Task" };
        });

      const clarificationRequests = SEED_REQUESTS
        .filter(r => r.status === "clarification_needed")
        .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
        .slice(0, 5)
        .map(r => ({ id: r.id, title: r.title, status: r.status, priority_score: r.priority_score, updated_at: r.updated_at }));

      return { blockedTasks, reworkReviews, clarificationRequests };
    },
    staleTime: 60 * 1000,
    refetchInterval: 120 * 1000,
  });
}
