"use client";

import { useQuery } from "@tanstack/react-query";
import { SEED_USERS, SEED_TASKS } from "@/lib/seed-data";
import type { User } from "@/types/database";

export interface TeamMemberWorkload {
  user: Pick<User, "id" | "full_name" | "avatar_url" | "role">;
  statusCounts: {
    new: number;
    in_progress: number;
    waiting_review: number;
    rework: number;
    blocked: number;
  };
  totalOpen: number;
  isOverloaded: boolean;
}

export function useTeamWorkload() {
  return useQuery<TeamMemberWorkload[]>({
    queryKey: ["dashboard", "team-workload"],
    queryFn: async () => {
      const today = new Date().toISOString().split("T")[0];
      const users = SEED_USERS.filter(u => u.role === "be" || u.role === "lead_be");
      const tasks = SEED_TASKS.filter(t => !["done", "cancelled"].includes(t.status) && t.assignee_id);

      return users.map((user) => {
        const userTasks = tasks.filter((t) => t.assignee_id === user.id);
        const statusCounts = {
          new: 0,
          in_progress: 0,
          waiting_review: 0,
          rework: 0,
          blocked: 0,
        };

        let hasCriticalOverdue = false;

        userTasks.forEach((task) => {
          if (task.status in statusCounts) {
            statusCounts[task.status as keyof typeof statusCounts]++;
          }
          if (task.priority === "critical" && task.due_date && task.due_date < today) {
            hasCriticalOverdue = true;
          }
        });

        const totalOpen = userTasks.length;
        const isOverloaded = totalOpen > 5 || hasCriticalOverdue;

        return {
          user: { id: user.id, full_name: user.full_name, avatar_url: user.avatar_url, role: user.role },
          statusCounts,
          totalOpen,
          isOverloaded,
        };
      }).sort((a, b) => b.totalOpen - a.totalOpen);
    },
    staleTime: 60 * 1000,
    refetchInterval: 120 * 1000,
  });
}
