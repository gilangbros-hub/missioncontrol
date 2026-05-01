"use client";

import { cn } from "@/lib/utils";

interface SkeletonCardProps {
  className?: string;
  lines?: number;
  style?: React.CSSProperties;
}

export function SkeletonCard({ className, lines = 3, style }: SkeletonCardProps) {
  return (
    <div
      style={style}
      className={cn(
        "rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] p-4 space-y-3",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <div className="shimmer h-9 w-9 rounded-lg flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="shimmer h-4 w-3/4 rounded" />
          <div className="shimmer h-3 w-1/2 rounded" />
        </div>
      </div>
      {Array.from({ length: lines - 1 }).map((_, i) => (
        <div
          key={i}
          className={cn("shimmer h-3 rounded", i === lines - 2 ? "w-2/3" : "w-full")}
        />
      ))}
    </div>
  );
}

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn("shimmer rounded", className)} />;
}
