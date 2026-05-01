"use client";

import { useWeekAtRisk } from "@/hooks/dashboard/useWeekAtRisk";
import { SectionHeader } from "@/components/ui/section-header";
import { SkeletonCard } from "@/components/ui/skeleton";
import { PriorityBadge } from "@/components/ui/priority-badge";
import { AlertTriangle } from "lucide-react";
import { format } from "date-fns";

export function WeekAtRiskWidget() {
  const { data: tasks, isLoading } = useWeekAtRisk();

  if (isLoading) return <SkeletonCard lines={4} className="h-full animate-fade-in" style={{ animationDelay: "600ms" }} />;
  if (!tasks || tasks.length === 0) return null;

  return (
    <div className="rounded-xl border border-[var(--color-danger-subtle)] bg-[var(--color-bg-overlay)] p-4 shadow-[var(--shadow-sm)] flex flex-col h-full relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-[var(--color-danger)]" />
      
      <SectionHeader 
        title="This Week at Risk" 
        subtitle={`${tasks.length} tasks due soon but not started or blocked`} 
      />
      
      <div className="mt-4 flex-1 space-y-3">
        {tasks.map(task => (
          <div key={task.id} className="flex justify-between items-start gap-2 p-2 hover:bg-[var(--color-bg-subtle)] rounded transition-colors">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-600 text-[var(--color-text-primary)] truncate">{task.title}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] text-[var(--color-danger)] font-500 uppercase">{task.status}</span>
                <span className="text-[10px] text-[var(--color-text-muted)]">Due {task.due_date ? format(new Date(task.due_date), "MMM d") : "Unknown"}</span>
              </div>
            </div>
            <PriorityBadge priority={task.priority} size="sm" showIcon={false} />
          </div>
        ))}
      </div>
    </div>
  );
}
