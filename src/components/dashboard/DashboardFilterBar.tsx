"use client";

import { useFilterStore } from "@/store";
import { Filter, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const statuses = ["new", "in_progress", "waiting_review", "rework", "blocked"];
const priorities = ["critical", "high", "medium", "low"];

export function DashboardFilterBar() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    taskStatus,
    taskPriority,
    setTaskStatus,
    setTaskPriority,
    resetFilters,
  } = useFilterStore();

  const activeCount = taskStatus.length + taskPriority.length;

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-500 transition-colors",
            isOpen || activeCount > 0
              ? "bg-[var(--color-primary-subtle)] border-[var(--color-primary)] text-[var(--color-primary)]"
              : "bg-[var(--color-bg-overlay)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)]"
          )}
        >
          <Filter className="h-3.5 w-3.5" />
          Filters
          {activeCount > 0 && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-primary)] text-[10px] text-white">
              {activeCount}
            </span>
          )}
        </button>

        {activeCount > 0 && (
          <button
            onClick={resetFilters}
            className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {isOpen && (
        <div className="mt-3 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] shadow-[var(--shadow-sm)] animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Status Filter */}
            <div>
              <p className="text-xs font-600 text-[var(--color-text-primary)] mb-2">Status</p>
              <div className="flex flex-wrap gap-2">
                {statuses.map(status => {
                  const isActive = taskStatus.includes(status);
                  return (
                    <button
                      key={status}
                      onClick={() => {
                        setTaskStatus(
                          isActive
                            ? taskStatus.filter(s => s !== status)
                            : [...taskStatus, status]
                        );
                      }}
                      className={cn(
                        "px-2.5 py-1 rounded-md text-xs font-500 border transition-colors capitalize",
                        isActive
                          ? "bg-[var(--color-primary)] text-white border-transparent"
                          : "bg-[var(--color-bg-subtle)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:bg-[var(--color-bg-muted)]"
                      )}
                    >
                      {status.replace("_", " ")}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Priority Filter */}
            <div>
              <p className="text-xs font-600 text-[var(--color-text-primary)] mb-2">Priority</p>
              <div className="flex flex-wrap gap-2">
                {priorities.map(priority => {
                  const isActive = taskPriority.includes(priority);
                  return (
                    <button
                      key={priority}
                      onClick={() => {
                        setTaskPriority(
                          isActive
                            ? taskPriority.filter(p => p !== priority)
                            : [...taskPriority, priority]
                        );
                      }}
                      className={cn(
                        "px-2.5 py-1 rounded-md text-xs font-500 border transition-colors capitalize",
                        isActive
                          ? "bg-[var(--color-primary)] text-white border-transparent"
                          : "bg-[var(--color-bg-subtle)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:bg-[var(--color-bg-muted)]"
                      )}
                    >
                      {priority}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
