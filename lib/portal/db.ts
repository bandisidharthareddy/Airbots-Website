import fs from "fs";
import path from "path";
import {
  PortalUser,
  SafePortalUser,
  DocumentRecord,
  RecruitmentTask,
  TaskSubmission,
  ProjectRecord,
  CompetitionRecord,
  SupplierRecord,
  AnnouncementRecord,
  AuditRecord,
  BookmarkRecord,
  SearchResultItem,
  UserRole,
} from "@/types/portal";
import { canAccess, sanitizeUserForViewer, sanitizeSupplierForViewer } from "./auth";

const PORTAL_DATA_DIR = path.join(process.cwd(), "data", "portal");

function getFilePath(filename: string): string {
  return path.join(PORTAL_DATA_DIR, filename);
}

// Atomic file writer
function writeJsonAtomic<T>(filename: string, data: T[]): void {
  if (!fs.existsSync(PORTAL_DATA_DIR)) {
    fs.mkdirSync(PORTAL_DATA_DIR, { recursive: true });
  }
  const target = getFilePath(filename);
  const temp = `${target}.${Date.now()}.tmp`;
  fs.writeFileSync(temp, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(temp, target);
}

// Safe file reader
function readJson<T>(filename: string, defaultValue: T[] = []): T[] {
  try {
    const file = getFilePath(filename);
    if (!fs.existsSync(file)) {
      return defaultValue;
    }
    const raw = fs.readFileSync(file, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error reading ${filename}:`, err);
    return defaultValue;
  }
}

// ==========================================
// USERS
// ==========================================
export function getUsers(): PortalUser[] {
  return readJson<PortalUser>("users.json");
}

export function getUserById(id: string): PortalUser | null {
  const users = getUsers();
  return users.find((u) => u.id === id) || null;
}

export function getUserByUsername(username: string): PortalUser | null {
  const users = getUsers();
  return users.find((u) => u.username.toLowerCase() === username.toLowerCase()) || null;
}

export function updateUserRole(
  targetUserId: string,
  newRole: UserRole,
  actor: { id: string; name: string; role: string }
): SafePortalUser | null {
  const users = getUsers();
  const index = users.findIndex((u) => u.id === targetUserId);
  if (index === -1) return null;

  const oldRole = users[index].role;
  users[index].role = newRole;
  users[index].updated_at = new Date().toISOString();
  writeJsonAtomic("users.json", users);

  logAudit({
    actor_id: actor.id,
    actor_name: actor.name,
    actor_role: actor.role,
    action: "USER_ROLE_UPDATE",
    target_type: "user",
    target_id: targetUserId,
    details: `Updated role from ${oldRole} to ${newRole} for user ${users[index].name} (${users[index].username})`,
  });

  const { password_hash, ...safe } = users[index];
  return safe;
}

// ==========================================
// DOCUMENTS
// ==========================================
export function getDocuments(
  viewerRole?: UserRole,
  filter?: { category?: string; query?: string }
): DocumentRecord[] {
  const allDocs = readJson<DocumentRecord>("documents.json");

  return allDocs.filter((doc) => {
    // Role clearance check: doc.min_role
    if (viewerRole && !canAccess(viewerRole, doc.min_role)) {
      return false;
    }

    // Category filter
    if (filter?.category && filter.category !== "all" && doc.category !== filter.category) {
      return false;
    }

    // Query filter
    if (filter?.query) {
      const q = filter.query.toLowerCase();
      const matchTitle = doc.title.toLowerCase().includes(q);
      const matchDesc = doc.description.toLowerCase().includes(q);
      const matchTags = doc.tags.some((t) => t.toLowerCase().includes(q));
      const matchExtracted = doc.extracted_text.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchTags && !matchExtracted) {
        return false;
      }
    }

    return true;
  });
}

export function getDocumentById(id: string, viewerRole?: UserRole): DocumentRecord | null {
  const allDocs = readJson<DocumentRecord>("documents.json");
  const doc = allDocs.find((d) => d.id === id);
  if (!doc) return null;

  if (viewerRole && !canAccess(viewerRole, doc.min_role)) {
    return null;
  }

  return doc;
}

export function createDocument(
  docData: Omit<DocumentRecord, "id" | "created_at" | "updated_at">,
  actor: { id: string; name: string; role: string }
): DocumentRecord {
  const allDocs = readJson<DocumentRecord>("documents.json");
  const newDoc: DocumentRecord = {
    ...docData,
    id: `DOC-${Date.now()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  allDocs.unshift(newDoc);
  writeJsonAtomic("documents.json", allDocs);

  logAudit({
    actor_id: actor.id,
    actor_name: actor.name,
    actor_role: actor.role,
    action: "DOCUMENT_UPLOAD",
    target_type: "document",
    target_id: newDoc.id,
    details: `Uploaded document "${newDoc.title}" (${newDoc.file_name}, category: ${newDoc.category})`,
  });

  return newDoc;
}

export function deleteDocument(
  id: string,
  actor: { id: string; name: string; role: string }
): boolean {
  const allDocs = readJson<DocumentRecord>("documents.json");
  const index = allDocs.findIndex((d) => d.id === id);
  if (index === -1) return false;

  const docTitle = allDocs[index].title;
  allDocs.splice(index, 1);
  writeJsonAtomic("documents.json", allDocs);

  logAudit({
    actor_id: actor.id,
    actor_name: actor.name,
    actor_role: actor.role,
    action: "DOCUMENT_DELETE",
    target_type: "document",
    target_id: id,
    details: `Deleted document "${docTitle}"`,
  });

  return true;
}

// ==========================================
// RECRUITMENT TASKS & SUBMISSIONS
// ==========================================
export function getRecruitmentTasks(domainId?: string): RecruitmentTask[] {
  const tasks = readJson<RecruitmentTask>("recruitment_tasks.json");
  if (domainId && domainId !== "all") {
    return tasks.filter((t) => t.domain_id === domainId);
  }
  return tasks;
}

export function getRecruitmentTaskById(id: string): RecruitmentTask | null {
  const tasks = getRecruitmentTasks();
  return tasks.find((t) => t.id === id) || null;
}

export function createRecruitmentTask(
  taskData: Omit<RecruitmentTask, "id" | "created_at">,
  actor: { id: string; name: string; role: string }
): RecruitmentTask {
  const tasks = readJson<RecruitmentTask>("recruitment_tasks.json");
  const newTask: RecruitmentTask = {
    ...taskData,
    id: `TASK-${Date.now()}`,
    created_at: new Date().toISOString(),
  };

  tasks.unshift(newTask);
  writeJsonAtomic("recruitment_tasks.json", tasks);

  logAudit({
    actor_id: actor.id,
    actor_name: actor.name,
    actor_role: actor.role,
    action: "TASK_CREATE",
    target_type: "task",
    target_id: newTask.id,
    details: `Created task "${newTask.title}" in domain "${newTask.domain_name}"`,
  });

  return newTask;
}

export function getSubmissions(
  viewerRole: UserRole,
  filter?: { userId?: string; taskId?: string }
): TaskSubmission[] {
  const submissions = readJson<TaskSubmission>("submissions.json");
  const canViewAll = canAccess(viewerRole, "domain_lead");

  return submissions.filter((sub) => {
    if (!canViewAll && filter?.userId && sub.user_id !== filter.userId) {
      return false;
    }
    if (filter?.taskId && sub.task_id !== filter.taskId) {
      return false;
    }
    return true;
  });
}

export function createSubmission(
  data: Omit<TaskSubmission, "id" | "submitted_at" | "updated_at">
): TaskSubmission {
  const submissions = readJson<TaskSubmission>("submissions.json");
  const newSub: TaskSubmission = {
    ...data,
    id: `SUB-${Date.now()}`,
    submitted_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  submissions.unshift(newSub);
  writeJsonAtomic("submissions.json", submissions);
  return newSub;
}

export function updateSubmissionStatus(
  id: string,
  status: TaskSubmission["status"],
  feedback: string | undefined,
  actor: { id: string; name: string; role: string }
): TaskSubmission | null {
  const submissions = readJson<TaskSubmission>("submissions.json");
  const index = submissions.findIndex((s) => s.id === id);
  if (index === -1) return null;

  submissions[index].status = status;
  if (feedback !== undefined) submissions[index].feedback = feedback;
  submissions[index].reviewer_id = actor.id;
  submissions[index].updated_at = new Date().toISOString();

  writeJsonAtomic("submissions.json", submissions);

  logAudit({
    actor_id: actor.id,
    actor_name: actor.name,
    actor_role: actor.role,
    action: "SUBMISSION_REVIEW",
    target_type: "submission",
    target_id: id,
    details: `Updated submission ${id} to ${status}`,
  });

  return submissions[index];
}

// ==========================================
// PROJECTS & BUILDS
// ==========================================
export function getProjects(): ProjectRecord[] {
  return readJson<ProjectRecord>("projects.json");
}

export function getProjectById(id: string): ProjectRecord | null {
  const projects = getProjects();
  return projects.find((p) => p.id === id) || null;
}

// ==========================================
// COMPETITIONS & HONORS
// ==========================================
export function getCompetitions(): CompetitionRecord[] {
  return readJson<CompetitionRecord>("competitions.json");
}

// ==========================================
// SUPPLIERS & PROCUREMENT
// ==========================================
export function getSuppliers(viewerRole?: UserRole): SupplierRecord[] {
  const suppliers = readJson<SupplierRecord>("suppliers.json");
  return suppliers.map((s) => sanitizeSupplierForViewer(s, viewerRole));
}

// ==========================================
// ANNOUNCEMENTS
// ==========================================
export function getAnnouncements(viewerRole?: UserRole): AnnouncementRecord[] {
  const announcements = readJson<AnnouncementRecord>("announcements.json");
  return announcements.filter((ann) => {
    if (viewerRole && !canAccess(viewerRole, ann.target_role)) {
      return false;
    }
    return true;
  });
}

export function createAnnouncement(
  data: Omit<AnnouncementRecord, "id" | "created_at">,
  actor: { id: string; name: string; role: string }
): AnnouncementRecord {
  const announcements = readJson<AnnouncementRecord>("announcements.json");
  const newAnn: AnnouncementRecord = {
    ...data,
    id: `ANN-${Date.now()}`,
    created_at: new Date().toISOString(),
  };

  announcements.unshift(newAnn);
  writeJsonAtomic("announcements.json", announcements);

  logAudit({
    actor_id: actor.id,
    actor_name: actor.name,
    actor_role: actor.role,
    action: "ANNOUNCEMENT_PUBLISH",
    target_type: "announcement",
    target_id: newAnn.id,
    details: `Published announcement "${newAnn.title}" for role ${newAnn.target_role}`,
  });

  return newAnn;
}

// ==========================================
// BOOKMARKS
// ==========================================
export function getBookmarks(userId: string): BookmarkRecord[] {
  const allBookmarks = readJson<BookmarkRecord>("bookmarks.json");
  return allBookmarks.filter((b) => b.user_id === userId);
}

export function toggleBookmark(
  userId: string,
  target: { target_type: BookmarkRecord["target_type"]; target_id: string; title: string; category: string }
): boolean {
  const allBookmarks = readJson<BookmarkRecord>("bookmarks.json");
  const index = allBookmarks.findIndex(
    (b) => b.user_id === userId && b.target_type === target.target_type && b.target_id === target.target_id
  );

  if (index !== -1) {
    allBookmarks.splice(index, 1);
    writeJsonAtomic("bookmarks.json", allBookmarks);
    return false; // unbookmarked
  } else {
    allBookmarks.unshift({
      id: `BM-${Date.now()}`,
      user_id: userId,
      ...target,
      created_at: new Date().toISOString(),
    });
    writeJsonAtomic("bookmarks.json", allBookmarks);
    return true; // bookmarked
  }
}

// ==========================================
// AUDIT LOGS
// ==========================================
export function getAuditLogs(viewerRole: UserRole): AuditRecord[] {
  if (!canAccess(viewerRole, "student_coordinator")) {
    return [];
  }
  return readJson<AuditRecord>("audit_logs.json");
}

export function logAudit(record: Omit<AuditRecord, "id" | "timestamp">): void {
  const logs = readJson<AuditRecord>("audit_logs.json");
  const newLog: AuditRecord = {
    ...record,
    id: `AUDIT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toISOString(),
  };

  logs.unshift(newLog);
  // Keep last 500 audit entries
  if (logs.length > 500) logs.pop();
  writeJsonAtomic("audit_logs.json", logs);
}

// ==========================================
// GLOBAL SEARCH ENGINE (Permissions-Enforced)
// ==========================================
export function globalSearch(query: string, userRole: UserRole): SearchResultItem[] {
  if (!query || query.trim().length < 2) return [];
  const q = query.toLowerCase().trim();
  const results: SearchResultItem[] = [];

  // 1. Documents (permission filtered)
  const docs = getDocuments(userRole);
  for (const doc of docs) {
    const inTitle = doc.title.toLowerCase().includes(q);
    const inDesc = doc.description.toLowerCase().includes(q);
    const inTags = doc.tags.some((t) => t.toLowerCase().includes(q));
    const inExtracted = doc.extracted_text.toLowerCase().includes(q);

    if (inTitle || inDesc || inTags || inExtracted) {
      let snippet = doc.description;
      if (inExtracted && !inTitle && !inDesc) {
        const idx = doc.extracted_text.toLowerCase().indexOf(q);
        const start = Math.max(0, idx - 40);
        const end = Math.min(doc.extracted_text.length, idx + 100);
        snippet = `...${doc.extracted_text.substring(start, end).replace(/\s+/g, " ")}...`;
      }
      results.push({
        id: doc.id,
        module: "documents",
        title: doc.title,
        subtitle: `${doc.category.toUpperCase()} · ${doc.file_name}`,
        snippet,
        category: doc.category,
        href: `/portal?tab=documents&docId=${doc.id}`,
        min_role: doc.min_role,
        date: doc.created_at,
      });
    }
  }

  // 2. Recruitment Tasks
  const tasks = getRecruitmentTasks();
  for (const t of tasks) {
    if (
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.domain_name.toLowerCase().includes(q) ||
      t.instructions.toLowerCase().includes(q)
    ) {
      results.push({
        id: t.id,
        module: "tasks",
        title: t.title,
        subtitle: `RECRUITMENT DOMAIN: ${t.domain_name}`,
        snippet: t.description,
        category: "recruitment",
        href: `/portal?tab=tasks&taskId=${t.id}`,
        min_role: "member",
        date: t.created_at,
      });
    }
  }

  // 3. Projects & Builds
  const projects = getProjects();
  for (const p of projects) {
    const inTitle = p.title.toLowerCase().includes(q);
    const inSubtitle = p.subtitle.toLowerCase().includes(q);
    const inSummary = p.summary.toLowerCase().includes(q);
    const inSpecs = Object.entries(p.specs).some(
      ([k, v]) => k.toLowerCase().includes(q) || v.toLowerCase().includes(q)
    );

    if (inTitle || inSubtitle || inSummary || inSpecs) {
      results.push({
        id: p.id,
        module: "projects",
        title: p.title,
        subtitle: p.subtitle,
        snippet: p.summary,
        category: "projects",
        href: `/portal?tab=projects&projectId=${p.id}`,
        min_role: "member",
        date: p.created_at,
      });
    }
  }

  // 4. Competitions
  const competitions = getCompetitions();
  for (const c of competitions) {
    if (
      c.name.toLowerCase().includes(q) ||
      c.organizer.toLowerCase().includes(q) ||
      c.venue.toLowerCase().includes(q) ||
      c.result.toLowerCase().includes(q)
    ) {
      results.push({
        id: c.id,
        module: "competitions",
        title: c.name,
        subtitle: `${c.organizer} · ${c.venue} (${c.year})`,
        snippet: `Outcome: ${c.result} · Category: ${c.category.toUpperCase()}`,
        category: "competitions",
        href: `/portal?tab=competitions&compId=${c.id}`,
        min_role: "member",
        date: c.date,
      });
    }
  }

  // 5. Suppliers
  const suppliers = getSuppliers(userRole);
  for (const s of suppliers) {
    if (
      s.name.toLowerCase().includes(q) ||
      s.location.toLowerCase().includes(q) ||
      s.useful_for.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.rationale.toLowerCase().includes(q)
    ) {
      results.push({
        id: s.id,
        module: "suppliers",
        title: s.name,
        subtitle: `${s.location} · ${s.category}`,
        snippet: `${s.useful_for} · ${s.priority_label}`,
        category: "procurement",
        href: `/portal?tab=procurement&suppId=${s.id}`,
        min_role: "member",
      });
    }
  }

  // 6. Announcements
  const announcements = getAnnouncements(userRole);
  for (const a of announcements) {
    if (a.title.toLowerCase().includes(q) || a.content.toLowerCase().includes(q)) {
      results.push({
        id: a.id,
        module: "announcements",
        title: a.title,
        subtitle: `ANNOUNCEMENT · ${a.author_name} (${a.author_role})`,
        snippet: a.content,
        category: "announcements",
        href: `/portal?tab=announcements&annId=${a.id}`,
        min_role: a.target_role,
        date: a.created_at,
      });
    }
  }

  return results;
}
