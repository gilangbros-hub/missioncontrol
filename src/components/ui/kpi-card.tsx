"use client";

import { cn } from "@/lib/utils";
import { LucideIcon, TrendingDown, TrendingUp, Minus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface KPICardProps {
  title: string;
  value: number;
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
  },
  amber: {
    icon: "bg-[hsl(38,90%,93%)] text-[hsl(38,90%,38%)] dark:bg-[hsl(38,60%,16%)] dark:text-[hsl(38,85%,58%)]",
  },
  red: {
    icon: "bg-[hsl(0,80%,94%)] text-[hsl(0,72%,45%)] dark:bg-[hsl(0,50%,16%)] dark:text-[hsl(0,68%,62%)]",
  },
  blue: {
    icon: "bg-[hsl(210,80%,93%)] text-[hsl(210,80%,42%)] dark:bg-[hsl(210,50%,16%)] dark:text-[hsl(210,75%,62%)]",
  },
  green: {
    icon: "bg-[hsl(142,50%,92%)] text-[hsl(142,60%,33%)] dark:bg-[hsl(142,35%,16%)] dark:text-[hsl(142,55%,50%)]",
  },
  purple: {
    icon: "bg-[hsl(265,60%,94%)] text-[hsl(265,60%,40%)] dark:bg-[hsl(265,40%,16%)] dark:text-[hsl(265,60%,62%)]",
  },
};

function useCountUp(target: number, duration = 1200) {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const start = performance.now();
    const from = 0;

    function animate(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(from + (target - from) * eased));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    }

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [target, duration]);

  return count;
}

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
  const animatedValue = useCountUp(value);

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
      aria-label={`${title}: ${value}${delta !== undefined ? `, ${delta >= 0 ? "+" : ""}${delta} ${deltaLabel || ""}` : ""}`}
      onClick={onClick}
      onKeyDown={onClick ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); } } : undefined}
      className={cn(
        "group relative rounded-xl p-4 border border-[var(--color-border)] bg-[var(--color-bg-overlay)] shadow-[var(--shadow-sm)] transition-all duration-200",
        onClick && "cursor-pointer hover:shadow-[var(--shadow-md)] hover:border-[var(--color-border-strong)] hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wide truncate">
            {title}
          </p>
          <p className="mt-1.5 text-2xl font-700 text-[var(--color-text-primary)] leading-none tabular-nums">
            {animatedValue}
          </p>
          {delta !== undefined && (
            <div className="mt-2 flex items-center gap-1 text-xs font-medium">
              {delta > 0 ? (
                <TrendingUp className="h-3.5 w-3.5 text-[hsl(0,72%,51%)]" />
              ) : delta < 0 ? (
                <TrendingDown className="h-3.5 w-3.5 text-[hsl(142,60%,40%)]" />
              ) : (
                <Minus className="h-3.5 w-3.5 text-[var(--color-text-muted)]" />
              )}
              <span
                className={cn(
                  delta > 0
                    ? "text-[hsl(0,72%,51%)]"
                    : delta < 0
                    ? "text-[hsl(142,60%,40%)]"
                    : "text-[var(--color-text-muted)]"
                )}
              >
                {delta > 0 ? "+" : ""}{delta}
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
