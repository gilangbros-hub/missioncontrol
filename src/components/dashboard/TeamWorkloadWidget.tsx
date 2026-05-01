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
  const [drawerConfig, setDrawerConfig] = useState({ title: "", filterParams: {} });

  const openDrawer = (userName: string, userId: string) => {
    setDrawerConfig({ title: `${userName}'s Tasks`, filterParams: { assignee_id: userId } });
    setDrawerOpen(true);
  };

  if (isLoading) return <SkeletonCard lines={5} className="h-full animate-fade-in" style={{ animationDelay: "100ms" }} />;
  if (isError) return <ErrorState onRetry={() => refetch()} title="Failed to load workload" />;
  if (!workload || workload.length === 0) return <EmptyState icon={Users} title="No team members found" />;

  return (
    <>
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] p-4 shadow-[var(--shadow-sm)] flex flex-col h-full">
        <SectionHeader title="Team Workload" subtitle="Active tasks by assignee and status" />
        
        <div className="mt-4 flex-1 space-y-4">
          {workload.map(({ user, statusCounts, totalOpen, isOverloaded }) => {
            const getPct = (count: number) => totalOpen ? (count / totalOpen) * 100 : 0;
            
            return (
              <div 
                key={user.id} 
                className="group cursor-pointer"
                onClick={() => openDrawer(user.full_name, user.id)}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <UserAvatar name={user.full_name} avatarUrl={user.avatar_url} size="xs" />
                      {isOverloaded && (
                        <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[var(--color-danger)] ring-2 ring-[var(--color-bg-overlay)]" title="Overloaded (>5 tasks or critical overdue)" />
                      )}
                    </div>
                    <span className="text-xs font-500 text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">{user.full_name}</span>
                  </div>
                  <span className="text-[10px] font-600 text-[var(--color-text-secondary)]">{totalOpen} tasks</span>
                </div>
                
                {/* Horizontal Bar Chart */}
                <div className="h-2 flex rounded-full overflow-hidden bg-[var(--color-bg-subtle)]">
                  {statusCounts.new > 0 && <div style={{ width: `${getPct(statusCounts.new)}%` }} className="bg-[var(--color-text-muted)]" title={`New: ${statusCounts.new}`} />}
                  {statusCounts.in_progress > 0 && <div style={{ width: `${getPct(statusCounts.in_progress)}%` }} className="bg-[var(--color-info)]" title={`In Progress: ${statusCounts.in_progress}`} />}
                  {statusCounts.waiting_review > 0 && <div style={{ width: `${getPct(statusCounts.waiting_review)}%` }} className="bg-[var(--color-warning)]" title={`Review: ${statusCounts.waiting_review}`} />}
                  {statusCounts.rework > 0 && <div style={{ width: `${getPct(statusCounts.rework)}%` }} className="bg-[hsl(265,60%,52%)]" title={`Rework: ${statusCounts.rework}`} />}
                  {statusCounts.blocked > 0 && <div style={{ width: `${getPct(statusCounts.blocked)}%` }} className="bg-[var(--color-danger)]" title={`Blocked: ${statusCounts.blocked}`} />}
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
