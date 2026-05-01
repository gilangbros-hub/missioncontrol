import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "My Work" };

export default function MyWorkPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-700 text-[var(--color-text-primary)]">My Work</h1>
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] shadow-[var(--shadow-sm)]">
        <EmptyState
          title="Personal workspace coming in Prompt 5"
          message="Manager personal tasks, 1-on-1 notes, and decisions board will be built here."
        />
      </div>
    </div>
  );
}
