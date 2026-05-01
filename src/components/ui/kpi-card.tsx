"use client";

import { cn } from "@/lib/utils";
import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react";

interface KPICardProps {
  title: string;
  value: React.ReactNode;
  delta?: number;
  deltaLabel?: string;
  icon: LucideIcon;
  colorVariant?: "teal" | "amber" | "red" | "blue" | "green" | "purple";
  onClick?: () => void;
  loading?: boolean;
}

const variantStyles = {
  teal: {
    icon: "bg-[hsl(177,60%,92%)] text-[hsl(177,70%,30%)] dark:bg-[hsl(177,40%,16%)] dark:text-[hsl(177,65%,52%)]",
    delta: "text-[hsl(177,70%,30%)]",
  },
  amber: {
    icon: "bg-[hsl(38,90%,93%)] text-[hsl(38,90%,38%)] dark:bg-[hsl(38,60%,16%)] dark:text-[hsl(38,85%,58%)]",
    delta: "text-[hsl(38,90%,38%)]",
  },
  red: {
    icon: "bg-[hsl(0,80%,94%)] text-[hsl(0,72%,45%)] dark:bg-[hsl(0,50%,16%)] dark:text-[hsl(0,68%,62%)]",
    delta: "text-[hsl(0,72%,45%)]",
  },
  blue: {
    icon: "bg-[hsl(210,80%,93%)] text-[hsl(210,80%,42%)] dark:bg-[hsl(210,50%,16%)] dark:text-[hsl(210,75%,62%)]",
    delta: "text-[hsl(210,80%,42%)]",
  },
  green: {
    icon: "bg-[hsl(142,50%,92%)] text-[hsl(142,60%,33%)] dark:bg-[hsl(142,35%,16%)] dark:text-[hsl(142,55%,50%)]",
    delta: "text-[hsl(142,60%,33%)]",
  },
  purple: {
    icon: "bg-[hsl(265,60%,94%)] text-[hsl(265,60%,40%)] dark:bg-[hsl(265,40%,16%)] dark:text-[hsl(265,60%,62%)]",
    delta: "text-[hsl(265,60%,40%)]",
  },
};

export function KPICard({
  title,
  value,
  delta,
  deltaLabel,
  icon: Icon,
  colorVariant = "teal",
  onClick,
  loading = false,
}: KPICardProps) {
  const styles = variantStyles[colorVariant];
  const isPositiveDelta = delta !== undefined && delta >= 0;

  if (loading) {
    return (
      <div className="rounded-xl p-4 border border-[var(--color-border)] bg-[var(--color-bg-overlay)] shadow-[var(--shadow-sm)] space-y-3">
        <div className="flex items-center justify-between">
          <div className="shimmer h-4 w-24 rounded" />
          <div className="shimmer h-9 w-9 rounded-lg" />
        </div>
        <div className="shimmer h-8 w-20 rounded" />
        <div className="shimmer h-3 w-16 rounded" />
      </div>
    );
  }

  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? (e) => e.key === "Enter" && onClick() : undefined}
      className={cn(
        "group relative rounded-xl p-4 border border-[var(--color-border)] bg-[var(--color-bg-overlay)] shadow-[var(--shadow-sm)] transition-all duration-200",
        onClick && "cursor-pointer hover:shadow-[var(--shadow-md)] hover:border-[var(--color-border-strong)] hover:-translate-y-0.5"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wide truncate">
            {title}
          </p>
          <p className="mt-1.5 text-2xl font-700 text-[var(--color-text-primary)] leading-none">
            {value}
          </p>
          {delta !== undefined && (
            <div className="mt-2 flex items-center gap-1 text-xs font-medium">
              {isPositiveDelta ? (
                <TrendingUp className="h-3.5 w-3.5 text-[hsl(142,60%,40%)]" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-[hsl(0,72%,51%)]" />
              )}
              <span
                className={cn(
                  isPositiveDelta
                    ? "text-[hsl(142,60%,40%)]"
                    : "text-[hsl(0,72%,51%)]"
                )}
              >
                {isPositiveDelta ? "+" : ""}
                {delta}%
              </span>
              {deltaLabel && (
                <span className="text-[var(--color-text-muted)]">{deltaLabel}</span>
              )}
            </div>
          )}
        </div>
        <div className={cn("p-2.5 rounded-lg flex-shrink-0", styles.icon)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
