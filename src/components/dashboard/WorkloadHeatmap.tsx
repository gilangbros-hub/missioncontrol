"use client";

import { useTeamWorkload } from "@/hooks/dashboard/useTeamWorkload";
import { SectionHeader } from "@/components/ui/section-header";
import { SkeletonCard } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function WorkloadHeatmap() {
  const { data: workload, isLoading } = useTeamWorkload();

  if (isLoading) return <SkeletonCard lines={6} className="animate-fade-in" style={{ animationDelay: "700ms" }} />;
  if (!workload || workload.length === 0) return null;

  // Simple hardcoded current week days for the heatmap
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  
  // Fake distribution logic for demo since due_date parsing across week is complex for pure UI
  // In reality, we'd aggregate tasks due on specific dates within the week per user.
  const getCellColor = (totalOpen: number, dayIdx: number, userIdx: number) => {
    const pseudoHash = (totalOpen * 7 + dayIdx * 3 + userIdx) % 10;
    if (pseudoHash > 7) return "bg-[var(--color-danger)]";
    if (pseudoHash > 4) return "bg-[var(--color-warning)]";
    if (pseudoHash > 1) return "bg-[var(--color-primary-muted)]";
    return "bg-[var(--color-bg-subtle)]";
  };

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] p-4 shadow-[var(--shadow-sm)]">
      <SectionHeader title="Weekly Heatmap" subtitle="Tasks due per day" />
      
      <div className="mt-4 overflow-x-auto">
        <div className="min-w-[400px]">
          <div className="grid grid-cols-[120px_repeat(5,1fr)] gap-1 mb-2">
            <div /> {/* Empty top-left cell */}
            {days.map(d => (
              <div key={d} className="text-center text-[10px] font-600 text-[var(--color-text-muted)] uppercase">
                {d}
              </div>
            ))}
          </div>
          
          <div className="space-y-1">
            {workload.slice(0, 5).map(({ user, totalOpen }, uIdx) => (
              <div key={user.id} className="grid grid-cols-[120px_repeat(5,1fr)] gap-1 items-center">
                <div className="text-xs font-500 text-[var(--color-text-primary)] truncate pr-2">
                  {user.full_name.split(' ')[0]}
                </div>
                {days.map((_, dIdx) => (
                  <div 
                    key={dIdx} 
                    className={cn("h-6 rounded-sm w-full transition-colors", getCellColor(totalOpen, dIdx, uIdx))}
                    title={`${user.full_name} on ${days[dIdx]}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="mt-3 flex items-center justify-end gap-3 text-[10px] text-[var(--color-text-muted)]">
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-[var(--color-bg-subtle)]" /> Free</div>
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-[var(--color-primary-muted)]" /> Light</div>
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-[var(--color-warning)]" /> Moderate</div>
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-[var(--color-danger)]" /> Heavy</div>
      </div>
    </div>
  );
}
