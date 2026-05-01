export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          avatar_url: string | null;
          role: "lead_be" | "be" | "qc";
          team: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["users"]["Row"], "created_at" | "updated_at"> & {
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["users"]["Insert"]>;
      };
      tasks: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          status: "new" | "in_progress" | "waiting_review" | "rework" | "done" | "blocked" | "cancelled";
          priority: "critical" | "high" | "medium" | "low";
          assignee_id: string | null;
          created_by: string;
          reviewer_id: string | null;
          due_date: string | null;
          completed_at: string | null;
          tags: string[] | null;
          is_personal: boolean;
          parent_task_id: string | null;
          request_id: string | null;
          estimated_hours: number | null;
          actual_hours: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["tasks"]["Row"], "created_at" | "updated_at"> & {
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["tasks"]["Insert"]>;
      };
      reviews: {
        Row: {
          id: string;
          task_id: string;
          reviewer_id: string;
          status: "pending" | "approved" | "rework_needed" | "rejected";
          decision_note: string | null;
          severity: "minor" | "major" | "critical" | null;
          rework_due_date: string | null;
          reviewed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["reviews"]["Row"], "created_at" | "updated_at"> & {
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["reviews"]["Insert"]>;
      };
      blockers: {
        Row: {
          id: string;
          task_id: string;
          title: string;
          description: string | null;
          type: "dependency" | "approval_pending" | "environment" | "unclear_requirement" | "resource" | "vendor";
          escalation_level: "team" | "cross_team" | "dept_head" | "vendor";
          owner_id: string;
          status: "open" | "in_progress" | "resolved";
          severity: "low" | "medium" | "high" | "critical";
          next_action: string | null;
          follow_up_date: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["blockers"]["Row"], "created_at" | "updated_at"> & {
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["blockers"]["Insert"]>;
      };
      requests: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          requester_name: string;
          business_unit: string | null;
          category: string | null;
          priority_score: number | null;
          status: "new" | "clarification_needed" | "approved" | "rejected" | "converted";
          desired_deadline: string | null;
          impact: "low" | "medium" | "high" | "critical";
          urgency: "low" | "medium" | "high" | "critical";
          intake_source: "email" | "meeting" | "chat" | "manual";
          manager_notes: string | null;
          converted_task_id: string | null;
          first_response_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["requests"]["Row"], "created_at" | "updated_at"> & {
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["requests"]["Insert"]>;
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          type: string;
          title: string;
          body: string | null;
          reference_id: string | null;
          reference_type: string | null;
          is_read: boolean;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["notifications"]["Row"], "created_at"> & {
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["notifications"]["Insert"]>;
      };
      sla_policies: {
        Row: {
          id: string;
          name: string;
          category: string | null;
          target_hours: number;
          warning_threshold_pct: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["sla_policies"]["Row"], "created_at"> & {
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["sla_policies"]["Insert"]>;
      };
      activity_logs: {
        Row: {
          id: string;
          actor_id: string;
          action: string;
          entity_type: string;
          entity_id: string;
          old_value: Json | null;
          new_value: Json | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["activity_logs"]["Row"], "created_at"> & {
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["activity_logs"]["Insert"]>;
      };
      one_on_ones: {
        Row: {
          id: string;
          manager_id: string;
          subordinate_id: string;
          meeting_date: string;
          agenda: string | null;
          notes: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["one_on_ones"]["Row"], "created_at"> & {
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["one_on_ones"]["Insert"]>;
      };
    };
  };
};

// Convenience types
export type User = Database["public"]["Tables"]["users"]["Row"];
export type Task = Database["public"]["Tables"]["tasks"]["Row"];
export type Review = Database["public"]["Tables"]["reviews"]["Row"];
export type Blocker = Database["public"]["Tables"]["blockers"]["Row"];
export type Request = Database["public"]["Tables"]["requests"]["Row"];
export type Notification = Database["public"]["Tables"]["notifications"]["Row"];
export type SLAPolicy = Database["public"]["Tables"]["sla_policies"]["Row"];
export type ActivityLog = Database["public"]["Tables"]["activity_logs"]["Row"];
export type OneOnOne = Database["public"]["Tables"]["one_on_ones"]["Row"];

export type TaskStatus = Task["status"];
export type TaskPriority = Task["priority"];
export type ReviewStatus = Review["status"];
export type BlockerType = Blocker["type"];
export type BlockerStatus = Blocker["status"];
export type RequestStatus = Request["status"];
export type UserRole = User["role"];
