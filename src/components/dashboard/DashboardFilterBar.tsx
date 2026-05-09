"use client";

import { useFilterStore } from "@/store";
import { SEED_USERS } from "@/lib/seed-data";
import { Filter, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const statuses = ["new", "in_progress", "waiting_review", "rework", "blocked"];
const priorities = ["critical", "high", "medium", "low"];
const assignees = SEED_USERS.filter(u => u.role === "be" || u.role === "lead_be");

export function DashboardFilterBar() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    taskStatus,
    taskPriority,
    taskAssignee,
    setTaskStatus,
    setTaskPriority,
    setTaskAssignee,
    resetFilters,
  } = useFilterStore();

  const activeCount = taskStatus.length + taskPriority.length + (taskAssignee ? 1 : 0);

  return (
    <div className="relative">
      <div className="flex items-center gap-2">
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
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-primary)] text-[10px] text-white font-600">
              {activeCount}
            </span>
          )}
        </button>

        {/* Active filter chips */}
        {activeCount > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            {taskStatus.map(s => (
              <span key={s} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--color-bg-muted)] text-[10px] font-500 text-[var(--color-text-secondary)] capitalize">
                {s.replace("_", " ")}
                <button onClick={() => setTaskStatus(taskStatus.filter(x => x !== s))} className="hover:text-[var(--color-text-primary)]">
                  <X className="h-2.5 w-2.5" />
                </button>
              </span>
            ))}
            {taskPriority.map(p => (
              <span key={p} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--color-bg-muted)] text-[10px] font-500 text-[var(--color-text-secondary)] capitalize">
                {p}
                <button onClick={() => setTaskPriority(taskPriority.filter(x => x !== p))} className="hover:text-[var(--color-text-primary)]">
                  <X className="h-2.5 w-2.5" />
                </button>
              </span>
            ))}
            {taskAssignee && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--color-bg-muted)] text-[10px] font-500 text-[var(--color-text-secondary)]">
                {assignees.find(a => a.id === taskAssignee)?.full_name || "User"}
                <button onClick={() => setTaskAssignee(null)} className="hover:text-[var(--color-text-primary)]">
                  <X className="h-2.5 w-2.5" />
                </button>
              </span>
            )}
            <button
              onClick={resetFilters}
              className="text-[10px] text-[var(--color-text-muted)] hover:text-[var(--color-danger)] transition-colors ml-1"
            >
              Reset all
            </button>
          </div>
        )}
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-[480px] max-w-[90vw] p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] shadow-[var(--shadow-lg)] animate-fade-in z-40">
          <div className="space-y-5">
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

            {/* Assignee Filter */}
            <div>
              <p className="text-xs font-600 text-[var(--color-text-primary)] mb-2">Assignee</p>
              <div className="flex flex-wrap gap-2">
                {assignees.map(user => {
                  const isActive = taskAssignee === user.id;
                  return (
                    <button
                      key={user.id}
                      onClick={() => setTaskAssignee(isActive ? null : user.id)}
                      className={cn(
                        "px-2.5 py-1 rounded-md text-xs font-500 border transition-colors",
                        isActive
                          ? "bg-[var(--color-primary)] text-white border-transparent"
                          : "bg-[var(--color-bg-subtle)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:bg-[var(--color-bg-muted)]"
                      )}
                    >
                      {user.full_name.split(" ")[0]}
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
