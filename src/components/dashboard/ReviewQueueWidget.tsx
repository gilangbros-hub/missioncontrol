"use client";

import { useReviewQueue } from "@/hooks/dashboard/useReviewQueue";
import { UserAvatar } from "@/components/ui/user-avatar";
import { SectionHeader } from "@/components/ui/section-header";
import { SkeletonCard } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/error-state";
import { EmptyState } from "@/components/ui/empty-state";
import { GitPullRequest, Clock, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function ReviewQueueWidget() {
  const { data: queue, isLoading, isError, refetch } = useReviewQueue();

  if (isLoading) return <SkeletonCard lines={4} className="h-full animate-fade-in" style={{ animationDelay: "200ms" }} />;
  if (isError) return <ErrorState onRetry={() => refetch()} title="Failed to load review queue" />;
  if (!queue || queue.length === 0) return <EmptyState icon={GitPullRequest} title="Review queue is clear" message="Great work. No pending reviews." />;

  // Calculate average turnaround (mock: use oldest days as proxy)
  const avgTurnaround = queue.length > 0
    ? Math.round(queue.reduce((sum, q) => sum + q.oldestDays, 0) / queue.length)
    : 0;

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] p-4 shadow-[var(--shadow-sm)] flex flex-col h-full">
      <SectionHeader
        title="Review Queue"
        subtitle="Pending items by QC reviewer"
        action={
          <div className="text-right">
            <p className="text-[10px] text-[var(--color-text-muted)]">Avg turnaround</p>
            <p className="text-sm font-700 text-[var(--color-text-primary)] tabular-nums">{avgTurnaround}d</p>
          </div>
        }
      />

      <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
        {queue.map(({ reviewer, pendingCount, oldestDays, isAtRisk }) => (
          <div key={reviewer.id} className="flex items-center justify-between p-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-muted)] transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <UserAvatar name={reviewer.full_name} avatarUrl={reviewer.avatar_url} size="sm" />
              <div>
                <p className="text-xs font-500 text-[var(--color-text-primary)]">{reviewer.full_name}</p>
                <div className="flex items-center gap-1 mt-0.5 text-[10px]">
                  {isAtRisk ? (
                    <AlertCircle className="h-3 w-3 text-[var(--color-danger)]" />
                  ) : (
                    <Clock className="h-3 w-3 text-[var(--color-text-muted)]" />
                  )}
                  <span className={cn(isAtRisk ? "text-[var(--color-danger)] font-600" : "text-[var(--color-text-secondary)]")}>
                    Oldest: {oldestDays}d {isAtRisk && "(SLA risk)"}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-lg font-700 text-[var(--color-text-primary)] leading-none tabular-nums">{pendingCount}</span>
              <span className="text-[10px] text-[var(--color-text-muted)]">pending</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
