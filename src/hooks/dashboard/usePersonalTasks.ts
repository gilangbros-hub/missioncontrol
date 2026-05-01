"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export function usePersonalTasks() {
  const supabase = createClient();

  return useQuery({
    queryKey: ["dashboard", "personal-tasks"],
    queryFn: async () => {
      const { data: { session } } = await supabase.auth.getSession();
      const userId = session?.user?.id;
      if (!userId) return [];

      const { data: tasks } = await supabase
        .from("tasks")
        .select("id, title, status, due_date, priority")
        .eq("is_personal", true)
        .eq("assignee_id", userId)
        .not("status", "in", '("done","cancelled")')
        .order("due_date", { ascending: true });

      return (tasks || []) as any[];
    },
    staleTime: 60 * 1000,
    refetchInterval: 120 * 1000,
  });
}
