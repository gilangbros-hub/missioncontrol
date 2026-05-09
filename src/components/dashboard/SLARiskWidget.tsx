"use client";

import { useSLARisk } from "@/hooks/dashboard/useSLARisk";
import { SectionHeader } from "@/components/ui/section-header";
import { SkeletonCard } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/error-state";
import { useState } from "react";
import { DrillDownDrawer } from "./DrillDownDrawer";
import { cn } from "@/lib/utils";

export function SLARiskWidget() {
  const { data: buckets, isLoading, isError, refetch } = useSLARisk();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerConfig, setDrawerConfig] = useState({ title: "", filterParams: {} as Record<string, unknown> });

  if (isLoading) return <SkeletonCard lines={2} className="animate-fade-in" style={{ animationDelay: "300ms" }} />;
  if (isError) return <ErrorState onRetry={() => refetch()} title="Failed to load SLA risk" />;

  const items = [
    { label: "< 1 day", count: buckets?.under1 || 0, color: "bg-[var(--color-success)]", text: "text-[var(--color-success)]" },
    { label: "1–3 days", count: buckets?.days1to3 || 0, color: "bg-[var(--color-info)]", text: "text-[var(--color-info)]" },
    { label: "3–7 days", count: buckets?.days3to7 || 0, color: "bg-[var(--color-warning)]", text: "text-[var(--color-warning)]" },
    { label: "> 7 days", count: buckets?.over7 || 0, color: "bg-[var(--color-danger)]", text: "text-[var(--color-danger)]" },
  ];

  const total = items.reduce((acc, curr) => acc + curr.count, 0) || 1;

  const openDrawer = (label: string) => {
    setDrawerConfig({ title: `Tasks Age: ${label}`, filterParams: { status: ["new", "in_progress", "waiting_review", "rework", "blocked"] } });
    setDrawerOpen(true);
  };

  return (
    <>
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] p-4 shadow-[var(--shadow-sm)]">
        <SectionHeader title="SLA Risk (Open Tasks Aging)" />

        {/* Progress bar */}
        <div className="mt-5 flex gap-0.5 h-3 rounded-full overflow-hidden bg-[var(--color-bg-subtle)]">
          {items.map((item, i) => (
            item.count > 0 && (
              <div
                key={i}
                style={{ width: `${(item.count / total) * 100}%` }}
                className={cn("transition-all duration-500", item.color)}
                title={`${item.label}: ${item.count}`}
              />
            )
          ))}
        </div>

        {/* Bucket buttons */}
        <div className="mt-4 grid grid-cols-4 gap-2 text-center">
          {items.map((item, i) => (
            <button
              key={i}
              onClick={() => openDrawer(item.label)}
              aria-label={`${item.count} tasks aged ${item.label}`}
              className="flex flex-col items-center p-1.5 rounded-lg hover:bg-[var(--color-bg-subtle)] transition-colors"
            >
              <span className={cn("text-lg font-700 tabular-nums", item.text)}>{item.count}</span>
              <span className="text-[10px] font-500 text-[var(--color-text-secondary)] whitespace-nowrap">{item.label}</span>
            </button>
          ))}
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
