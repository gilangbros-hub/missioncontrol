import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "Reviews" };

export default function ReviewsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-700 text-[var(--color-text-primary)]">Reviews</h1>
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] shadow-[var(--shadow-sm)]">
        <EmptyState
          title="Review queue coming in Prompt 2"
          message="QC review flows with approve/reject/rework actions will be built here."
        />
      </div>
    </div>
  );
}
