"use client";

import { cn } from "@/lib/utils";
import type { TaskStatus, ReviewStatus } from "@/types/database";

// ─── Task Status Badge ─────────────────────────────────────────────────────────
const taskStatusConfig: Record<
  TaskStatus,
  { label: string; className: string }
> = {
  new: {
    label: "New",
    className:
      "bg-[var(--color-bg-muted)] text-[var(--color-text-secondary)] border-[var(--color-border)]",
  },
  in_progress: {
    label: "In Progress",
    className:
      "bg-[var(--color-info-subtle)] text-[var(--color-info)] border-[hsl(210,80%,80%)] dark:border-[hsl(210,50%,28%)]",
  },
  waiting_review: {
    label: "Waiting Review",
    className:
      "bg-[var(--color-warning-subtle)] text-[var(--color-warning)] border-[hsl(38,80%,78%)] dark:border-[hsl(38,60%,28%)]",
  },
  rework: {
    label: "Rework",
    className:
      "bg-[hsl(265,60%,94%)] text-[hsl(265,60%,40%)] border-[hsl(265,40%,78%)] dark:bg-[hsl(265,40%,16%)] dark:text-[hsl(265,60%,62%)] dark:border-[hsl(265,40%,28%)]",
  },
  done: {
    label: "Done",
    className:
      "bg-[var(--color-success-subtle)] text-[var(--color-success)] border-[hsl(142,45%,72%)] dark:border-[hsl(142,35%,28%)]",
  },
  blocked: {
    label: "Blocked",
    className:
      "bg-[var(--color-danger-subtle)] text-[var(--color-danger)] border-[hsl(0,60%,78%)] dark:border-[hsl(0,50%,28%)]",
  },
  cancelled: {
    label: "Cancelled",
    className:
      "bg-[var(--color-bg-muted)] text-[var(--color-text-muted)] border-[var(--color-border)] line-through",
  },
};

// ─── Review Status Badge ───────────────────────────────────────────────────────
const reviewStatusConfig: Record<
  ReviewStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "Pending",
    className:
      "bg-[var(--color-warning-subtle)] text-[var(--color-warning)] border-[hsl(38,80%,78%)] dark:border-[hsl(38,60%,28%)]",
  },
  approved: {
    label: "Approved",
    className:
      "bg-[var(--color-success-subtle)] text-[var(--color-success)] border-[hsl(142,45%,72%)] dark:border-[hsl(142,35%,28%)]",
  },
  rework_needed: {
    label: "Rework Needed",
    className:
      "bg-[hsl(265,60%,94%)] text-[hsl(265,60%,40%)] border-[hsl(265,40%,78%)] dark:bg-[hsl(265,40%,16%)] dark:text-[hsl(265,60%,62%)] dark:border-[hsl(265,40%,28%)]",
  },
  rejected: {
    label: "Rejected",
    className:
      "bg-[var(--color-danger-subtle)] text-[var(--color-danger)] border-[hsl(0,60%,78%)] dark:border-[hsl(0,50%,28%)]",
  },
};

interface StatusBadgeProps {
  status: TaskStatus | ReviewStatus;
  variant?: "task" | "review";
  size?: "sm" | "md";
}

export function StatusBadge({
  status,
  variant = "task",
  size = "md",
}: StatusBadgeProps) {
  const config =
    variant === "review"
      ? reviewStatusConfig[status as ReviewStatus]
      : taskStatusConfig[status as TaskStatus];

  if (!config) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-medium",
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs",
        config.className
      )}
    >
      {config.label}
    </span>
  );
}
