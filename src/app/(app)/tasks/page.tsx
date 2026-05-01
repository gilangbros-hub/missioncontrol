import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "Tasks" };

export default function TasksPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-700 text-[var(--color-text-primary)]">Tasks</h1>
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] shadow-[var(--shadow-sm)]">
        <EmptyState
          title="Task board coming in Prompt 1"
          message="Full TanStack Table with filters, drag-and-drop kanban, and Supabase data will be wired here."
        />
      </div>
    </div>
  );
}
