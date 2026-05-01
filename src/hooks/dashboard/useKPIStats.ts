"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { useFilterStore } from "@/store";

export function useKPIStats() {
  const supabase = createClient();
  const { taskStatus, taskPriority, taskAssignee, searchQuery } = useFilterStore();

  return useQuery({
    queryKey: ["dashboard", "kpi-stats", { taskStatus, taskPriority, taskAssignee, searchQuery }],
    queryFn: async () => {
      const today = new Date().toISOString().split("T")[0];
      const { data: { session } } = await supabase.auth.getSession();
      const userId = session?.user?.id;

      // Helper function to apply filters
      const applyFilters = (query: any) => {
        if (taskStatus.length > 0) query = query.in("status", taskStatus);
        if (taskPriority.length > 0) query = query.in("priority", taskPriority);
        if (taskAssignee) query = query.eq("assignee_id", taskAssignee);
        if (searchQuery) query = query.ilike("title", `%${searchQuery}%`);
        return query;
      };

      // 1. Open Tasks
      let openQ = supabase.from("tasks").select("*", { count: "exact", head: true }).not("status", "in", '("done","cancelled")');
      const { count: openTasks } = await applyFilters(openQ);

      // 2. Overdue
      let overdueQ = supabase.from("tasks").select("*", { count: "exact", head: true }).not("status", "in", '("done","cancelled")').lt("due_date", today);
      const { count: overdue } = await applyFilters(overdueQ);

      // 3. Pending Review
      const { count: pendingReview } = await supabase.from("reviews").select("*", { count: "exact", head: true }).eq("status", "pending");

      // 4. Blocked
      let blockedQ = supabase.from("tasks").select("*", { count: "exact", head: true }).eq("status", "blocked");
      const { count: blocked } = await applyFilters(blockedQ);

      // 5. Due Today
      let dueTodayQ = supabase.from("tasks").select("*", { count: "exact", head: true }).not("status", "in", '("done","cancelled")').eq("due_date", today);
      const { count: dueToday } = await applyFilters(dueTodayQ);

      // 6. My Tasks Today
      let myTasksToday = 0;
      if (userId) {
        let myTasksQ = supabase.from("tasks").select("*", { count: "exact", head: true }).eq("is_personal", true).eq("assignee_id", userId).eq("due_date", today);
        const { count } = await applyFilters(myTasksQ);
        myTasksToday = count || 0;
      }

      return {
        openTasks: openTasks || 0,
        overdue: overdue || 0,
        pendingReview: pendingReview || 0,
        blocked: blocked || 0,
        dueToday: dueToday || 0,
        myTasksToday,
      };
    },
    staleTime: 60 * 1000,
    refetchInterval: 120 * 1000,
  });
}
