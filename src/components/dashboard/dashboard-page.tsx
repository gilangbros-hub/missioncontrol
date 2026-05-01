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

export function DashboardPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header & Filters */}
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

      {/* ── Middle Row: Workload, SLA, Decisions, Reviews ────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {/* Left Column */}
        <div className="xl:col-span-1 h-[400px]">
          <TeamWorkloadWidget />
        </div>

        {/* Middle Column */}
        <div className="xl:col-span-1 flex flex-col gap-4 h-[400px]">
          <div className="flex-none">
            <SLARiskWidget />
          </div>
          <div className="flex-1 min-h-0">
            <ManagerDecisionWidget />
          </div>
        </div>

        {/* Right Column */}
        <div className="xl:col-span-1 h-[400px]">
          <ReviewQueueWidget />
        </div>
      </div>

      {/* ── Bottom Row: Personal, Heatmap, Week at Risk ──────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-1 h-[320px]">
          <PersonalFocusWidget />
        </div>
        
        <div className="xl:col-span-1 h-[320px]">
          <WorkloadHeatmap />
        </div>
        
        <div className="xl:col-span-1 h-[320px]">
          <WeekAtRiskWidget />
        </div>
      </div>
    </div>
  );
}
