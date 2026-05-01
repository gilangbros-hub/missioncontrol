// Realistic demo seed data — used in dashboard and throughout the app (no DB needed for Prompt 0 shell)
import type { User, Task, Review, Blocker, Request, SLAPolicy } from "@/types/database";

export const SEED_USERS: User[] = [
  {
    id: "u-lead-01",
    email: "arya.wibowo@company.id",
    full_name: "Arya Wibowo",
    avatar_url: null,
    role: "lead_be",
    team: "IT Business Enablement",
    is_active: true,
    created_at: "2024-01-10T08:00:00Z",
    updated_at: "2024-01-10T08:00:00Z",
  },
  {
    id: "u-be-01",
    email: "dinda.pratiwi@company.id",
    full_name: "Dinda Pratiwi",
    avatar_url: null,
    role: "be",
    team: "IT Business Enablement",
    is_active: true,
    created_at: "2024-01-12T08:00:00Z",
    updated_at: "2024-01-12T08:00:00Z",
  },
  {
    id: "u-be-02",
    email: "rizky.nugroho@company.id",
    full_name: "Rizky Nugroho",
    avatar_url: null,
    role: "be",
    team: "IT Business Enablement",
    is_active: true,
    created_at: "2024-01-12T08:00:00Z",
    updated_at: "2024-01-12T08:00:00Z",
  },
  {
    id: "u-be-03",
    email: "siti.rahayu@company.id",
    full_name: "Siti Rahayu",
    avatar_url: null,
    role: "be",
    team: "IT Business Enablement",
    is_active: true,
    created_at: "2024-01-15T08:00:00Z",
    updated_at: "2024-01-15T08:00:00Z",
  },
  {
    id: "u-be-04",
    email: "budi.santoso@company.id",
    full_name: "Budi Santoso",
    avatar_url: null,
    role: "be",
    team: "IT Business Enablement",
    is_active: true,
    created_at: "2024-01-15T08:00:00Z",
    updated_at: "2024-01-15T08:00:00Z",
  },
  {
    id: "u-qc-01",
    email: "lina.handayani@company.id",
    full_name: "Lina Handayani",
    avatar_url: null,
    role: "qc",
    team: "IT Quality Control",
    is_active: true,
    created_at: "2024-01-10T08:00:00Z",
    updated_at: "2024-01-10T08:00:00Z",
  },
  {
    id: "u-qc-02",
    email: "tomas.kurniawan@company.id",
    full_name: "Tomas Kurniawan",
    avatar_url: null,
    role: "qc",
    team: "IT Quality Control",
    is_active: true,
    created_at: "2024-01-10T08:00:00Z",
    updated_at: "2024-01-10T08:00:00Z",
  },
];

