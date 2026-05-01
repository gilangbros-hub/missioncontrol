import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "Intake" };

export default function IntakePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-700 text-[var(--color-text-primary)]">Intake</h1>
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] shadow-[var(--shadow-sm)]">
        <EmptyState
          title="Request intake coming in Prompt 3"
          message="Intake form with impact/urgency scoring and convert-to-task flow will be built here."
        />
      </div>
    </div>
  );
}
