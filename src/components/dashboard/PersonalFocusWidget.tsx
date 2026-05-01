"use client";

import { usePersonalTasks } from "@/hooks/dashboard/usePersonalTasks";
import { SectionHeader } from "@/components/ui/section-header";
import { SkeletonCard } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { ClipboardList, CheckCircle2 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function PersonalFocusWidget() {
  const { data: tasks, isLoading } = usePersonalTasks();
  const [completedLocally, setCompletedLocally] = useState<Set<string>>(new Set());

  if (isLoading) return <SkeletonCard lines={4} className="h-full animate-fade-in" style={{ animationDelay: "500ms" }} />;
  if (!tasks || tasks.length === 0) return null; // Can optionally hide or show empty state

  const visibleTasks = tasks.filter(t => !completedLocally.has(t.id)).slice(0, 5);

  const toggleComplete = (id: string) => {
    // Optimistic UI for checkbox
    const newSet = new Set(completedLocally);
    newSet.add(id);
    setCompletedLocally(newSet);
    // Real implementation would mutate the task status in Supabase here
  };

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] p-4 shadow-[var(--shadow-sm)] flex flex-col h-full bg-gradient-to-br from-[var(--color-primary-subtle)] to-[var(--color-bg-overlay)]">
      <SectionHeader title="My Focus Today" subtitle="Your personal tasks and reminders" />
      
      <div className="mt-4 flex-1 space-y-2">
        {visibleTasks.length === 0 ? (
          <EmptyState icon={CheckCircle2} title="All done!" message="You've completed your tasks for today." className="py-8" />
        ) : (
          visibleTasks.map(task => {
            const isOverdue = task.due_date && new Date(task.due_date) < new Date();
            return (
              <div key={task.id} className="flex items-start gap-3 p-2.5 rounded-lg bg-[var(--color-bg-overlay)] border border-[var(--color-border)] shadow-sm">
                <button 
                  onClick={() => toggleComplete(task.id)}
                  className="mt-0.5 h-4 w-4 rounded-sm border-2 border-[var(--color-border-strong)] flex-shrink-0 hover:border-[var(--color-primary)] transition-colors"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-500 text-[var(--color-text-primary)] truncate">{task.title}</p>
                  {task.due_date && (
                    <p className={cn("text-[10px] mt-0.5", isOverdue ? "text-[var(--color-danger)]" : "text-[var(--color-text-muted)]")}>
                      {isOverdue ? "Overdue" : "Due"} {format(new Date(task.due_date), "MMM d")}
                    </p>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