export const SEED_TASKS: Task[] = [
  { id: "t-01", title: "CRM System Integration with ERP", description: "Connect Salesforce to SAP ERP via middleware API layer.", status: "in_progress", priority: "critical", assignee_id: "u-be-01", created_by: "u-lead-01", reviewer_id: "u-qc-01", due_date: "2025-05-10", completed_at: null, tags: ["integration", "crm", "erp"], is_personal: false, parent_task_id: null, request_id: "req-01", estimated_hours: 40, actual_hours: 22, created_at: "2025-04-15T08:00:00Z", updated_at: "2025-04-28T14:00:00Z" },
  { id: "t-02", title: "Security Audit Preparation", description: "Gather evidence and documentation for ISO 27001 audit.", status: "waiting_review", priority: "high", assignee_id: "u-be-02", created_by: "u-lead-01", reviewer_id: "u-qc-01", due_date: "2025-05-05", completed_at: null, tags: ["security", "audit", "compliance"], is_personal: false, parent_task_id: null, request_id: null, estimated_hours: 24, actual_hours: 24, created_at: "2025-04-10T08:00:00Z", updated_at: "2025-04-29T09:00:00Z" },
  { id: "t-03", title: "Employee Self-Service Portal Enhancement", description: "Add bulk leave request feature and mobile-responsive UI updates.", status: "in_progress", priority: "medium", assignee_id: "u-be-03", created_by: "u-lead-01", reviewer_id: "u-qc-02", due_date: "2025-05-20", completed_at: null, tags: ["portal", "ux", "hr"], is_personal: false, parent_task_id: null, request_id: "req-02", estimated_hours: 32, actual_hours: 10, created_at: "2025-04-20T08:00:00Z", updated_at: "2025-04-27T11:00:00Z" },
  { id: "t-04", title: "Network Infrastructure Upgrade — Phase 1", description: "Replace core switches in building A and B with new hardware.", status: "blocked", priority: "critical", assignee_id: "u-be-04", created_by: "u-lead-01", reviewer_id: null, due_date: "2025-05-08", completed_at: null, tags: ["network", "infrastructure"], is_personal: false, parent_task_id: null, request_id: null, estimated_hours: 48, actual_hours: 8, created_at: "2025-04-05T08:00:00Z", updated_at: "2025-04-25T16:00:00Z" },
  { id: "t-05", title: "BI Dashboard for Finance KPIs", description: "Build Power BI dashboard pulling from data warehouse.", status: "done", priority: "high", assignee_id: "u-be-01", created_by: "u-lead-01", reviewer_id: "u-qc-02", due_date: "2025-04-25", completed_at: "2025-04-24T15:00:00Z", tags: ["bi", "finance", "reporting"], is_personal: false, parent_task_id: null, request_id: "req-03", estimated_hours: 20, actual_hours: 18, created_at: "2025-04-01T08:00:00Z", updated_at: "2025-04-24T15:00:00Z" },
  { id: "t-06", title: "API Gateway Rate Limiting Configuration", description: "Set throttle policies and alert thresholds on Kong gateway.", status: "new", priority: "medium", assignee_id: "u-be-02", created_by: "u-lead-01", reviewer_id: null, due_date: "2025-05-25", completed_at: null, tags: ["api", "gateway", "devops"], is_personal: false, parent_task_id: null, request_id: null, estimated_hours: 12, actual_hours: null, created_at: "2025-04-28T08:00:00Z", updated_at: "2025-04-28T08:00:00Z" },
  { id: "t-07", title: "Vendor Contract Review — Microsoft EA Renewal", description: "Review and negotiate enterprise agreement terms before June renewal.", status: "in_progress", priority: "high", assignee_id: "u-lead-01", created_by: "u-lead-01", reviewer_id: null, due_date: "2025-05-15", completed_at: null, tags: ["vendor", "contract", "licensing"], is_personal: true, parent_task_id: null, request_id: null, estimated_hours: 16, actual_hours: 4, created_at: "2025-04-22T08:00:00Z", updated_at: "2025-04-29T10:00:00Z" },
  { id: "t-08", title: "Data Migration — Legacy Payroll to Cloud", description: "Extract, transform, and load 5 years of payroll data to new system.", status: "rework", priority: "critical", assignee_id: "u-be-03", created_by: "u-lead-01", reviewer_id: "u-qc-01", due_date: "2025-05-12", completed_at: null, tags: ["migration", "payroll", "data"], is_personal: false, parent_task_id: null, request_id: null, estimated_hours: 60, actual_hours: 38, created_at: "2025-04-01T08:00:00Z", updated_at: "2025-04-29T08:00:00Z" },
  { id: "t-09", title: "Service Desk SLA Dashboard", description: "Real-time dashboard displaying SLA compliance per category.", status: "done", priority: "medium", assignee_id: "u-be-04", created_by: "u-lead-01", reviewer_id: "u-qc-02", due_date: "2025-04-20", completed_at: "2025-04-19T16:00:00Z", tags: ["sla", "dashboard", "servicedesk"], is_personal: false, parent_task_id: null, request_id: null, estimated_hours: 16, actual_hours: 14, created_at: "2025-04-03T08:00:00Z", updated_at: "2025-04-19T16:00:00Z" },
  { id: "t-10", title: "Cloud Cost Optimization Review", description: "Analyze AWS billing and right-size compute/storage resources.", status: "new", priority: "low", assignee_id: "u-be-01", created_by: "u-lead-01", reviewer_id: null, due_date: "2025-06-01", completed_at: null, tags: ["cloud", "cost", "aws"], is_personal: false, parent_task_id: null, request_id: null, estimated_hours: 8, actual_hours: null, created_at: "2025-04-29T08:00:00Z", updated_at: "2025-04-29T08:00:00Z" },
];

