import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/dashboard-page";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Overview of team tasks, reviews, blockers, and requests.",
};

export default function Dashboard() {
  return <DashboardPage />;
}
