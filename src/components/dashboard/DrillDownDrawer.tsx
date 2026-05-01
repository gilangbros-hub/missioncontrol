"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { StatusBadge } from "@/components/ui/status-badge";
import { PriorityBadge } from "@/components/ui/priority-badge";
import { format } from "date-fns";
import { SkeletonCard } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";

interface DrillDownDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  filterParams: any; // Simplified for this prompt
}

export function DrillDownDrawer({ open, onOpenChange, title, filterParams }: DrillDownDrawerProps) {
  const supabase = createClient();

  const { data: tasks, isLoading } = useQuery({
    queryKey: ["drilldown", filterParams],
    queryFn: async (): Promise<any[]> => {
      let query = supabase.from("tasks").select("*, assignee:users!assignee_id(full_name)");
      
      // Apply generic filters (this will be more advanced in real use)
      if (filterParams.status) query = query.in("status", Array.isArray(filterParams.status) ? filterParams.status : [filterParams.status]);
      if (filterParams.priority) query = query.in("priority", Array.isArray(filterParams.priority) ? filterParams.priority : [filterParams.priority]);
      if (filterParams.isOverdue) {
        query = query.lt("due_date", new Date().toISOString().split("T")[0]).not("status", "in", '("done","cancelled")');
      }
      if (filterParams.dueToday) {
        query = query.eq("due_date", new Date().toISOString().split("T")[0]).not("status", "in", '("done","cancelled")');
      }
      if (filterParams.assignee_id) query = query.eq("assignee_id", filterParams.assignee_id);
      
      const { data } = await query;
      return data || [];
    },
    enabled: open,
  });

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-50 animate-fade-in backdrop-blur-sm" />
        <Dialog.Content className="fixed right-0 top-0 h-full w-full max-w-xl bg-[var(--color-bg-base)] z-50 shadow-2xl flex flex-col transition-transform duration-300 translate-x-0 data-[state=closed]:translate-x-full">
          <div className="flex items-center justify-between p-4 border-b border-[var(--color-border)]">
            <Dialog.Title className="text-lg font-600 text-[var(--color-text-primary)]">
              {title}
            </Dialog.Title>
            <Dialog.Close className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-[var(--color-bg-subtle)] text-[var(--color-text-secondary)]">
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
                      <div className="flex items-center gap-1.5">
                        <PriorityBadge priority={task.priority} size="sm" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-500">Assignee:</span>
                        <span>{(task.assignee as any)?.full_name || "Unassigned"}</span>
                      </div>
                      {task.due_date && (
                        <div className="flex items-center gap-1.5">
                          <span className="font-500">Due:</span>
                          <span>{format(new Date(task.due_date), "MMM d, yyyy")}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