export const SEED_REVIEWS: Review[] = [
  { id: "r-01", task_id: "t-02", reviewer_id: "u-qc-01", status: "pending", decision_note: null, severity: null, rework_due_date: null, reviewed_at: null, created_at: "2025-04-29T09:00:00Z", updated_at: "2025-04-29T09:00:00Z" },
  { id: "r-02", task_id: "t-05", reviewer_id: "u-qc-02", status: "approved", decision_note: "All acceptance criteria met. Dashboard is production-ready.", severity: null, rework_due_date: null, reviewed_at: "2025-04-24T16:00:00Z", created_at: "2025-04-24T15:30:00Z", updated_at: "2025-04-24T16:00:00Z" },
  { id: "r-03", task_id: "t-08", reviewer_id: "u-qc-01", status: "rework_needed", decision_note: "3 records have duplicate primary keys in the staging table. Fix before resubmit.", severity: "major", rework_due_date: "2025-05-03", reviewed_at: "2025-04-28T11:00:00Z", created_at: "2025-04-27T09:00:00Z", updated_at: "2025-04-28T11:00:00Z" },
  { id: "r-04", task_id: "t-09", reviewer_id: "u-qc-02", status: "approved", decision_note: "SLA thresholds correctly configured and tested.", severity: null, rework_due_date: null, reviewed_at: "2025-04-19T17:00:00Z", created_at: "2025-04-19T16:30:00Z", updated_at: "2025-04-19T17:00:00Z" },
  { id: "r-05", task_id: "t-01", reviewer_id: "u-qc-01", status: "pending", decision_note: null, severity: null, rework_due_date: null, reviewed_at: null, created_at: "2025-04-30T08:00:00Z", updated_at: "2025-04-30T08:00:00Z" },
];

export const SEED_BLOCKERS: Blocker[] = [
  { id: "b-01", task_id: "t-04", title: "Hardware delivery delayed by vendor", description: "Cisco switch shipment stuck at customs — no ETA given.", type: "vendor", escalation_level: "vendor", owner_id: "u-be-04", status: "open", severity: "critical", next_action: "Escalate to procurement manager", follow_up_date: "2025-05-03", created_at: "2025-04-25T08:00:00Z", updated_at: "2025-04-25T08:00:00Z" },
  { id: "b-02", task_id: "t-01", title: "Missing API credentials from ERP team", description: "SAP team hasn't provided sandbox credentials to test integration.", type: "dependency", escalation_level: "cross_team", owner_id: "u-be-01", status: "in_progress", severity: "high", next_action: "Follow up in tomorrow's sync", follow_up_date: "2025-05-02", created_at: "2025-04-22T10:00:00Z", updated_at: "2025-04-28T14:00:00Z" },
  { id: "b-03", task_id: "t-08", title: "Data governance approval pending", description: "DPO sign-off required before migrating PII data to cloud environment.", type: "approval_pending", escalation_level: "dept_head", owner_id: "u-be-03", status: "open", severity: "high", next_action: "Schedule meeting with DPO", follow_up_date: "2025-05-04", created_at: "2025-04-26T09:00:00Z", updated_at: "2025-04-26T09:00:00Z" },
  { id: "b-04", task_id: "t-03", title: "Unclear requirement from HR on approval chain", description: "HR cannot agree on whether direct manager or HR BP approves bulk leaves.", type: "unclear_requirement", escalation_level: "team", owner_id: "u-be-03", status: "in_progress", severity: "medium", next_action: "Get written decision from HR BP by EOW", follow_up_date: "2025-05-02", created_at: "2025-04-24T11:00:00Z", updated_at: "2025-04-27T11:00:00Z" },
  { id: "b-05", task_id: "t-06", title: "Kong gateway staging environment down", description: "CI/CD pipeline cannot deploy to staging — environment has been down 2 days.", type: "environment", escalation_level: "team", owner_id: "u-be-02", status: "open", severity: "medium", next_action: "DevOps team to investigate Kubernetes pod crash", follow_up_date: "2025-05-02", created_at: "2025-04-29T08:00:00Z", updated_at: "2025-04-29T08:00:00Z" },
];

