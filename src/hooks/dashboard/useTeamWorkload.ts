"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export function useTeamWorkload() {
  const supabase = createClient();

  return useQuery({
    queryKey: ["dashboard", "team-workload"],
    queryFn: async () => {
      const today = new Date().toISOString().split("T")[0];
      
      const { data: users } = await supabase
        .from("users")
        .select("id, full_name, avatar_url, role")
        .in("role", ["be", "lead_be"]);

      const { data: tasks } = await supabase
        .from("tasks")
        .select("id, status, assignee_id, priority, due_date")
        .not("status", "in", '("done","cancelled")')
        .not("assignee_id", "is", null);

      const usersList = (users || []) as any[];
      const tasksList = (tasks || []) as any[];

      if (usersList.length === 0 || tasksList.length === 0) return [];

      return usersList.map((user) => {
        const userTasks = tasksList.filter((t) => t.assignee_id === user.id);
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
          if (
            task.priority === "critical" &&
            task.due_date &&
            task.due_date < today
          ) {
            hasCriticalOverdue = true;
          }
        });

        const totalOpen = userTasks.length;
        const isOverloaded = totalOpen > 5 || hasCriticalOverdue;

        return {
          user,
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
