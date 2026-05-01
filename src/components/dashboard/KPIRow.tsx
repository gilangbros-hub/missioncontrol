"use client";

import { useState } from "react";
import { KPICard } from "@/components/ui/kpi-card";
import { useKPIStats } from "@/hooks/dashboard/useKPIStats";
import { DrillDownDrawer } from "./DrillDownDrawer";
import {
  CheckSquare, AlertTriangle, GitPullRequest, 
  Shield, CalendarClock, User
} from "lucide-react";
import { SkeletonCard } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/error-state";

export function KPIRow() {
  const { data: stats, isLoading, isError, refetch } = useKPIStats();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerConfig, setDrawerConfig] = useState({ title: "", filterParams: {} });

  const openDrawer = (title: string, filterParams: any) => {
    setDrawerConfig({ title, filterParams });
    setDrawerOpen(true);
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} lines={2} className="animate-fade-in" style={{ animationDelay: `${i * 100}ms` }} />
        ))}
      </div>
    );
  }

  if (isError) {
    return <ErrorState onRetry={() => refetch()} title="Failed to load KPIs" message="Could not aggregate dashboard data." />;
  }

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        <div style={{ "--target": stats?.openTasks || 0 } as any} className="contents">
          <KPICard
            title="Open Tasks"
            value={<span className="animate-counter text-3xl tabular-nums" />}
            delta={3} deltaLabel="this week"
            icon={CheckSquare}
            colorVariant="teal"
            onClick={() => openDrawer("Open Tasks", { status: ["new", "in_progress", "waiting_review", "rework", "blocked"] })}
          />
        </div>
        
        <div style={{ "--target": stats?.overdue || 0 } as any} className="contents">
          <KPICard
            title="Overdue"
            value={<span className="animate-counter text-3xl tabular-nums" />}
            delta={1} deltaLabel="since yesterday"
            icon={AlertTriangle}
            colorVariant="red"
            onClick={() => openDrawer("Overdue Tasks", { isOverdue: true })}
          />
        </div>

        <div style={{ "--target": stats?.pendingReview || 0 } as any} className="contents">
          <KPICard
            title="Pending Review"
            value={<span className="animate-counter text-3xl tabular-nums" />}
            icon={GitPullRequest}
            colorVariant="amber"
            onClick={() => openDrawer("Pending Reviews", { status: "waiting_review" })} // We can filter tasks by waiting_review
          />
        </div>

        <div style={{ "--target": stats?.blocked || 0 } as any} className="contents">
          <KPICard
            title="Blocked"
            value={<span className="animate-counter text-3xl tabular-nums" />}
            icon={Shield}
            colorVariant="red"
            onClick={() => openDrawer("Blocked Tasks", { status: "blocked" })}
          />
        </div>

        <div style={{ "--target": stats?.dueToday || 0 } as any} className="contents">
          <KPICard
            title="Due Today"
            value={<span className="animate-counter text-3xl tabular-nums" />}
            icon={CalendarClock}
            colorVariant="blue"
            onClick={() => openDrawer("Tasks Due Today", { dueToday: true })}
          />
        </div>

        <div style={{ "--target": stats?.myTasksToday || 0 } as any} className="contents">
          <KPICard
            title="My Tasks Today"
            value={<span className="animate-counter text-3xl tabular-nums" />}
            icon={User}
            colorVariant="teal"
            onClick={() => openDrawer("My Tasks Today", { dueToday: true })} // Ideally filter by assignee and is_personal
          />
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