export const SEED_REQUESTS: Request[] = [
  { id: "req-01", title: "CRM Integration with ERP for Sales Team", description: "Sales team needs real-time inventory data visible in Salesforce.", requester_name: "Andi Gunawan", business_unit: "Sales", category: "Integration", priority_score: 90, status: "converted", desired_deadline: "2025-05-15", impact: "high", urgency: "high", intake_source: "meeting", manager_notes: "Approved Q2. Assigned to Dinda.", converted_task_id: "t-01", first_response_at: "2025-04-15T10:00:00Z", created_at: "2025-04-14T09:00:00Z", updated_at: "2025-04-15T10:00:00Z" },
  { id: "req-02", title: "ESS Portal — Bulk Leave Feature", description: "HR needs bulk leave approval for seasonal workforce.", requester_name: "Maya Putri", business_unit: "HR", category: "Portal Enhancement", priority_score: 70, status: "converted", desired_deadline: "2025-05-30", impact: "medium", urgency: "medium", intake_source: "email", manager_notes: "Assigned to Siti.", converted_task_id: "t-03", first_response_at: "2025-04-20T11:00:00Z", created_at: "2025-04-19T14:00:00Z", updated_at: "2025-04-20T11:00:00Z" },
  { id: "req-03", title: "Finance KPI Dashboard", description: "CFO wants weekly automated KPI reports from data warehouse.", requester_name: "Robert Halim", business_unit: "Finance", category: "Reporting", priority_score: 85, status: "converted", desired_deadline: "2025-04-30", impact: "high", urgency: "critical", intake_source: "meeting", manager_notes: "High visibility — CFO requested directly.", converted_task_id: "t-05", first_response_at: "2025-04-01T09:00:00Z", created_at: "2025-04-01T08:00:00Z", updated_at: "2025-04-01T09:00:00Z" },
  { id: "req-04", title: "Mobile App for Field Technicians", description: "Field team needs offline-capable mobile app for work order management.", requester_name: "Hendro Wicaksono", business_unit: "Operations", category: "New Application", priority_score: 60, status: "clarification_needed", desired_deadline: "2025-07-01", impact: "high", urgency: "medium", intake_source: "chat", manager_notes: "Need to clarify scope — native vs PWA?", converted_task_id: null, first_response_at: "2025-04-28T15:00:00Z", created_at: "2025-04-28T10:00:00Z", updated_at: "2025-04-28T15:00:00Z" },
  { id: "req-05", title: "Automated Compliance Reporting for OJK", description: "Regulatory report auto-generation from core banking system.", requester_name: "Dewi Kusuma", business_unit: "Compliance", category: "Regulatory", priority_score: 95, status: "approved", desired_deadline: "2025-06-15", impact: "critical", urgency: "high", intake_source: "email", manager_notes: "Regulatory deadline is non-negotiable.", converted_task_id: null, first_response_at: "2025-04-29T09:00:00Z", created_at: "2025-04-29T08:00:00Z", updated_at: "2025-04-29T09:00:00Z" },
];

export const SEED_SLA_POLICIES: SLAPolicy[] = [
  { id: "sla-01", name: "Critical Request Response", category: "Requests", target_hours: 4, warning_threshold_pct: 75, is_active: true, created_at: "2024-01-10T08:00:00Z" },
  { id: "sla-02", name: "Standard Task Completion", category: "Tasks", target_hours: 120, warning_threshold_pct: 80, is_active: true, created_at: "2024-01-10T08:00:00Z" },
  { id: "sla-03", name: "Review Turnaround", category: "Reviews", target_hours: 24, warning_threshold_pct: 80, is_active: true, created_at: "2024-01-10T08:00:00Z" },
];

// ─── Computed summary stats ─────────────────────────────────────────────────
export function getDashboardStats(tasks: Task[], reviews: Review[], blockers: Blocker[], requests: Request[]) {
  const activeTasks = tasks.filter(t => !["done", "cancelled"].includes(t.status));
  const pendingReviews = reviews.filter(r => r.status === "pending");
  const openBlockers = blockers.filter(b => b.status !== "resolved");
  const newRequests = requests.filter(r => r.status === "new" || r.status === "clarification_needed");
  const doneTasks = tasks.filter(t => t.status === "done");
  const completionRate = tasks.length > 0 ? Math.round((doneTasks.length / tasks.length) * 100) : 0;

  return { activeTasks: activeTasks.length, pendingReviews: pendingReviews.length, openBlockers: openBlockers.length, newRequests: newRequests.length, completionRate, totalTasks: tasks.length };
}
