"use client";

import { cn } from "@/lib/utils";
import { AlertTriangle, ArrowDown, ArrowUp, Minus } from "lucide-react";
import type { TaskPriority } from "@/types/database";

const priorityConfig: Record<
  TaskPriority,
  { label: string; className: string; icon: React.ReactNode }
> = {
  critical: {
    label: "Critical",
    className:
      "bg-[var(--color-danger-subtle)] text-[var(--color-danger)] border-[hsl(0,60%,78%)] dark:border-[hsl(0,50%,28%)]",
    icon: <AlertTriangle className="h-3 w-3" />,
  },
  high: {
    label: "High",
    className:
      "bg-[var(--color-warning-subtle)] text-[var(--color-warning)] border-[hsl(38,80%,78%)] dark:border-[hsl(38,60%,28%)]",
    icon: <ArrowUp className="h-3 w-3" />,
  },
  medium: {
    label: "Medium",
    className:
      "bg-[var(--color-info-subtle)] text-[var(--color-info)] border-[hsl(210,80%,80%)] dark:border-[hsl(210,50%,28%)]",
    icon: <Minus className="h-3 w-3" />,
  },
  low: {
    label: "Low",
    className:
      "bg-[var(--color-bg-muted)] text-[var(--color-text-secondary)] border-[var(--color-border)]",
    icon: <ArrowDown className="h-3 w-3" />,
  },
};

interface PriorityBadgeProps {
  priority: TaskPriority;
  showIcon?: boolean;
  size?: "sm" | "md";
}

export function PriorityBadge({
  priority,
  showIcon = true,
  size = "md",
}: PriorityBadgeProps) {
  const config = priorityConfig[priority];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border font-medium",
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs",
        config.className
      )}
    >
      {showIcon && config.icon}
      {config.label}
    </span>
  );
}
