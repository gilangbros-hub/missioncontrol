"use client";

import { format } from "date-fns";
import { KPIRow } from "./KPIRow";
import { DashboardFilterBar } from "./DashboardFilterBar";
import { TeamWorkloadWidget } from "./TeamWorkloadWidget";
import { ReviewQueueWidget } from "./ReviewQueueWidget";
import { SLARiskWidget } from "./SLARiskWidget";
import { ManagerDecisionWidget } from "./ManagerDecisionWidget";
import { PersonalFocusWidget } from "./PersonalFocusWidget";
import { WeekAtRiskWidget } from "./WeekAtRiskWidget";
import { WorkloadHeatmap } from "./WorkloadHeatmap";
import { TaskVolumeChart } from "./task-volume-chart";
import { SectionHeader } from "@/components/ui/section-header";

export function DashboardPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--color-border)] pb-4">
        <div>
          <h1 className="text-xl font-700 text-[var(--color-text-primary)]">Executive Dashboard</h1>
          <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
            {format(new Date(), "EEEE, d MMMM yyyy")} · IT Business Enablement
          </p>
        </div>
        <DashboardFilterBar />
      </div>

      {/* ── Top Row: KPI Cards ───────────────────────────────────── */}
      <KPIRow />

      {/* ── Middle Row: Workload, SLA + Decisions, Reviews ────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {/* Left Column — Team Workload */}
        <div className="xl:col-span-1 min-h-[380px]">
          <TeamWorkloadWidget />
        </div>

        {/* Middle Column — SLA Risk + Manager Decisions stacked */}
        <div className="xl:col-span-1 flex flex-col gap-4">
          <SLARiskWidget />
          <div className="flex-1 min-h-[200px]">
            <ManagerDecisionWidget />
          </div>
        </div>

        {/* Right Column — Review Queue */}
        <div className="xl:col-span-1 min-h-[380px]">
          <ReviewQueueWidget />
        </div>
      </div>

      {/* ── Bottom Row: Personal Focus, Heatmap, Week at Risk ────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-1 min-h-[300px]">
          <PersonalFocusWidget />
        </div>

        <div className="xl:col-span-1 min-h-[300px]">
          <WorkloadHeatmap />
        </div>

        <div className="xl:col-span-1 min-h-[300px]">
          <WeekAtRiskWidget />
        </div>
      </div>

      {/* ── Task Volume Chart ────────────────────────────────────── */}
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] p-4 shadow-[var(--shadow-sm)]">
        <SectionHeader title="Task Volume (Weekly)" subtitle="Completed, in-progress, and blocked tasks over time" />
        <div className="mt-4">
          <TaskVolumeChart />
        </div>
      </div>
    </div>
  );
}
