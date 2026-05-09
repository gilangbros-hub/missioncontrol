"use client";

import { useQuery } from "@tanstack/react-query";
import { useFilterStore } from "@/store";
import { SEED_TASKS, SEED_REVIEWS } from "@/lib/seed-data";

export interface KPIStatsData {
  openTasks: number;
  overdue: number;
  pendingReview: number;
  blocked: number;
  dueToday: number;
  myTasksToday: number;
  // Deltas vs last week (mock)
  openTasksDelta: number;
  overdueDelta: number;
  pendingReviewDelta: number;
  blockedDelta: number;
  dueTodayDelta: number;
  myTasksTodayDelta: number;
}

export function useKPIStats() {
  const { taskStatus, taskPriority, taskAssignee, searchQuery } = useFilterStore();

  return useQuery<KPIStatsData>({
    queryKey: ["dashboard", "kpi-stats", { taskStatus, taskPriority, taskAssignee, searchQuery }],
    queryFn: async () => {
      const today = new Date().toISOString().split("T")[0];
      const managerId = "u-lead-01";

      // Apply filters to tasks
      let tasks = [...SEED_TASKS];
      if (taskStatus.length > 0) tasks = tasks.filter(t => taskStatus.includes(t.status));
      if (taskPriority.length > 0) tasks = tasks.filter(t => taskPriority.includes(t.priority));
      if (taskAssignee) tasks = tasks.filter(t => t.assignee_id === taskAssignee);
      if (searchQuery) tasks = tasks.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()));

      const activeTasks = tasks.filter(t => !["done", "cancelled"].includes(t.status));
      const overdueTasks = tasks.filter(t => t.due_date && t.due_date < today && !["done", "cancelled"].includes(t.status));
      const blockedTasks = tasks.filter(t => t.status === "blocked");
      const dueTodayTasks = tasks.filter(t => t.due_date === today && !["done", "cancelled"].includes(t.status));
      const myTasksToday = tasks.filter(t => t.is_personal && t.assignee_id === managerId && t.due_date === today);
      const pendingReviews = SEED_REVIEWS.filter(r => r.status === "pending");

      return {
        openTasks: activeTasks.length,
        overdue: overdueTasks.length,
        pendingReview: pendingReviews.length,
        blocked: blockedTasks.length,
        dueToday: dueTodayTasks.length,
        myTasksToday: myTasksToday.length,
        // Mock deltas
        openTasksDelta: 3,
        overdueDelta: 1,
        pendingReviewDelta: -1,
        blockedDelta: 0,
        dueTodayDelta: 2,
        myTasksTodayDelta: 0,
      };
    },
    staleTime: 60 * 1000,
    refetchInterval: 120 * 1000,
  });
}
