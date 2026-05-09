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
  const [drawerConfig, setDrawerConfig] = useState({ title: "", filterParams: {} as Record<string, unknown> });

  const openDrawer = (title: string, filterParams: Record<string, unknown>) => {
    setDrawerConfig({ title, filterParams });
    setDrawerOpen(true);
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} lines={2} className="animate-fade-in" style={{ animationDelay: `${i * 100}ms` }} />
        ))}
      </div>
    );
  }

  if (isError) {
    return <ErrorState onRetry={() => refetch()} title="Failed to load KPIs" message="Could not aggregate dashboard data." />;
  }

  const kpis = [
    {
      title: "Open Tasks",
      value: stats?.openTasks ?? 0,
      delta: stats?.openTasksDelta,
      deltaLabel: "vs last week",
      icon: CheckSquare,
      colorVariant: "teal" as const,
      filterParams: { status: ["new", "in_progress", "waiting_review", "rework", "blocked"] },
    },
    {
      title: "Overdue",
      value: stats?.overdue ?? 0,
      delta: stats?.overdueDelta,
      deltaLabel: "since yesterday",
      icon: AlertTriangle,
      colorVariant: "red" as const,
      filterParams: { isOverdue: true },
    },
    {
      title: "Pending Review",
      value: stats?.pendingReview ?? 0,
      delta: stats?.pendingReviewDelta,
      deltaLabel: "vs last week",
      icon: GitPullRequest,
      colorVariant: "amber" as const,
      filterParams: { status: ["waiting_review"] },
    },
    {
      title: "Blocked",
      value: stats?.blocked ?? 0,
      delta: stats?.blockedDelta,
      deltaLabel: "vs last week",
      icon: Shield,
      colorVariant: "red" as const,
      filterParams: { status: ["blocked"] },
    },
    {
      title: "Due Today",
      value: stats?.dueToday ?? 0,
      delta: stats?.dueTodayDelta,
      deltaLabel: "vs yesterday",
      icon: CalendarClock,
      colorVariant: "blue" as const,
      filterParams: { dueToday: true },
    },
    {
      title: "My Tasks Today",
      value: stats?.myTasksToday ?? 0,
      delta: stats?.myTasksTodayDelta,
      deltaLabel: "vs yesterday",
      icon: User,
      colorVariant: "teal" as const,
      filterParams: { dueToday: true, isPersonal: true },
    },
  ];

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {kpis.map((kpi) => (
          <KPICard
            key={kpi.title}
            title={kpi.title}
            value={kpi.value}
            delta={kpi.delta}
            deltaLabel={kpi.deltaLabel}
            icon={kpi.icon}
            colorVariant={kpi.colorVariant}
            onClick={() => openDrawer(kpi.title, kpi.filterParams)}
          />
        ))}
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
