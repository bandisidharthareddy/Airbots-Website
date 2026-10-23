export type UserRole = "member" | "domain_lead" | "student_coordinator" | "faculty_admin" | "application_reviewer";

export interface PortalUser {
  id: string;
  username: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  year: string;
  domain?: string;
  roll_number?: string; // Restricted to coordinator/admin
  phone?: string;       // Restricted to coordinator/admin
  password_hash: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export type SafePortalUser = Omit<PortalUser, "password_hash">;

export type DocumentCategory =
  | "projects"
  | "recruitment"
  | "code"
  | "committee"
  | "competitions"
  | "procurement"
  | "research"
  | "knowledge_base"
  | "administrative";

export type DocumentStatus = "approved" | "pending_review" | "proposal" | "archival";

export interface DocumentRecord {
  id: string;
  title: string;
  description: string;
  category: DocumentCategory;
  tags: string[];
  min_role: UserRole;
  file_name: string;
  file_url: string;
  file_size: number;
  file_type: string;
  extracted_text: string;
  uploader_id: string;
  uploader_name: string;
  is_official_ingested: boolean;
  status: DocumentStatus;
  created_at: string;
  updated_at: string;
}

export interface RecruitmentTask {
  id: string;
  domain_id: string;
  domain_name: string;
  title: string;
  description: string;
  instructions: string;
  deliverables: string[];
  resources: { title: string; url?: string; description?: string }[];
  status: "active" | "draft" | "archived";
  created_at: string;
}

export interface TaskSubmission {
  id: string;
  task_id: string;
  user_id: string;
  user_name: string;
  domain_id: string;
  submission_url?: string;
  submission_text?: string;
  file_url?: string;
  status: "submitted" | "under_review" | "accepted" | "revision_requested";
  feedback?: string;
  reviewer_id?: string;
  submitted_at: string;
  updated_at: string;
}

export interface ProjectRecord {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  status: "active_build" | "completed" | "proposal" | "competition_entry";
  lead: string;
  division: string;
  specs: Record<string, string>;
  bom?: {
    item: string;
    qty: number;
    rate: string;
    estimated_cost: string;
    notes?: string;
  }[];
  cost_summary?: {
    filament_cost?: string;
    printing_cost?: string;
    subtotal?: string;
    gst_18?: string;
    contingency?: string;
    total_requested?: string;
  };
  documentation_links: { title: string; url: string }[];
  funding_status: "approved" | "proposal_pending" | "self_funded";
  created_at: string;
}

export interface CompetitionRecord {
  id: string;
  name: string;
  category: "hackathon" | "robotics" | "symposium" | "workshop";
  date: string;
  year: number;
  venue: string;
  organizer: string;
  result: string;
  placement_type: "first" | "second" | "podium" | "finalist" | "participant" | "invited";
  is_verified: boolean;
  notes?: string;
  highlight?: boolean;
}

export interface SupplierRecord {
  id: string;
  name: string;
  location: string;
  phone: string; // Restricted: only authenticated members or leads/coordinators
  useful_for: string;
  category: string;
  priority_tier: 1 | 2 | 3;
  priority_label: string;
  rationale: string;
}

export interface AnnouncementRecord {
  id: string;
  title: string;
  content: string;
  priority: "normal" | "high" | "urgent";
  author_id: string;
  author_name: string;
  author_role: string;
  target_role: UserRole;
  pinned: boolean;
  created_at: string;
}

export interface AuditRecord {
  id: string;
  timestamp: string;
  actor_id: string;
  actor_name: string;
  actor_role: string;
  action: string;
  target_type: string;
  target_id: string;
  details: string;
}

export interface BookmarkRecord {
  id: string;
  user_id: string;
  target_type: "document" | "task" | "project" | "research";
  target_id: string;
  title: string;
  category: string;
  created_at: string;
}

export interface SearchResultItem {
  id: string;
  module: "documents" | "tasks" | "projects" | "competitions" | "suppliers" | "research" | "announcements";
  title: string;
  subtitle: string;
  snippet: string;
  category: string;
  href: string;
  min_role: UserRole;
  date?: string;
}
