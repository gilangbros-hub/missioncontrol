"use client";

import { useTeamWorkload } from "@/hooks/dashboard/useTeamWorkload";
import { UserAvatar } from "@/components/ui/user-avatar";
import { SectionHeader } from "@/components/ui/section-header";
import { SkeletonCard } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/error-state";
import { EmptyState } from "@/components/ui/empty-state";
import { Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { DrillDownDrawer } from "./DrillDownDrawer";

export function TeamWorkloadWidget() {
  const { data: workload, isLoading, isError, refetch } = useTeamWorkload();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerConfig, setDrawerConfig] = useState({ title: "", filterParams: {} as Record<string, unknown> });

  const openDrawer = (userName: string, userId: string) => {
    setDrawerConfig({ title: `${userName}'s Tasks`, filterParams: { assignee_id: userId } });
    setDrawerOpen(true);
  };

  if (isLoading) return <SkeletonCard lines={5} className="h-full animate-fade-in" style={{ animationDelay: "100ms" }} />;
  if (isError) return <ErrorState onRetry={() => refetch()} title="Failed to load workload" />;
  if (!workload || workload.length === 0) return <EmptyState icon={Users} title="No team members found" message="No tasks yet. Add the first task for your team." />;

  return (
    <>
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] p-4 shadow-[var(--shadow-sm)] flex flex-col h-full">
        <SectionHeader title="Team Workload" subtitle="Active tasks by assignee and status" />

        {/* Legend */}
        <div className="mt-3 flex items-center gap-3 text-[10px] text-[var(--color-text-muted)]">
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-sm bg-[var(--color-text-muted)]" /> New</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-sm bg-[var(--color-info)]" /> In Progress</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-sm bg-[var(--color-warning)]" /> Review</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-sm bg-[hsl(265,60%,52%)]" /> Rework</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-sm bg-[var(--color-danger)]" /> Blocked</div>
        </div>

        <div className="mt-4 flex-1 space-y-4 overflow-y-auto">
          {workload.map(({ user, statusCounts, totalOpen, isOverloaded }) => {
            const getPct = (count: number) => totalOpen ? (count / totalOpen) * 100 : 0;

            return (
              <div
                key={user.id}
                className="group cursor-pointer"
                onClick={() => openDrawer(user.full_name, user.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter") openDrawer(user.full_name, user.id); }}
                aria-label={`${user.full_name}: ${totalOpen} open tasks${isOverloaded ? " (overloaded)" : ""}`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <UserAvatar name={user.full_name} avatarUrl={user.avatar_url} size="xs" />
                      {isOverloaded && (
                        <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[var(--color-danger)] ring-2 ring-[var(--color-bg-overlay)]" title="Overloaded (>5 tasks or critical overdue)" />
                      )}
                    </div>
                    <span className="text-xs font-500 text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">{user.full_name}</span>
                  </div>
                  <span className={cn("text-[10px] font-600 tabular-nums", isOverloaded ? "text-[var(--color-danger)]" : "text-[var(--color-text-secondary)]")}>
                    {totalOpen} tasks
                  </span>
                </div>

                {/* Horizontal Stacked Bar */}
                <div className="h-2.5 flex rounded-full overflow-hidden bg-[var(--color-bg-subtle)]">
                  {statusCounts.new > 0 && <div style={{ width: `${getPct(statusCounts.new)}%` }} className="bg-[var(--color-text-muted)] transition-all" title={`New: ${statusCounts.new}`} />}
                  {statusCounts.in_progress > 0 && <div style={{ width: `${getPct(statusCounts.in_progress)}%` }} className="bg-[var(--color-info)] transition-all" title={`In Progress: ${statusCounts.in_progress}`} />}
                  {statusCounts.waiting_review > 0 && <div style={{ width: `${getPct(statusCounts.waiting_review)}%` }} className="bg-[var(--color-warning)] transition-all" title={`Review: ${statusCounts.waiting_review}`} />}
                  {statusCounts.rework > 0 && <div style={{ width: `${getPct(statusCounts.rework)}%` }} className="bg-[hsl(265,60%,52%)] transition-all" title={`Rework: ${statusCounts.rework}`} />}
                  {statusCounts.blocked > 0 && <div style={{ width: `${getPct(statusCounts.blocked)}%` }} className="bg-[var(--color-danger)] transition-all" title={`Blocked: ${statusCounts.blocked}`} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <DrillDownDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title={drawerConfig.title}
        filterParams={drawerConfig.filterParams}
      />
    </>
  );
}
