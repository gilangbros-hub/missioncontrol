"use client";

import { useTeamWorkload } from "@/hooks/dashboard/useTeamWorkload";
import { SectionHeader } from "@/components/ui/section-header";
import { SkeletonCard } from "@/components/ui/skeleton";
import { SEED_TASKS } from "@/lib/seed-data";
import { cn } from "@/lib/utils";
import { useMemo } from "react";
import { startOfWeek, addDays, format } from "date-fns";

export function WorkloadHeatmap() {
  const { data: workload, isLoading } = useTeamWorkload();

  // Compute actual heatmap data from seed tasks
  const heatmapData = useMemo(() => {
    if (!workload) return null;

    const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 }); // Monday
    const weekDays = Array.from({ length: 5 }, (_, i) => {
      const date = addDays(weekStart, i);
      return { label: format(date, "EEE"), dateStr: format(date, "yyyy-MM-dd") };
    });

    const grid = workload.slice(0, 5).map(({ user }) => {
      const cells = weekDays.map(day => {
        const count = SEED_TASKS.filter(t =>
          t.assignee_id === user.id &&
          t.due_date === day.dateStr &&
          !["done", "cancelled"].includes(t.status)
        ).length;
        return count;
      });
      return { user, cells };
    });

    return { weekDays, grid };
  }, [workload]);

  if (isLoading) return <SkeletonCard lines={6} className="h-full animate-fade-in" style={{ animationDelay: "700ms" }} />;
  if (!workload || workload.length === 0 || !heatmapData) return null;

  const getCellColor = (count: number) => {
    if (count === 0) return "bg-[var(--color-bg-subtle)]";
    if (count === 1) return "bg-[var(--color-primary-muted)]";
    if (count === 2) return "bg-[var(--color-warning)]";
    return "bg-[var(--color-danger)]";
  };

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] p-4 shadow-[var(--shadow-sm)] flex flex-col h-full">
      <SectionHeader title="Weekly Heatmap" subtitle="Tasks due per day this week" />

      <div className="mt-4 flex-1 overflow-x-auto">
        <div className="min-w-[320px]">
          {/* Header row */}
          <div className="grid grid-cols-[100px_repeat(5,1fr)] gap-1 mb-2">
            <div />
            {heatmapData.weekDays.map(d => (
              <div key={d.dateStr} className="text-center text-[10px] font-600 text-[var(--color-text-muted)] uppercase">
                {d.label}
              </div>
            ))}
          </div>

          {/* Data rows */}
          <div className="space-y-1">
            {heatmapData.grid.map(({ user, cells }) => (
              <div key={user.id} className="grid grid-cols-[100px_repeat(5,1fr)] gap-1 items-center">
                <div className="text-xs font-500 text-[var(--color-text-primary)] truncate pr-2">
                  {user.full_name.split(" ")[0]}
                </div>
                {cells.map((count, dIdx) => (
                  <div
                    key={dIdx}
                    className={cn("h-7 rounded-sm w-full transition-colors flex items-center justify-center", getCellColor(count))}
                    title={`${user.full_name} — ${heatmapData.weekDays[dIdx].label}: ${count} task${count !== 1 ? "s" : ""}`}
                  >
                    {count > 0 && (
                      <span className="text-[10px] font-600 text-white/90">{count}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-3 flex items-center justify-end gap-3 text-[10px] text-[var(--color-text-muted)]">
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-[var(--color-bg-subtle)]" /> 0</div>
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-[var(--color-primary-muted)]" /> 1</div>
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-[var(--color-warning)]" /> 2</div>
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-[var(--color-danger)]" /> 3+</div>
      </div>
    </div>
  );
}
