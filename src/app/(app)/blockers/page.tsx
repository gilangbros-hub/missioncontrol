import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "Blockers" };

export default function BlockersPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-700 text-[var(--color-text-primary)]">Blockers</h1>
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] shadow-[var(--shadow-sm)]">
        <EmptyState
          title="Blocker management coming in Prompt 4"
          message="Escalation tracker with follow-up dates and owner assignment will be built here."
        />
      </div>
    </div>
  );
}
