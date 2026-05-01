"use client";

import { cn } from "@/lib/utils";
import { LucideIcon, PackageOpen } from "lucide-react";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({
  icon: Icon = PackageOpen,
  title,
  message,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 px-6 text-center",
        className
      )}
    >
      <div className="mb-4 p-4 rounded-2xl bg-[var(--color-bg-muted)]">
        <Icon className="h-8 w-8 text-[var(--color-text-muted)]" />
      </div>
      <h3 className="text-sm font-600 text-[var(--color-text-primary)]">{title}</h3>
      {message && (
        <p className="mt-1.5 text-xs text-[var(--color-text-muted)] max-w-xs leading-relaxed">
          {message}
        </p>
      )}
      {action && (
        <button
          onClick={action.onClick}
          className="mt-4 px-4 py-2 rounded-lg bg-[var(--color-primary)] text-white text-xs font-500 hover:bg-[var(--color-primary-hover)] transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
