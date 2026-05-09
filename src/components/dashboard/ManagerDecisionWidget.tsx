"use client";

import { useManagerDecisions } from "@/hooks/dashboard/useManagerDecisions";
import { SectionHeader } from "@/components/ui/section-header";
import { SkeletonCard } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/error-state";
import { EmptyState } from "@/components/ui/empty-state";
import { Shield, GitPullRequest, Inbox, ArrowRight } from "lucide-react";

export function ManagerDecisionWidget() {
  const { data, isLoading, isError, refetch } = useManagerDecisions();

  if (isLoading) return <SkeletonCard lines={6} className="h-full animate-fade-in" style={{ animationDelay: "400ms" }} />;
  if (isError) return <ErrorState onRetry={() => refetch()} title="Failed to load action items" />;

  const hasItems = data && (data.blockedTasks.length > 0 || data.reworkReviews.length > 0 || data.clarificationRequests.length > 0);

  if (!hasItems) return <EmptyState icon={Shield} title="All clear" message="No manager decisions required right now." className="h-full" />;

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] p-4 shadow-[var(--shadow-sm)] flex flex-col h-full">
      <SectionHeader title="Requires Manager Decision" subtitle="Items needing your direct unblocking" />

      <div className="mt-4 flex-1 space-y-4 overflow-y-auto">
        {data.blockedTasks.length > 0 && (
          <div>
            <h4 className="text-[10px] font-700 uppercase tracking-wider text-[var(--color-danger)] mb-2 flex items-center gap-1.5">
              <Shield className="h-3 w-3" /> Blocked Tasks
            </h4>
            <div className="space-y-2">
              {data.blockedTasks.map(task => (
                <div key={task.id} className="text-xs flex items-start gap-2 p-2 rounded hover:bg-[var(--color-bg-subtle)] cursor-pointer transition-colors">
                  <ArrowRight className="h-3 w-3 mt-0.5 flex-shrink-0 text-[var(--color-text-muted)]" />
                  <span className="text-[var(--color-text-primary)] font-500 line-clamp-2">{task.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.reworkReviews.length > 0 && (
          <div>
            <h4 className="text-[10px] font-700 uppercase tracking-wider text-[hsl(265,60%,52%)] mb-2 flex items-center gap-1.5">
              <GitPullRequest className="h-3 w-3" /> Rework Needed
            </h4>
            <div className="space-y-2">
              {data.reworkReviews.map(review => (
                <div key={review.id} className="text-xs flex items-start gap-2 p-2 rounded hover:bg-[var(--color-bg-subtle)] cursor-pointer transition-colors">
                  <ArrowRight className="h-3 w-3 mt-0.5 flex-shrink-0 text-[var(--color-text-muted)]" />
                  <span className="text-[var(--color-text-primary)] font-500 line-clamp-2">{review.taskTitle}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.clarificationRequests.length > 0 && (
          <div>
            <h4 className="text-[10px] font-700 uppercase tracking-wider text-[var(--color-warning)] mb-2 flex items-center gap-1.5">
              <Inbox className="h-3 w-3" /> Clarification Requests
            </h4>
            <div className="space-y-2">
              {data.clarificationRequests.map(req => (
                <div key={req.id} className="text-xs flex items-start gap-2 p-2 rounded hover:bg-[var(--color-bg-subtle)] cursor-pointer transition-colors">
                  <ArrowRight className="h-3 w-3 mt-0.5 flex-shrink-0 text-[var(--color-text-muted)]" />
                  <span className="text-[var(--color-text-primary)] font-500 line-clamp-2">{req.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
