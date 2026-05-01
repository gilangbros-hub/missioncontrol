"use client";

import { cn } from "@/lib/utils";
import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "Something went wrong",
  message = "An unexpected error occurred. Please try again.",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 px-6 text-center",
        className
      )}
    >
      <div className="mb-4 p-4 rounded-2xl bg-[var(--color-danger-subtle)]">
        <AlertCircle className="h-8 w-8 text-[var(--color-danger)]" />
      </div>
      <h3 className="text-sm font-600 text-[var(--color-text-primary)]">{title}</h3>
      <p className="mt-1.5 text-xs text-[var(--color-text-muted)] max-w-xs leading-relaxed">
        {message}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-overlay)] text-xs font-500 text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)] transition-colors"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry
        </button>
      )}
    </div>
  );
}
