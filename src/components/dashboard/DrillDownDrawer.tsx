"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { SEED_TASKS, SEED_USERS } from "@/lib/seed-data";
import { StatusBadge } from "@/components/ui/status-badge";
import { PriorityBadge } from "@/components/ui/priority-badge";
import { format } from "date-fns";
import { SkeletonCard } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";

interface DrillDownDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  filterParams: Record<string, unknown>;
}

export function DrillDownDrawer({ open, onOpenChange, title, filterParams }: DrillDownDrawerProps) {
  const { data: tasks, isLoading } = useQuery({
    queryKey: ["drilldown", filterParams],
    queryFn: async () => {
      const today = new Date().toISOString().split("T")[0];
      let filtered = [...SEED_TASKS];

      if (filterParams.status) {
        const statuses = Array.isArray(filterParams.status) ? filterParams.status : [filterParams.status];
        filtered = filtered.filter(t => statuses.includes(t.status));
      }
      if (filterParams.priority) {
        const priorities = Array.isArray(filterParams.priority) ? filterParams.priority : [filterParams.priority];
        filtered = filtered.filter(t => priorities.includes(t.priority));
      }
      if (filterParams.isOverdue) {
        filtered = filtered.filter(t => t.due_date && t.due_date < today && !["done", "cancelled"].includes(t.status));
      }
      if (filterParams.dueToday) {
        filtered = filtered.filter(t => t.due_date === today && !["done", "cancelled"].includes(t.status));
      }
      if (filterParams.assignee_id) {
        filtered = filtered.filter(t => t.assignee_id === filterParams.assignee_id);
      }
      if (filterParams.isPersonal) {
        filtered = filtered.filter(t => t.is_personal);
      }

      return filtered.map(t => ({
        ...t,
        assigneeName: SEED_USERS.find(u => u.id === t.assignee_id)?.full_name || "Unassigned",
      }));
    },
    enabled: open,
  });

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-50 animate-fade-in backdrop-blur-sm" />
        <Dialog.Content className="fixed right-0 top-0 h-full w-full max-w-xl bg-[var(--color-bg-base)] z-50 shadow-2xl flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-[var(--color-border)]">
            <Dialog.Title className="text-lg font-600 text-[var(--color-text-primary)]">
              {title}
            </Dialog.Title>
            <Dialog.Close className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-[var(--color-bg-subtle)] text-[var(--color-text-secondary)] transition-colors">
              <X className="h-5 w-5" />
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto p-4 bg-[var(--color-bg-subtle)]">
            {isLoading ? (
              <div className="space-y-3">
                <SkeletonCard lines={2} />
                <SkeletonCard lines={2} />
                <SkeletonCard lines={2} />
              </div>
            ) : tasks?.length === 0 ? (
              <EmptyState title="No items found" message="There are no tasks matching this filter." />
            ) : (
              <div className="space-y-3">
                {tasks?.map(task => (
                  <div key={task.id} className="bg-[var(--color-bg-overlay)] p-4 rounded-xl border border-[var(--color-border)] shadow-[var(--shadow-sm)] hover:border-[var(--color-primary)] transition-colors">
                    <div className="flex justify-between items-start gap-3">
                      <h4 className="text-sm font-600 text-[var(--color-text-primary)]">{task.title}</h4>
                      <StatusBadge status={task.status} size="sm" />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-[var(--color-text-muted)]">
                      <PriorityBadge priority={task.priority} size="sm" />
                      <div className="flex items-center gap-1.5">
                        <span className="font-500">Assignee:</span>
                        <span>{task.assigneeName}</span>
                      </div>
                      {task.due_date && (
                        <div className="flex items-center gap-1.5">
                          <span className="font-500">Due:</span>
                          <span className="tabular-nums">{format(new Date(task.due_date), "MMM d, yyyy")}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer with count */}
          {tasks && tasks.length > 0 && (
            <div className="p-3 border-t border-[var(--color-border)] text-xs text-[var(--color-text-muted)] text-center">
              {tasks.length} task{tasks.length !== 1 ? "s" : ""} found
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
