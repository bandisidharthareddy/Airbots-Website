"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Link, useTransitionRouter } from "next-view-transitions";
import Image from "next/image";
import {
  LayoutDashboard,
  Search,
  FolderOpen,
  CheckSquare,
  Cpu,
  Trophy,
  BookOpen,
  Code,
  Box,
  ShoppingCart,
  Users,
  Bell,
  HelpCircle,
  ShieldAlert,
  LogOut,
  Download,
  Bookmark,
  ExternalLink,
  ChevronRight,
  Filter,
  Check,
  Copy,
  Plus,
  Clock,
  Calendar,
  MapPin,
  Tag,
  AlertCircle,
  FileText,
  FileSpreadsheet,
  Award,
  Layers,
  Sparkles,
  ArrowUpRight,
  Info,
  Shield,
  Eye,
  Send,
  X,
  CheckCircle2,
} from "lucide-react";
import {
  SafePortalUser,
  DocumentRecord,
  RecruitmentTask,
  ProjectRecord,
  CompetitionRecord,
  SupplierRecord,
  AnnouncementRecord,
  AuditRecord,
  BookmarkRecord,
  SearchResultItem,
  UserRole
} from "@/types/portal";

function PortalContent() {
  const router = useTransitionRouter();
  const searchParams = useSearchParams();

  // Authentication State
  const [user, setUser] = useState<SafePortalUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Active Tab
  const [activeTab, setActiveTab] = useState<string>("overview");

  // Portal Data States
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [tasks, setTasks] = useState<RecruitmentTask[]>([]);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [competitions, setCompetitions] = useState<CompetitionRecord[]>([]);
  const [suppliers, setSuppliers] = useState<SupplierRecord[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementRecord[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditRecord[]>([]);
  const [usersList, setUsersList] = useState<SafePortalUser[]>([]);

  // Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResultItem[]>([]);
  const [searchFilterModule, setSearchFilterModule] = useState<string>("all");

  // Modals & UI States
  const [previewDoc, setPreviewDoc] = useState<DocumentRecord | null>(null);
  const [submitTaskModal, setSubmitTaskModal] = useState<RecruitmentTask | null>(null);
  const [submissionUrl, setSubmissionUrl] = useState("");
  const [submissionText, setSubmissionText] = useState("");
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [uploadDocModal, setUploadDocModal] = useState(false);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  // Upload Form State
  const [newDocTitle, setNewDocTitle] = useState("");
  const [newDocDesc, setNewDocDesc] = useState("");
  const [newDocCategory, setNewDocCategory] = useState<string>("projects");
  const [newDocTags, setNewDocTags] = useState("");
  const [newDocMinRole, setNewDocMinRole] = useState<UserRole>("member");
  const [uploading, setUploading] = useState(false);

  // Check Auth & Sync URL Tab
  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => {
        if (!res.ok) throw new Error("Unauthenticated");
        return res.json();
      })
      .then((data) => {
        if (data.authenticated && data.user) {
          setUser(data.user);
        } else {
          router.replace("/login");
        }
      })
      .catch(() => {
        router.replace("/login");
      })
      .finally(() => setAuthLoading(false));

    const tabParam = searchParams.get("tab");
    if (tabParam) {
      setActiveTab(tabParam);
    }
    if (typeof window !== "undefined") {
      (window as any).__setActiveTab = (tab: string) => setActiveTab(tab);
    }
  }, [router, searchParams]);

  // Load Portal Data
  const loadPortalData = () => {
    // Documents
    fetch("/api/portal/documents")
      .then((res) => res.json())
      .then((d) => d.documents && setDocuments(d.documents))
      .catch(() => {});

    // Tasks
    fetch("/api/portal/tasks")
      .then((res) => res.json())
      .then((d) => d.tasks && setTasks(d.tasks))
      .catch(() => {});

    // Projects
    fetch("/api/portal/projects")
      .then((res) => res.json())
      .then((d) => d.projects && setProjects(d.projects))
      .catch(() => {});

    // Competitions
    fetch("/api/portal/competitions")
      .then((res) => res.json())
      .then((d) => d.competitions && setCompetitions(d.competitions))
      .catch(() => {});

    // Suppliers
    fetch("/api/portal/suppliers")
      .then((res) => res.json())
      .then((d) => d.suppliers && setSuppliers(d.suppliers))
      .catch(() => {});

    // Announcements
    fetch("/api/portal/announcements")
      .then((res) => res.json())
      .then((d) => d.announcements && setAnnouncements(d.announcements))
      .catch(() => {});

    // Bookmarks
    fetch("/api/portal/bookmarks")
      .then((res) => res.json())
      .then((d) => d.bookmarks && setBookmarks(d.bookmarks))
      .catch(() => {});
  };

  useEffect(() => {
    if (user) {
      loadPortalData();

      // If Coordinator or Admin, load admin data
      if (user.role === "student_coordinator" || user.role === "faculty_admin") {
        fetch("/api/portal/admin/audit")
          .then((res) => res.json())
          .then((d) => d.logs && setAuditLogs(d.logs))
          .catch(() => {});

        fetch("/api/portal/admin/users")
          .then((res) => res.json())
          .then((d) => d.users && setUsersList(d.users))
          .catch(() => {});
      }
    }
  }, [user]);

  // Handle Global Search with Debounce
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.trim().length < 2) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(() => {
      fetch(`/api/portal/search?q=${encodeURIComponent(searchQuery)}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.results) {
            setSearchResults(data.results);
          }
        })
        .catch(() => {});
    }, 200);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Handle Logout
  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
  };

  // Handle Task Submission
  const handleSubmitTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submitTaskModal) return;

    try {
      const res = await fetch(`/api/portal/tasks/${submitTaskModal.id}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submission_url: submissionUrl,
          submission_text: submissionText,
        }),
      });

      if (res.ok) {
        setSubmissionSuccess(true);
        setTimeout(() => {
          setSubmitTaskModal(null);
          setSubmissionSuccess(false);
          setSubmissionUrl("");
          setSubmissionText("");
        }, 1800);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Document Upload
  const handleUploadDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    try {
      const res = await fetch("/api/portal/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newDocTitle,
          description: newDocDesc,
          category: newDocCategory,
          tags: newDocTags.split(",").map((t) => t.trim()).filter(Boolean),
          min_role: newDocMinRole,
          file_name: `${newDocTitle.replace(/\s+/g, "_")}.pdf`,
          file_url: "/assets/docs/originals/3D printing AICTE.docx",
          file_size: 141194,
          file_type: "application/pdf",
          extracted_text: `${newDocTitle} ${newDocDesc}`,
        }),
      });

      if (res.ok) {
        setUploadDocModal(false);
        setNewDocTitle("");
        setNewDocDesc("");
        setNewDocTags("");
        loadPortalData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  // Copy helper
  const copyCode = (codeText: string, id: string) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  // Role Badge Helper
  const getRoleBadge = (role: UserRole) => {
    switch (role) {
      case "faculty_admin":
        return { label: "FACULTY ADMINISTRATION", color: "bg-[#0a1828] text-[#38bdf8] border-[#38bdf8]/40" };
      case "student_coordinator":
        return { label: "STUDENT COORDINATOR", color: "bg-[#241309] text-[#ff8d51] border-[#ff6432]/40" };
      case "domain_lead":
        return { label: "DOMAIN LEAD", color: "bg-[#201906] text-[#fbbf24] border-[#eab308]/40" };
      default:
        return { label: "CADRE MEMBER", color: "bg-[#181c20] text-[#f0f2f5] border-[#2c3238]" };
    }
  };

  // Filtered Search Results
  const filteredSearchResults = useMemo(() => {
    if (searchFilterModule === "all") return searchResults;
    return searchResults.filter((r) => r.module === searchFilterModule);
  }, [searchResults, searchFilterModule]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#080e10] text-[#f0f2f5] flex items-center justify-center font-mono text-xs">
        <div className="flex flex-col items-center gap-3">
          <div className="w-6 h-6 border-2 border-[#e05638] border-t-transparent rounded-full animate-spin" />
          <span className="tracking-widest uppercase text-[#9ca3af]">VERIFYING OPERATIVE SESSION...</span>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const roleBadge = getRoleBadge(user.role);

  return (
    <div className="relative z-10 h-screen bg-[#080e10] text-[#f0f2f5] flex flex-col selection:bg-[#e05638] selection:text-white overflow-hidden">
      {/* =====================================================================
          TOP PORTAL HEADER
          ===================================================================== */}
      <header className="flex-shrink-0 bg-[#0d1114]/95 border-b border-[#22262a] backdrop-blur-md px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 z-40">
        {/* Brand & Breadcrumb */}
        <div className="flex items-center gap-3 sm:gap-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-full overflow-hidden bg-[#181c20] border border-[#2c3238] group-hover:border-[#e05638] transition-colors p-0.5">
              <Image
                src="/images/airbots-logo-circle.png"
                alt="AIRBOTS Logo"
                width={28}
                height={28}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-heading font-black text-sm tracking-wider uppercase text-[#f0f2f5] hidden sm:inline">
              AIRBOTS PORTAL
            </span>
          </Link>

          <span className="text-[#3b424a] hidden sm:inline">/</span>
          <span className="font-mono text-xs text-[#9ca3af] hidden sm:inline uppercase">
            ROOM B-321 · VNRVJIET
          </span>
        </div>

        {/* Global Search Bar (Trigger Search Tab) */}
        <div className="flex-1 max-w-md mx-2 sm:mx-6">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== "search" && e.target.value.trim().length >= 2) {
                  setActiveTab("search");
                }
              }}
              onFocus={() => {
                if (searchQuery.trim().length >= 2 && activeTab !== "search") {
                  setActiveTab("search");
                }
              }}
              placeholder="Search documents, tasks, BOM, competitions, code..."
              className="w-full bg-[#14181c] border border-[#252b31] focus:border-[#e05638] rounded-full py-1.5 pl-9 pr-4 text-xs font-mono text-[#f0f2f5] placeholder-[#5a626a] outline-none transition-colors"
            />
            <Search className="w-3.5 h-3.5 text-[#9ca3af] absolute left-3 top-2.5 pointer-events-none" />
          </div>
        </div>

        {/* User Identity & Logout */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end text-right hidden md:flex">
            <span className="font-sans font-semibold text-xs text-[#f0f2f5]">{user.name}</span>
            <span className={`font-mono text-[9px] px-2 py-0.2 rounded border uppercase font-bold mt-0.5 ${roleBadge.color}`}>
              {roleBadge.label}
            </span>
          </div>

          <button
            onClick={handleLogout}
            title="Log out of session"
            className="p-2 rounded-lg bg-[#14181c] border border-[#252b31] hover:border-[#ef4444] text-[#9ca3af] hover:text-[#ef4444] transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* =====================================================================
          MAIN PORTAL BODY: SIDEBAR + CONTENT WORKSPACE
          ===================================================================== */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Navigation Rail / Sidebar */}
        <aside className="w-16 sm:w-60 lg:w-64 flex-shrink-0 bg-[#0a0e10] border-r border-[#1c2227] flex flex-col justify-between p-2 sm:p-4 overflow-y-auto">
          <div className="space-y-6">
            {/* Core Section */}
            <div>
              <span className="font-mono text-[9px] text-[#5a626a] uppercase tracking-widest px-3 block mb-2 hidden sm:block">
                CENTRAL HUB
              </span>
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                    activeTab === "overview"
                      ? "bg-[#181c20] text-[#f0f2f5] border border-[#2c3238] font-bold"
                      : "text-[#9ca3af] hover:text-[#f0f2f5] hover:bg-[#121518]"
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4 text-[#e05638] flex-shrink-0" />
                  <span className="hidden sm:inline">Overview Dashboard</span>
                </button>

                <button
                  onClick={() => setActiveTab("search")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                    activeTab === "search"
                      ? "bg-[#181c20] text-[#f0f2f5] border border-[#2c3238] font-bold"
                      : "text-[#9ca3af] hover:text-[#f0f2f5] hover:bg-[#121518]"
                  }`}
                >
                  <Search className="w-4 h-4 text-[#38bdf8] flex-shrink-0" />
                  <span className="hidden sm:inline">Global Search</span>
                </button>

                <button
                  onClick={() => setActiveTab("documents")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                    activeTab === "documents"
                      ? "bg-[#181c20] text-[#f0f2f5] border border-[#2c3238] font-bold"
                      : "text-[#9ca3af] hover:text-[#f0f2f5] hover:bg-[#121518]"
                  }`}
                >
                  <FolderOpen className="w-4 h-4 text-[#fbbf24] flex-shrink-0" />
                  <span className="hidden sm:inline">Document Library</span>
                </button>
              </nav>
            </div>

            {/* Modular Resource Sections (10 Authentic Modules) */}
            <div>
              <span className="font-mono text-[9px] text-[#5a626a] uppercase tracking-widest px-3 block mb-2 hidden sm:block">
                RESOURCE MODULES
              </span>
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab("tasks")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                    activeTab === "tasks" ? "bg-[#181c20] text-[#f0f2f5] font-bold" : "text-[#9ca3af] hover:text-[#f0f2f5]"
                  }`}
                >
                  <CheckSquare className="w-4 h-4 text-[#ff6432] flex-shrink-0" />
                  <span className="hidden sm:inline">Recruitment Tasks</span>
                </button>

                <button
                  onClick={() => setActiveTab("projects")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                    activeTab === "projects" ? "bg-[#181c20] text-[#f0f2f5] font-bold" : "text-[#9ca3af] hover:text-[#f0f2f5]"
                  }`}
                >
                  <Cpu className="w-4 h-4 text-[#10b981] flex-shrink-0" />
                  <span className="hidden sm:inline">Projects &amp; Builds</span>
                </button>

                <button
                  onClick={() => setActiveTab("competitions")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                    activeTab === "competitions" ? "bg-[#181c20] text-[#f0f2f5] font-bold" : "text-[#9ca3af] hover:text-[#f0f2f5]"
                  }`}
                >
                  <Trophy className="w-4 h-4 text-[#f59e0b] flex-shrink-0" />
                  <span className="hidden sm:inline">Competitions &amp; Records</span>
                </button>

                <button
                  onClick={() => setActiveTab("research")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                    activeTab === "research" ? "bg-[#181c20] text-[#f0f2f5] font-bold" : "text-[#9ca3af] hover:text-[#f0f2f5]"
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-[#a855f7] flex-shrink-0" />
                  <span className="hidden sm:inline">Research Library (SuperTac)</span>
                </button>

                <button
                  onClick={() => setActiveTab("electronics")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                    activeTab === "electronics" ? "bg-[#181c20] text-[#f0f2f5] font-bold" : "text-[#9ca3af] hover:text-[#f0f2f5]"
                  }`}
                >
                  <Code className="w-4 h-4 text-[#06b6d4] flex-shrink-0" />
                  <span className="hidden sm:inline">Electronics &amp; Firmware</span>
                </button>

                <button
                  onClick={() => setActiveTab("cad")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                    activeTab === "cad" ? "bg-[#181c20] text-[#f0f2f5] font-bold" : "text-[#9ca3af] hover:text-[#f0f2f5]"
                  }`}
                >
                  <Box className="w-4 h-4 text-[#f97316] flex-shrink-0" />
                  <span className="hidden sm:inline">Mechanical &amp; CAD</span>
                </button>

                <button
                  onClick={() => setActiveTab("procurement")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                    activeTab === "procurement" ? "bg-[#181c20] text-[#f0f2f5] font-bold" : "text-[#9ca3af] hover:text-[#f0f2f5]"
                  }`}
                >
                  <ShoppingCart className="w-4 h-4 text-[#ec4899] flex-shrink-0" />
                  <span className="hidden sm:inline">Finance &amp; Sourcing</span>
                </button>

                <button
                  onClick={() => setActiveTab("committee")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                    activeTab === "committee" ? "bg-[#181c20] text-[#f0f2f5] font-bold" : "text-[#9ca3af] hover:text-[#f0f2f5]"
                  }`}
                >
                  <Users className="w-4 h-4 text-[#6366f1] flex-shrink-0" />
                  <span className="hidden sm:inline">Governance &amp; Charter</span>
                </button>

                <button
                  onClick={() => setActiveTab("announcements")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                    activeTab === "announcements" ? "bg-[#181c20] text-[#f0f2f5] font-bold" : "text-[#9ca3af] hover:text-[#f0f2f5]"
                  }`}
                >
                  <Bell className="w-4 h-4 text-[#eab308] flex-shrink-0" />
                  <span className="hidden sm:inline">Announcements</span>
                </button>

                <button
                  onClick={() => setActiveTab("knowledge")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                    activeTab === "knowledge" ? "bg-[#181c20] text-[#f0f2f5] font-bold" : "text-[#9ca3af] hover:text-[#f0f2f5]"
                  }`}
                >
                  <HelpCircle className="w-4 h-4 text-[#14b8a6] flex-shrink-0" />
                  <span className="hidden sm:inline">Knowledge Base</span>
                </button>
              </nav>
            </div>

            {/* Admin Console & Application Reviewer Hub */}
            {(user.role === "student_coordinator" || user.role === "faculty_admin" || user.role === "application_reviewer") && (
              <div>
                <span className="font-mono text-[9px] text-[#ef4444] uppercase tracking-widest px-3 block mb-2 hidden sm:block">
                  INTAKE &amp; EVALUATION
                </span>
                <nav className="space-y-1">
                  <button
                    onClick={() => setActiveTab("candidate_eval")}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                      activeTab === "candidate_eval"
                        ? "bg-[#251b14] text-[#ff8c42] border border-[#ff8c42]/40 font-bold"
                        : "text-[#ff8c42]/80 hover:text-[#ff8c42] hover:bg-[#1a1410]"
                    }`}
                  >
                    <CheckSquare className="w-4 h-4 text-[#ff8c42] flex-shrink-0" />
                    <span className="hidden sm:inline">Applicant Reviewer Hub</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("admin")}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-xs transition-colors text-left ${
                      activeTab === "admin"
                        ? "bg-[#2d1214] text-[#f87171] border border-[#ef4444]/40 font-bold"
                        : "text-[#f87171]/80 hover:text-[#f87171] hover:bg-[#200f11]"
                    }`}
                  >
                    <ShieldAlert className="w-4 h-4 text-[#ef4444] flex-shrink-0" />
                    <span className="hidden sm:inline">Admin &amp; Audit Trail</span>
                  </button>
                </nav>
              </div>
            )}
          </div>

          {/* Quick Return to Public Site */}
          <div className="pt-4 border-t border-[#1c2227]">
            <Link
              href="/"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono text-[#9ca3af] hover:text-[#f0f2f5] hover:bg-[#121518] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#e05638]" />
              <span className="hidden sm:inline">Public Homepage</span>
            </Link>
          </div>
        </aside>

        {/* Workspace Content Pane */}
        <main className="flex-1 min-w-0 min-h-0 overflow-y-auto bg-[#080e10] p-4 sm:p-8 md:p-10">
          <div className="max-w-6xl mx-auto space-y-8">

            {/* ===============================================================
                TAB 1: OVERVIEW DASHBOARD
                =============================================================== */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Welcome Card */}
                <div className="bg-[#121518]/90 border border-[#2c3238] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-80 bg-gradient-to-l from-[#e05638]/10 to-transparent pointer-events-none" />
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-[#10b981]" />
                      <span className="font-mono text-xs text-[#9ca3af] uppercase tracking-wider">
                        SESSION AUTHENTICATED // ROOM B-321
                      </span>
                    </div>
                    <h2 className="font-heading font-black text-2xl sm:text-4xl text-[#f0f2f5] tracking-tight">
                      Welcome, {user.name}
                    </h2>
                    <p className="font-sans text-sm text-[#9ca3af] mt-1.5 max-w-xl">
                      {user.department} · {user.year} · Role: <span className="text-[#f0f2f5] font-semibold">{roleBadge.label}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setActiveTab("documents")}
                      className="px-4 py-2.5 rounded-lg bg-[#e05638] hover:bg-[#d0492c] text-white font-mono text-xs font-bold tracking-wider uppercase transition-colors flex items-center gap-2 shadow-lg shadow-[#e05638]/20"
                    >
                      <FolderOpen className="w-4 h-4" />
                      <span>ACCESS DOCUMENTS</span>
                    </button>
                    {(user.role === "domain_lead" || user.role === "student_coordinator" || user.role === "faculty_admin") && (
                      <button
                        onClick={() => setUploadDocModal(true)}
                        className="px-4 py-2.5 rounded-lg bg-[#181c20] hover:bg-[#20252b] border border-[#2c3238] text-[#f0f2f5] font-mono text-xs font-bold tracking-wider uppercase transition-colors flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4 text-[#e05638]" />
                        <span>UPLOAD REQUISITION</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* 4 Authentic Metric Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-[#121518] border border-[#22262a] rounded-xl p-5">
                    <span className="font-mono text-[10px] text-[#9ca3af] uppercase tracking-wider block mb-1">
                      INGESTED CLUB DOCS
                    </span>
                    <span className="font-mono font-bold text-3xl text-[#f0f2f5]">{documents.length}</span>
                    <span className="font-sans text-xs text-[#9ca3af] block mt-1">Archived in Repository</span>
                  </div>

                  <div className="bg-[#121518] border border-[#22262a] rounded-xl p-5">
                    <span className="font-mono text-[10px] text-[#9ca3af] uppercase tracking-wider block mb-1">
                      RECRUITMENT TRACKS
                    </span>
                    <span className="font-mono font-bold text-3xl text-[#ff6432]">{tasks.length} Domains</span>
                    <span className="font-sans text-xs text-[#9ca3af] block mt-1">Rolling Intake 2026</span>
                  </div>

                  <div className="bg-[#121518] border border-[#22262a] rounded-xl p-5">
                    <span className="font-mono text-[10px] text-[#9ca3af] uppercase tracking-wider block mb-1">
                      NATIONAL RECORDS
                    </span>
                    <span className="font-mono font-bold text-3xl text-[#f59e0b]">{competitions.length} Wins</span>
                    <span className="font-sans text-xs text-[#9ca3af] block mt-1">Collegiate Podiums</span>
                  </div>

                  <div className="bg-[#121518] border border-[#22262a] rounded-xl p-5">
                    <span className="font-mono text-[10px] text-[#9ca3af] uppercase tracking-wider block mb-1">
                      VERIFIED VENDORS
                    </span>
                    <span className="font-mono font-bold text-3xl text-[#38bdf8]">{suppliers.length} Suppliers</span>
                    <span className="font-sans text-xs text-[#9ca3af] block mt-1">Bachupally Proximity</span>
                  </div>
                </div>

                {/* Active Pinned Announcements */}
                <div className="bg-[#121518] border border-[#22262a] rounded-xl p-6">
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#22262a]">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-[#eab308]" />
                      <h3 className="font-heading font-bold text-lg text-[#f0f2f5]">Lab Announcements &amp; Updates</h3>
                    </div>
                    <span className="font-mono text-xs text-[#9ca3af]">OFFICIAL DISPATCH</span>
                  </div>

                  <div className="space-y-4">
                    {announcements.map((ann) => (
                      <div key={ann.id} className="p-4 rounded-lg bg-[#181c20] border border-[#2c3238] flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-heading font-semibold text-base text-[#f0f2f5]">{ann.title}</span>
                          <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[#e05638]/20 text-[#e05638] font-bold">
                            {ann.priority}
                          </span>
                        </div>
                        <p className="font-sans text-xs sm:text-sm text-[#9ca3af] leading-relaxed">{ann.content}</p>
                        <div className="flex items-center justify-between pt-2 mt-2 border-t border-[#22262a] font-mono text-[10px] text-[#5a626a]">
                          <span>DISPATCHED BY: {ann.author_name} ({ann.author_role})</span>
                          <span>{new Date(ann.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Launch Action Cards */}
                <div>
                  <h3 className="font-heading font-bold text-lg text-[#f0f2f5] mb-4">Core Operational Modules</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button
                      onClick={() => setActiveTab("projects")}
                      className="p-5 rounded-xl bg-[#121518] border border-[#22262a] hover:border-[#38bdf8] text-left transition-all group"
                    >
                      <Cpu className="w-6 h-6 text-[#38bdf8] mb-3 group-hover:scale-110 transition-transform" />
                      <h4 className="font-heading font-bold text-base text-[#f0f2f5] mb-1">AICTE 3D Printing BOM</h4>
                      <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                        Inspect the 4-DOF Robotic Arm fabrication requisition: ₹3,100 grant calculation, weights, and print hours.
                      </p>
                    </button>

                    <button
                      onClick={() => setActiveTab("research")}
                      className="p-5 rounded-xl bg-[#121518] border border-[#22262a] hover:border-[#a855f7] text-left transition-all group"
                    >
                      <BookOpen className="w-6 h-6 text-[#a855f7] mb-3 group-hover:scale-110 transition-transform" />
                      <h4 className="font-heading font-bold text-base text-[#f0f2f5] mb-1">SuperTac Research Paper</h4>
                      <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                        Multimodal artificial skin review: piezoresistive arrays, light-field modulation, and AI tactile models.
                      </p>
                    </button>

                    <button
                      onClick={() => setActiveTab("electronics")}
                      className="p-5 rounded-xl bg-[#121518] border border-[#22262a] hover:border-[#06b6d4] text-left transition-all group"
                    >
                      <Code className="w-6 h-6 text-[#06b6d4] mb-3 group-hover:scale-110 transition-transform" />
                      <h4 className="font-heading font-bold text-base text-[#f0f2f5] mb-1">Firmware Reference Codes</h4>
                      <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                        Standard Arduino &amp; ESP32 sketches: non-blocking LED GPIO control and Servo motor angular positioning.
                      </p>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 2: GLOBAL SEARCH
                =============================================================== */}
            {activeTab === "search" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                    Global Club Search
                  </h2>
                  <p className="font-sans text-sm text-[#9ca3af] mt-1">
                    Search across all authorized documents, recruitment challenges, project specifications, BOMs, and tournament records.
                  </p>
                </div>

                {/* Search Input Box */}
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter keywords (e.g. AICTE, SuperTac, Servo, Hardox, 4-DOF, Yukthi, Hiraa)..."
                    className="w-full bg-[#121518] border border-[#2c3238] focus:border-[#e05638] rounded-xl py-3.5 pl-11 pr-4 text-sm font-mono text-[#f0f2f5] placeholder-[#5a626a] outline-none transition-colors shadow-inner"
                  />
                  <Search className="w-5 h-5 text-[#9ca3af] absolute left-3.5 top-3.5" />
                </div>

                {/* Filter Chips */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-[#9ca3af] mr-2">MODULE FILTER:</span>
                  {[
                    { id: "all", label: "ALL RESULTS" },
                    { id: "documents", label: "DOCUMENTS" },
                    { id: "tasks", label: "RECRUITMENT" },
                    { id: "projects", label: "PROJECTS" },
                    { id: "competitions", label: "TOURNAMENTS" },
                    { id: "suppliers", label: "SOURCING" },
                  ].map((chip) => (
                    <button
                      key={chip.id}
                      onClick={() => setSearchFilterModule(chip.id)}
                      className={`px-3 py-1 rounded-full font-mono text-xs transition-colors border ${
                        searchFilterModule === chip.id
                          ? "bg-[#e05638] text-white border-[#e05638] font-bold"
                          : "bg-[#14181c] text-[#9ca3af] border-[#22262a] hover:text-[#f0f2f5]"
                      }`}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>

                {/* Search Results Display */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-[#9ca3af] pb-2 border-b border-[#22262a]">
                    <span>FOUND {filteredSearchResults.length} RESULT(S)</span>
                    <span>PERMISSIONS ENFORCED · NO UNAUTHORIZED LEAKS</span>
                  </div>

                  {filteredSearchResults.length === 0 ? (
                    <div className="py-16 text-center text-[#9ca3af] font-mono text-xs bg-[#121518]/50 border border-[#22262a] rounded-xl">
                      {searchQuery ? "No matching records found for this query." : "Type a query above to search the foundry repository."}
                    </div>
                  ) : (
                    filteredSearchResults.map((res) => (
                      <div
                        key={res.id}
                        onClick={() => {
                          if (res.module === "documents") {
                            const found = documents.find((d) => d.id === res.id);
                            if (found) setPreviewDoc(found);
                            else setActiveTab("documents");
                          } else if (res.module === "tasks") {
                            setActiveTab("tasks");
                          } else if (res.module === "projects") {
                            setActiveTab("projects");
                          } else if (res.module === "competitions") {
                            setActiveTab("competitions");
                          } else if (res.module === "suppliers") {
                            setActiveTab("procurement");
                          } else {
                            setActiveTab("announcements");
                          }
                        }}
                        className="p-4 rounded-xl bg-[#121518] hover:bg-[#181c20] border border-[#22262a] hover:border-[#3b424a] cursor-pointer transition-all flex items-start justify-between gap-4 group"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[#22262a] text-[#e05638] font-bold">
                              {res.module.toUpperCase()}
                            </span>
                            <h4 className="font-heading font-bold text-sm text-[#f0f2f5] group-hover:text-[#e05638] transition-colors">
                              {res.title}
                            </h4>
                          </div>
                          <p className="font-mono text-xs text-[#9ca3af]">{res.subtitle}</p>
                          <p className="font-sans text-xs text-[#9ca3af] leading-relaxed pt-1">{res.snippet}</p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#9ca3af] group-hover:text-[#f0f2f5] flex-shrink-0 mt-1 transition-colors" />
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 3: DOCUMENT LIBRARY
                =============================================================== */}
            {activeTab === "documents" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                      Foundry Document Library
                    </h2>
                    <p className="font-sans text-sm text-[#9ca3af] mt-1">
                      Authoritative repository of official club documents, requisitions, research papers, and competition records.
                    </p>
                  </div>

                  {(user.role === "domain_lead" || user.role === "student_coordinator" || user.role === "faculty_admin") && (
                    <button
                      onClick={() => setUploadDocModal(true)}
                      className="px-4 py-2 rounded-lg bg-[#e05638] hover:bg-[#d0492c] text-white font-mono text-xs font-bold tracking-wider uppercase transition-colors flex items-center gap-2 self-start sm:self-auto"
                    >
                      <Plus className="w-4 h-4" />
                      <span>UPLOAD NEW REQUISITION</span>
                    </button>
                  )}
                </div>

                {/* Documents Table */}
                <div className="w-full overflow-x-auto border border-[#22262a] rounded-xl bg-[#121518]">
                  <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                      <tr className="border-b border-[#22262a] text-[11px] font-mono text-[#9ca3af] uppercase tracking-wider bg-[#14181c]">
                        <th className="py-3 px-4">DOCUMENT / ASSET</th>
                        <th className="py-3 px-4">CATEGORY</th>
                        <th className="py-3 px-4">STATUS</th>
                        <th className="py-3 px-4">FILE SIZE</th>
                        <th className="py-3 px-4 text-right">ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#22262a] font-mono text-xs">
                      {documents.map((doc) => (
                        <tr key={doc.id} className="hover:bg-[#181c20] transition-colors">
                          <td className="py-4 px-4">
                            <div className="font-sans font-semibold text-sm text-[#f0f2f5]">{doc.title}</div>
                            <span className="text-[11px] text-[#9ca3af] block mt-0.5">{doc.file_name}</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-2.5 py-0.5 rounded bg-[#181c20] border border-[#2c3238] text-[10px] text-[#9ca3af] uppercase font-bold">
                              {doc.category}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              doc.status === "approved"
                                ? "bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/30"
                                : "bg-[#f59e0b]/15 text-[#f59e0b] border border-[#f59e0b]/30"
                            }`}>
                              {doc.status}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-[#9ca3af]">
                            {(doc.file_size / 1024).toFixed(1)} KB
                          </td>
                          <td className="py-4 px-4 text-right space-x-2">
                            <button
                              onClick={() => setPreviewDoc(doc)}
                              className="px-2.5 py-1.5 rounded bg-[#181c20] hover:bg-[#22262a] text-[#f0f2f5] border border-[#2c3238] text-[11px] inline-flex items-center gap-1.5 transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5 text-[#38bdf8]" />
                              <span>Preview</span>
                            </button>
                            <a
                              href={`/api/portal/documents/${doc.id}/download`}
                              download={doc.file_name}
                              className="px-2.5 py-1.5 rounded bg-[#e05638]/20 hover:bg-[#e05638]/40 text-[#ff8d51] border border-[#e05638]/40 text-[11px] inline-flex items-center gap-1.5 transition-colors font-bold"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Download</span>
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 4: RECRUITMENT TASKS (8 AUTHENTIC DOMAINS)
                =============================================================== */}
            {activeTab === "tasks" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                    AIRBOTS Recruitment Tasks
                  </h2>
                  <p className="font-sans text-sm text-[#9ca3af] mt-1">
                    Official domain-wise challenges from the AIRBOTS Recruitment Dossier. Complete your chosen track and submit deliverables directly to the lab coordinators.
                  </p>
                </div>

                {/* Task Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className="bg-[#121518] border border-[#22262a] rounded-xl p-6 flex flex-col justify-between hover:border-[#3b424a] transition-all"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-[#e05638] uppercase tracking-wider">
                            DOMAIN // {task.domain_name}
                          </span>
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#10b981]/15 text-[#10b981] font-bold">
                            ACTIVE
                          </span>
                        </div>

                        <h3 className="font-heading font-bold text-lg text-[#f0f2f5]">{task.title}</h3>
                        <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">{task.description}</p>

                        <div className="pt-2 border-t border-[#22262a]">
                          <span className="font-mono text-[10px] text-[#5a626a] uppercase tracking-wider block mb-1 font-semibold">
                            INSTRUCTIONS:
                          </span>
                          <pre className="font-sans text-xs text-[#9ca3af] whitespace-pre-line leading-relaxed">
                            {task.instructions}
                          </pre>
                        </div>

                        <div className="pt-2">
                          <span className="font-mono text-[10px] text-[#5a626a] uppercase tracking-wider block mb-1 font-semibold">
                            MANDATORY DELIVERABLES:
                          </span>
                          <ul className="list-disc list-inside text-xs text-[#f0f2f5] space-y-0.5">
                            {task.deliverables.map((del, idx) => (
                              <li key={idx} className="font-sans">{del}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-4 mt-6 border-t border-[#22262a] flex items-center justify-between gap-3">
                        <span className="font-mono text-[10px] text-[#5a626a]">EVALUATED BY CORE LEADS</span>
                        <button
                          onClick={() => setSubmitTaskModal(task)}
                          className="px-3.5 py-1.5 rounded-lg bg-[#e05638] hover:bg-[#d0492c] text-white font-mono text-xs font-bold tracking-wider uppercase transition-colors flex items-center gap-1.5"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>SUBMIT SOLUTION</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 5: PROJECTS & BUILDS (AICTE 4-DOF ROBOTIC ARM BOM)
                =============================================================== */}
            {activeTab === "projects" && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                    Engineering Projects &amp; Hardware Builds
                  </h2>
                  <p className="font-sans text-sm text-[#9ca3af] mt-1">
                    Active prototype builds, competition chassis, and official fabrication requisitions from Room B-321.
                  </p>
                </div>

                {/* Featured Project: AICTE IDEA Lab 4-DOF Robotic Arm */}
                <div className="bg-[#121518] border-2 border-[#ff6432]/40 rounded-2xl p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#22262a]">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ff6432]" />
                        <span className="font-mono text-xs text-[#ff8d51] uppercase tracking-wider font-bold">
                          AICTE IDEA LAB ADDITIVE PROTOTYPING REQUISITION
                        </span>
                      </div>
                      <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                        4-DOF Robotic Arm with Integrated Competition Gripper
                      </h3>
                      <p className="font-sans text-sm text-[#9ca3af] mt-1">
                        Designed for mobile chassis payload retrieval at IIT Bombay Techfest Zonals.
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end">
                      <span className="font-mono text-xs text-[#9ca3af]">REQUESTED GRANT</span>
                      <span className="font-mono font-black text-2xl text-[#f0f2f5]">₹3,100.00</span>
                      <span className="font-mono text-[10px] text-[#f59e0b] mt-0.5">STATUS: PROPOSAL SUBMITTED</span>
                    </div>
                  </div>

                  {/* Component Print Matrix Table */}
                  <div>
                    <h4 className="font-heading font-bold text-base text-[#f0f2f5] mb-3">
                      Component Fabrication Breakdown (AICTE IDEA Lab):
                    </h4>
                    <div className="w-full overflow-x-auto border border-[#22262a] rounded-lg">
                      <table className="w-full text-left border-collapse font-mono text-xs">
                        <thead>
                          <tr className="border-b border-[#22262a] bg-[#14181c] text-[#9ca3af] uppercase text-[10px]">
                            <th className="py-2.5 px-3">COMPONENT NAME</th>
                            <th className="py-2.5 px-3">PRINT TIME</th>
                            <th className="py-2.5 px-3">FILAMENT USED</th>
                            <th className="py-2.5 px-3">PURPOSE / ROLE</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#22262a]">
                          <tr>
                            <td className="py-2.5 px-3 font-semibold text-[#f0f2f5]">Top Base</td>
                            <td className="py-2.5 px-3">33 min 16 sec</td>
                            <td className="py-2.5 px-3">19.30 g</td>
                            <td className="py-2.5 px-3 text-[#9ca3af]">Structural arm interface mount</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 px-3 font-semibold text-[#f0f2f5]">Bottom Base</td>
                            <td className="py-2.5 px-3">38 min 51 sec</td>
                            <td className="py-2.5 px-3">24.10 g</td>
                            <td className="py-2.5 px-3 text-[#9ca3af]">Vehicle turntable platform</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 px-3 font-semibold text-[#f0f2f5]">Link 1</td>
                            <td className="py-2.5 px-3">1 hr 15 min</td>
                            <td className="py-2.5 px-3">58.96 g</td>
                            <td className="py-2.5 px-3 text-[#9ca3af]">Shoulder high-torque beam</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 px-3 font-semibold text-[#f0f2f5]">Ball Bearings</td>
                            <td className="py-2.5 px-3">12 min 46 sec</td>
                            <td className="py-2.5 px-3">0.96 g</td>
                            <td className="py-2.5 px-3 text-[#9ca3af]">Low-friction rotation guides</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 px-3 font-semibold text-[#f0f2f5]">Link 2 + Rotation Base</td>
                            <td className="py-2.5 px-3">3 hr 25 min</td>
                            <td className="py-2.5 px-3">133.27 g</td>
                            <td className="py-2.5 px-3 text-[#9ca3af]">Elbow pivot &amp; yaw bracket</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 px-3 font-semibold text-[#f0f2f5]">Competition Gripper</td>
                            <td className="py-2.5 px-3">1.34 hr (≈ 1h 20m)</td>
                            <td className="py-2.5 px-3">51.45 g</td>
                            <td className="py-2.5 px-3 text-[#9ca3af]">Payload grasping end-effector</td>
                          </tr>
                          <tr className="bg-[#181c20] font-bold text-[#f0f2f5]">
                            <td className="py-2.5 px-3">TOTAL REQUIREMENT</td>
                            <td className="py-2.5 px-3 text-[#ff6432]">7.4214 hr (≈ 7h 25m)</td>
                            <td className="py-2.5 px-3 text-[#ff6432]">288.04 grams</td>
                            <td className="py-2.5 px-3 text-[#10b981]">Complete 4-DOF Assembly</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Financial Breakdown Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl bg-[#0a0d0f] border border-[#22262a] font-mono text-xs">
                    <div>
                      <span className="text-[#9ca3af] block text-[10px]">FILAMENT (₹4/g):</span>
                      <span className="font-bold text-[#f0f2f5]">₹1,152.16</span>
                      <span className="text-[10px] text-[#5a626a] block">288.04 g filament</span>
                    </div>
                    <div>
                      <span className="text-[#9ca3af] block text-[10px]">3D PRINTING (₹150/hr):</span>
                      <span className="font-bold text-[#f0f2f5]">₹1,113.21</span>
                      <span className="text-[10px] text-[#5a626a] block">7.4214 hours runtime</span>
                    </div>
                    <div>
                      <span className="text-[#9ca3af] block text-[10px]">GST @ 18%:</span>
                      <span className="font-bold text-[#f0f2f5]">₹407.77</span>
                      <span className="text-[10px] text-[#5a626a] block">Calculated Total: ₹2,673.14</span>
                    </div>
                    <div>
                      <span className="text-[#9ca3af] block text-[10px]">REPRINT CONTINGENCY:</span>
                      <span className="font-bold text-[#f59e0b]">₹426.86</span>
                      <span className="text-[10px] text-[#5a626a] block">Final Grant: ₹3,100.00</span>
                    </div>
                  </div>
                </div>

                {/* Other Fleet Projects */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {projects.filter((p) => p.id !== "PROJ-AICTE-ARM").map((proj) => (
                    <div key={proj.id} className="bg-[#121518] border border-[#22262a] rounded-xl p-6 flex flex-col justify-between">
                      <div>
                        <span className="font-mono text-[10px] text-[#e05638] uppercase font-bold tracking-wider block mb-1">
                          {proj.division}
                        </span>
                        <h4 className="font-heading font-bold text-lg text-[#f0f2f5] mb-1">{proj.title}</h4>
                        <span className="font-mono text-xs text-[#9ca3af] block mb-3">{proj.subtitle}</span>
                        <p className="font-sans text-xs text-[#9ca3af] leading-relaxed mb-4">{proj.summary}</p>
                        
                        <div className="space-y-1 pt-3 border-t border-[#22262a] font-mono text-[11px]">
                          {Object.entries(proj.specs).slice(0, 3).map(([key, val]) => (
                            <div key={key} className="flex justify-between text-[#9ca3af]">
                              <span>{key}:</span>
                              <span className="text-[#f0f2f5] font-semibold">{val}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#22262a] flex items-center justify-between text-xs font-mono">
                        <span className="text-[#10b981] font-semibold">{proj.status.toUpperCase()}</span>
                        <Link href="/arsenal" className="text-[#e05638] hover:underline flex items-center gap-1">
                          <span>CAD SPEC</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 6: COMPETITIONS & TOURNAMENT RECORDS (27 RECORDS)
                =============================================================== */}
            {activeTab === "competitions" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                    National Tournament Ledger (27 Records)
                  </h2>
                  <p className="font-sans text-sm text-[#9ca3af] mt-1">
                    Authentic records of hackathon championships, collegiate robot races, and research showcases compiled from the official club ledger.
                  </p>
                </div>

                <div className="w-full overflow-x-auto border border-[#22262a] rounded-xl bg-[#121518]">
                  <table className="w-full text-left border-collapse min-w-[760px] font-mono text-xs">
                    <thead>
                      <tr className="border-b border-[#22262a] bg-[#14181c] text-[#9ca3af] uppercase text-[10px]">
                        <th className="py-3 px-4">COMPETITION NAME</th>
                        <th className="py-3 px-4">DATE &amp; YEAR</th>
                        <th className="py-3 px-4">VENUE / ORGANIZER</th>
                        <th className="py-3 px-4">CATEGORY</th>
                        <th className="py-3 px-4 text-right">OUTCOME / PLACEMENT</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#22262a]">
                      {competitions.map((c) => (
                        <tr key={c.id} className="hover:bg-[#181c20] transition-colors">
                          <td className="py-3 px-4">
                            <span className="font-sans font-semibold text-sm text-[#f0f2f5]">{c.name}</span>
                          </td>
                          <td className="py-3 px-4 text-[#9ca3af]">{c.date}</td>
                          <td className="py-3 px-4 text-[#9ca3af]">
                            <span>{c.venue}</span>
                            <span className="block text-[10px] text-[#5a626a]">{c.organizer}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded bg-[#181c20] border border-[#2c3238] text-[10px] uppercase text-[#9ca3af]">
                              {c.category}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <span className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase inline-block ${
                              c.placement_type === "first"
                                ? "bg-[#f59e0b]/20 text-[#fbbf24] border border-[#f59e0b]/40"
                                : c.placement_type === "second"
                                ? "bg-[#38bdf8]/20 text-[#38bdf8] border border-[#38bdf8]/40"
                                : "bg-[#181c20] text-[#9ca3af] border border-[#2c3238]"
                            }`}>
                              {c.result}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 7: RESEARCH LIBRARY (SUPERTAC ARTIFICIAL SKIN)
                =============================================================== */}
            {activeTab === "research" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                    Robotics Research Library
                  </h2>
                  <p className="font-sans text-sm text-[#9ca3af] mt-1">
                    Peer technical analyses and research publications authored and reviewed by AIRBOTS members.
                  </p>
                </div>

                <div className="bg-[#121518] border border-[#2c3238] rounded-2xl p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#22262a]">
                    <div>
                      <span className="font-mono text-xs text-[#a855f7] uppercase font-bold tracking-wider block mb-2">
                        PEER REVIEWED RESEARCH SURVEY · JANUARY 2026
                      </span>
                      <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                        Artificial Skin in Robotics: Enabling Robots to Perceive the World Through Touch
                      </h3>
                      <p className="font-sans text-sm text-[#9ca3af] mt-1">
                        Multimodal Sensory Networks &amp; The SuperTac Tactile Sensor Paradigm
                      </p>
                    </div>

                    <a
                      href="/api/portal/documents/DOC-2026-007/download"
                      className="px-4 py-2 rounded-lg bg-[#a855f7] hover:bg-[#9333ea] text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 self-start sm:self-auto"
                    >
                      <Download className="w-4 h-4" />
                      <span>DOWNLOAD ORIGINAL PAPER</span>
                    </a>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-sans leading-relaxed text-[#9ca3af]">
                    <div className="space-y-3">
                      <h4 className="font-heading font-bold text-sm text-[#f0f2f5]">1. Introduction &amp; The Touch Bottleneck</h4>
                      <p>
                        While computer vision allows robots to identify and track objects in 3D space, vision alone cannot quantify physical contact dynamics—such as shear forces, slip detection, compliance, and thermal conduction. Artificial skin provides robots with high-density tactile perception necessary for delicate manipulation.
                      </p>
                      <h4 className="font-heading font-bold text-sm text-[#f0f2f5] pt-2">2. Sensory Network Modalities</h4>
                      <ul className="list-disc list-inside space-y-1">
                        <li><strong className="text-[#f0f2f5]">Piezoresistive:</strong> Squeezing modifies resistance matrices to map static contact pressures.</li>
                        <li><strong className="text-[#f0f2f5]">Piezoelectric:</strong> Generates dynamic charges to detect high-frequency micro-vibrations and slippage.</li>
                        <li><strong className="text-[#f0f2f5]">Capacitive:</strong> Measures distance and normal forces with ultra-high sensitivity.</li>
                        <li><strong className="text-[#f0f2f5]">Hydrogel/Ionic:</strong> Conductive fluid channels enabling flexible, stretchable tactile mapping.</li>
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-heading font-bold text-sm text-[#f0f2f5]">3. SuperTac Architecture</h4>
                      <p>
                        Introduced in January 2026, <strong className="text-[#f0f2f5]">SuperTac (Superior Tactile Sensor)</strong> is a biomimetic multimodal electronic skin just <strong className="text-[#f0f2f5]">1 millimeter thick</strong>. It combines multi-layer polymer matrices with light-field modulation inspired by avian multispectral optics and human mechanoreceptors.
                      </p>
                      <h4 className="font-heading font-bold text-sm text-[#f0f2f5] pt-2">4. AI Tactile Language Models</h4>
                      <p>
                        Rather than treating touch as raw analog ADC levels, SuperTac interfaces directly with multimodal tactile transformers to output spatial semantics like <code className="text-[#e05638] bg-[#181c20] px-1 py-0.5 rounded">&quot;slipping&quot;</code>, <code className="text-[#e05638] bg-[#181c20] px-1 py-0.5 rounded">&quot;rough&quot;</code>, or <code className="text-[#e05638] bg-[#181c20] px-1 py-0.5 rounded">&quot;hot&quot;</code> in real time.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 8: ELECTRONICS & FIRMWARE (ARDUINO CODES)
                =============================================================== */}
            {activeTab === "electronics" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                    Electronics &amp; Embedded Firmware Reference
                  </h2>
                  <p className="font-sans text-sm text-[#9ca3af] mt-1">
                    Standard verified code routines extracted from the AIRBOTS Firmware Repository (Codes.docx) for rapid member prototyping.
                  </p>
                </div>

                {/* Code Block 1: Blink an LED */}
                <div className="bg-[#121518] border border-[#22262a] rounded-xl overflow-hidden">
                  <div className="p-4 bg-[#14181c] border-b border-[#22262a] flex items-center justify-between">
                    <div>
                      <h3 className="font-heading font-bold text-base text-[#f0f2f5]">01 · Blink an LED in Arduino IDE</h3>
                      <span className="font-mono text-xs text-[#9ca3af]">Basic GPIO Output Modulation (Codes.docx)</span>
                    </div>
                    <button
                      onClick={() => copyCode(`void setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(LED_BUILTIN, HIGH);\n  delay(1000);\n\n  digitalWrite(LED_BUILTIN, LOW);\n  delay(1000);\n}`, "blink")}
                      className="px-3 py-1.5 rounded bg-[#181c20] hover:bg-[#252b31] border border-[#2c3238] text-xs font-mono text-[#f0f2f5] flex items-center gap-1.5 transition-colors"
                    >
                      {copiedCodeId === "blink" ? <Check className="w-3.5 h-3.5 text-[#10b981]" /> : <Copy className="w-3.5 h-3.5 text-[#9ca3af]" />}
                      <span>{copiedCodeId === "blink" ? "COPIED" : "COPY CODE"}</span>
                    </button>
                  </div>
                  <pre className="p-5 font-mono text-xs text-[#38bdf8] bg-[#0c1013] overflow-x-auto leading-relaxed">
{`void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  delay(1000); // 1000 milliseconds = 1 second

  digitalWrite(LED_BUILTIN, LOW);
  delay(1000);
}`}
                  </pre>
                </div>

                {/* Code Block 2: Controlling Servo Motor */}
                <div className="bg-[#121518] border border-[#22262a] rounded-xl overflow-hidden">
                  <div className="p-4 bg-[#14181c] border-b border-[#22262a] flex items-center justify-between">
                    <div>
                      <h3 className="font-heading font-bold text-base text-[#f0f2f5]">02 · Controlling Servo Motor with Servo.h</h3>
                      <span className="font-mono text-xs text-[#9ca3af]">Angular Sweep &amp; PWM Actuation (Codes.docx)</span>
                    </div>
                    <button
                      onClick={() => copyCode(`#include <Servo.h>\nServo myServo;\nvoid setup() {\n  myServo.attach(pin_port_number);\n}\nvoid loop() {\n  myServo.write(angle_0_90_or_180);\n  delay(1000);\n}`, "servo")}
                      className="px-3 py-1.5 rounded bg-[#181c20] hover:bg-[#252b31] border border-[#2c3238] text-xs font-mono text-[#f0f2f5] flex items-center gap-1.5 transition-colors"
                    >
                      {copiedCodeId === "servo" ? <Check className="w-3.5 h-3.5 text-[#10b981]" /> : <Copy className="w-3.5 h-3.5 text-[#9ca3af]" />}
                      <span>{copiedCodeId === "servo" ? "COPIED" : "COPY CODE"}</span>
                    </button>
                  </div>
                  <pre className="p-5 font-mono text-xs text-[#e05638] bg-[#0c1013] overflow-x-auto leading-relaxed">
{`#include <Servo.h>

Servo myServo;

void setup() {
  // Attach signal line to specific PWM GPIO pin
  myServo.attach(9); // replace with target pin port number
}

void loop() {
  // Command target rotation angle (0 deg, 90 deg, or 180 deg)
  myServo.write(90);
  delay(1000);

  myServo.write(180);
  delay(1000);

  myServo.write(0);
  delay(1000);
}`}
                  </pre>
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 9: MECHANICAL & CAD
                =============================================================== */}
            {activeTab === "cad" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                    Mechanical Design &amp; CAD Prototyping
                  </h2>
                  <p className="font-sans text-sm text-[#9ca3af] mt-1">
                    Standards for SolidWorks / Fusion 360 models, planetary gear meshing tolerances, and AICTE IDEA Lab 3D printer parameters.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[#121518] border border-[#22262a] rounded-xl p-6 space-y-4">
                    <h3 className="font-heading font-bold text-lg text-[#f0f2f5]">AICTE IDEA Lab 3D Printing Norms</h3>
                    <div className="space-y-2 font-mono text-xs">
                      <div className="flex justify-between py-1 border-b border-[#22262a]">
                        <span className="text-[#9ca3af]">Filament Rate:</span>
                        <span className="font-bold text-[#f0f2f5]">₹4.00 per gram</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#22262a]">
                        <span className="text-[#9ca3af]">Machine Runtime:</span>
                        <span className="font-bold text-[#f0f2f5]">₹150.00 per hour</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#22262a]">
                        <span className="text-[#9ca3af]">Institutional Tax:</span>
                        <span className="font-bold text-[#f0f2f5]">18% GST Applicable</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#22262a]">
                        <span className="text-[#9ca3af]">Infill Recommendation:</span>
                        <span className="font-bold text-[#f0f2f5]">35% Gyroid for structural brackets</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#121518] border border-[#22262a] rounded-xl p-6 space-y-4">
                    <h3 className="font-heading font-bold text-lg text-[#f0f2f5]">Chassis &amp; Planetary CAD Guidelines</h3>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      All CAD models submitted for competition validation must adhere to ISO metric fastener clearances (M2, M3, M4) with 0.3mm diametral allowance for FDM additive printing shrinkage.
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/arsenal"
                        className="px-4 py-2 rounded bg-[#181c20] hover:bg-[#252b31] border border-[#2c3238] font-mono text-xs text-[#f0f2f5] inline-flex items-center gap-2 transition-colors"
                      >
                        <Box className="w-4 h-4 text-[#e05638]" />
                        <span>VIEW VECTOR CAD SCHEMATICS IN ARSENAL</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 10: FINANCE & SOURCING (VERIFIED LOCAL SUPPLIERS)
                =============================================================== */}
            {activeTab === "procurement" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                    Local Hardware Suppliers &amp; Procurement Directory
                  </h2>
                  <p className="font-sans text-sm text-[#9ca3af] mt-1">
                    Verified suppliers evaluated for transit proximity to VNRVJIET Bachupally campus, catalog reliability, and competition part availability.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {suppliers.map((s) => (
                    <div key={s.id} className="bg-[#121518] border border-[#22262a] rounded-xl p-5 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className={`font-mono text-[9px] px-2 py-0.5 rounded font-bold uppercase ${
                            s.priority_tier === 1 ? "bg-[#e05638]/20 text-[#e05638] border border-[#e05638]/40" : "bg-[#22262a] text-[#9ca3af]"
                          }`}>
                            {s.priority_label}
                          </span>
                        </div>

                        <h3 className="font-heading font-bold text-lg text-[#f0f2f5]">{s.name}</h3>
                        <div className="flex items-center gap-1.5 text-xs text-[#9ca3af] font-mono">
                          <MapPin className="w-3.5 h-3.5 text-[#38bdf8]" />
                          <span>{s.location}</span>
                        </div>

                        <p className="font-sans text-xs text-[#9ca3af] leading-relaxed pt-1">
                          <strong className="text-[#f0f2f5]">Catalog:</strong> {s.useful_for}
                        </p>

                        <p className="font-sans text-xs text-[#5a626a] italic">
                          &quot;{s.rationale}&quot;
                        </p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-[#22262a] flex items-center justify-between font-mono text-xs">
                        <span className="text-[#5a626a]">VERIFIED CONTACT:</span>
                        <span className="text-[#10b981] font-semibold">{s.phone}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 11: COMMITTEE & ADMINISTRATION
                =============================================================== */}
            {activeTab === "committee" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                    Governance &amp; Core Committee (2026–27)
                  </h2>
                  <p className="font-sans text-sm text-[#9ca3af] mt-1">
                    Official ratification and student leadership governance for AIRBOTS VNRVJIET.
                  </p>
                </div>

                <div className="bg-[#121518] border border-[#2c3238] rounded-xl p-6 sm:p-8 space-y-6">
                  <div className="pb-4 border-b border-[#22262a]">
                    <span className="font-mono text-xs text-[#6366f1] uppercase font-bold tracking-wider block mb-1">
                      OFFICIAL MEMORANDUM // EST. 2025
                    </span>
                    <h3 className="font-heading font-bold text-xl text-[#f0f2f5]">
                      Proposal for Approval of the Core Committee (2026–27)
                    </h3>
                    <p className="font-sans text-xs text-[#9ca3af] mt-1">
                      Addressed to Dr. T. Srinivasa Rao (Dean Student Progression) by Dr. Senthil Kumar Selvaraj (Faculty Coordinator).
                    </p>
                  </div>

                  <p className="font-sans text-xs sm:text-sm text-[#9ca3af] leading-relaxed">
                    &quot;With the club&apos;s activities expanding across national robotics competitions, technical workshops, and rapid prototyping in Room B-321, a dedicated student body is required to ensure continuity, accountability, and effective coordination. After due deliberation, the following students lead the club as its Core Committee for 2026–27:&quot;
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-[#181c20] border border-[#2c3238] space-y-2">
                      <span className="font-mono text-xs text-[#ff6432] font-bold block uppercase">LEAD STUDENT COORDINATOR</span>
                      <h4 className="font-heading font-bold text-base text-[#f0f2f5]">K. Ritheesh Dath</h4>
                      <p className="font-mono text-xs text-[#9ca3af]">4th Year · Dept. of Electronics &amp; Instrumentation Engineering</p>
                      <div className="pt-2 border-t border-[#22262a] font-mono text-[11px] text-[#5a626a] flex justify-between">
                        <span>ROLL: 23071A1039</span>
                        <span>PHONE: {user.role === "student_coordinator" || user.role === "faculty_admin" ? "+91 96424 09450" : "[RESTRICTED]"}</span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#181c20] border border-[#2c3238] space-y-2">
                      <span className="font-mono text-xs text-[#fbbf24] font-bold block uppercase">CORE COMMITTEE &amp; SYSTEMS ARCHITECT</span>
                      <h4 className="font-heading font-bold text-base text-[#f0f2f5]">Y. Yashashree</h4>
                      <p className="font-mono text-xs text-[#9ca3af]">2nd Year · Robotics &amp; Artificial Intelligence (RAI)</p>
                      <div className="pt-2 border-t border-[#22262a] font-mono text-[11px] text-[#5a626a] flex justify-between">
                        <span>ROLL: 25071A3963</span>
                        <span>PHONE: {user.role === "student_coordinator" || user.role === "faculty_admin" ? "+91 90630 78209" : "[RESTRICTED]"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 12: ANNOUNCEMENTS
                =============================================================== */}
            {activeTab === "announcements" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                    Announcements &amp; Broadcasts
                  </h2>
                  <p className="font-sans text-sm text-[#9ca3af] mt-1">
                    Official dispatch from Faculty Mentors and Student Coordinators.
                  </p>
                </div>

                <div className="space-y-4">
                  {announcements.map((ann) => (
                    <div key={ann.id} className="p-6 rounded-xl bg-[#121518] border border-[#22262a] space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bell className="w-4 h-4 text-[#eab308]" />
                          <h3 className="font-heading font-bold text-lg text-[#f0f2f5]">{ann.title}</h3>
                        </div>
                        <span className="font-mono text-xs uppercase px-2.5 py-0.5 rounded bg-[#e05638]/20 text-[#e05638] font-bold">
                          {ann.priority}
                        </span>
                      </div>
                      <p className="font-sans text-sm text-[#9ca3af] leading-relaxed">{ann.content}</p>
                      <div className="pt-3 border-t border-[#22262a] flex items-center justify-between font-mono text-xs text-[#5a626a]">
                        <span>DISPATCHED BY: {ann.author_name} ({ann.author_role})</span>
                        <span>{new Date(ann.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 13: KNOWLEDGE BASE
                =============================================================== */}
            {activeTab === "knowledge" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5]">
                    Foundry Knowledge Base &amp; Lab Guidelines
                  </h2>
                  <p className="font-sans text-sm text-[#9ca3af] mt-1">
                    Operational protocols and safety charters for Room B-321 at VNRVJIET.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-xl bg-[#121518] border border-[#22262a] space-y-3">
                    <h3 className="font-heading font-bold text-base text-[#f0f2f5]">Room B-321 Access Charter</h3>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      Access is granted to active members with verified safety orientation. Workbenches must be cleared of solder flux, swarf, and wire clippings after daily testing.
                    </p>
                  </div>

                  <div className="p-6 rounded-xl bg-[#121518] border border-[#22262a] space-y-3">
                    <h3 className="font-heading font-bold text-base text-[#f0f2f5]">LiPo Battery Fire Safety</h3>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      All 3S, 4S, and 6S lithium polymer packs must be charged exclusively inside ballistic fire-retardant containment sleeves under active supervision.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 13.5: APPLICANT REVIEWER HUB (Cadre Intake Evaluation)
                =============================================================== */}
            {activeTab === "candidate_eval" && (user.role === "student_coordinator" || user.role === "faculty_admin" || user.role === "application_reviewer") && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#22262a]">
                  <div>
                    <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#ff8c42]">
                      Cadre Applicant Reviewer Terminal
                    </h2>
                    <p className="font-sans text-sm text-[#9ca3af] mt-1">
                      Evaluate candidates, inspect submitted screening trials, and assign progression stages.
                    </p>
                  </div>
                  <span className="font-mono text-xs px-3 py-1.5 bg-[#ff8c42]/10 text-[#ff8c42] border border-[#ff8c42]/30 rounded">
                    INTAKE STATUS: CONCLUDED
                  </span>
                </div>

                {/* Candidate Applications Table */}
                <div className="bg-[#121518] border border-[#22262a] rounded-xl p-6 space-y-4">
                  <h3 className="font-heading font-bold text-lg text-[#f0f2f5]">Active Applicant Dossiers</h3>
                  <div className="w-full overflow-x-auto">
                    <table className="w-full text-left font-mono text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-[#22262a] text-[#9ca3af] text-[10px] uppercase">
                          <th className="py-2.5 px-3">CANDIDATE</th>
                          <th className="py-2.5 px-3">DIVISION &amp; BRANCH</th>
                          <th className="py-2.5 px-3">STATUS</th>
                          <th className="py-2.5 px-3">SUBMITTED TRIAL</th>
                          <th className="py-2.5 px-3 text-right">EVALUATION</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#22262a]">
                        <tr className="hover:bg-[#181c20]">
                          <td className="py-3 px-3">
                            <span className="font-bold text-[#f0f2f5] block">Rohit Kulkarni</span>
                            <span className="text-[10px] text-[#6b7280]">rohit.k@example.com</span>
                          </td>
                          <td className="py-3 px-3">
                            <span className="text-[#38bdf8] block">Autonomous Systems</span>
                            <span className="text-[10px] text-[#9ca3af]">ECE (22071A04G1)</span>
                          </td>
                          <td className="py-3 px-3">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20">
                              TASK_ASSIGNED
                            </span>
                          </td>
                          <td className="py-3 px-3">
                            <a
                              href="https://github.com/rohitk-robotics/ekf-slam-gazebo"
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#e05638] hover:underline flex items-center gap-1 text-[11px]"
                            >
                              <span>Inspect Repo</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              onClick={() => alert("Marked Rohit Kulkarni as SHORTLISTED for interview.")}
                              className="px-2.5 py-1 bg-[#10b981]/20 hover:bg-[#10b981]/30 text-[#10b981] rounded text-[10px] uppercase font-bold"
                            >
                              Shortlist
                            </button>
                          </td>
                        </tr>

                        <tr className="hover:bg-[#181c20]">
                          <td className="py-3 px-3">
                            <span className="font-bold text-[#f0f2f5] block">Pooja Reddy</span>
                            <span className="text-[10px] text-[#6b7280]">pooja.reddy@example.com</span>
                          </td>
                          <td className="py-3 px-3">
                            <span className="text-[#f59e0b] block">Combat Robotics</span>
                            <span className="text-[10px] text-[#9ca3af]">Mech (23071A05B4)</span>
                          </td>
                          <td className="py-3 px-3">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/20">
                              UNDER_REVIEW
                            </span>
                          </td>
                          <td className="py-3 px-3 text-[#6b7280] text-[11px]">
                            Pending Candidate Upload
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              onClick={() => alert("Reminder ping dispatched to candidate email.")}
                              className="px-2.5 py-1 bg-[#131619] hover:bg-[#1a1e22] text-[#9ca3af] border border-[#2c3238] rounded text-[10px] uppercase font-bold"
                            >
                              Send Ping
                            </button>
                          </td>
                        </tr>

                        <tr className="hover:bg-[#181c20]">
                          <td className="py-3 px-3">
                            <span className="font-bold text-[#f0f2f5] block">Varun Teja</span>
                            <span className="text-[10px] text-[#6b7280]">varun.t@example.com</span>
                          </td>
                          <td className="py-3 px-3">
                            <span className="text-[#a855f7] block">Aerospace Drones</span>
                            <span className="text-[10px] text-[#9ca3af]">Aero (22071A12A2)</span>
                          </td>
                          <td className="py-3 px-3">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/20">
                              ACCEPTED
                            </span>
                          </td>
                          <td className="py-3 px-3">
                            <a
                              href="https://github.com/varun-aero/mh60-polar-verification"
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#e05638] hover:underline flex items-center gap-1 text-[11px]"
                            >
                              <span>Score: 95/100</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </td>
                          <td className="py-3 px-3 text-right">
                            <span className="text-[#10b981] font-bold text-[10px] uppercase">
                              Inducted
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ===============================================================
                TAB 14: ADMIN & AUDIT TRAIL
                =============================================================== */}
            {activeTab === "admin" && (user.role === "student_coordinator" || user.role === "faculty_admin") && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#ef4444]">
                    Foundry Administration &amp; Security Audit
                  </h2>
                  <p className="font-sans text-sm text-[#9ca3af] mt-1">
                    Audit logs, user permissions management, and privileged administrative operations.
                  </p>
                </div>

                {/* Member Roster & Role Management */}
                <div className="bg-[#121518] border border-[#22262a] rounded-xl p-6 space-y-4">
                  <h3 className="font-heading font-bold text-lg text-[#f0f2f5]">Member Clearance &amp; Role Management</h3>
                  <div className="w-full overflow-x-auto">
                    <table className="w-full text-left font-mono text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-[#22262a] text-[#9ca3af] text-[10px] uppercase">
                          <th className="py-2.5 px-3">NAME &amp; USERNAME</th>
                          <th className="py-2.5 px-3">DEPARTMENT</th>
                          <th className="py-2.5 px-3">CURRENT ROLE</th>
                          {user.role === "faculty_admin" && <th className="py-2.5 px-3 text-right">ACTION</th>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#22262a]">
                        {usersList.map((u) => (
                          <tr key={u.id} className="hover:bg-[#181c20]">
                            <td className="py-3 px-3">
                              <span className="font-sans font-semibold text-[#f0f2f5]">{u.name}</span>
                              <span className="block text-[10px] text-[#5a626a]">{u.username}</span>
                            </td>
                            <td className="py-3 px-3 text-[#9ca3af]">{u.department}</td>
                            <td className="py-3 px-3">
                              <span className="font-bold text-[#e05638] uppercase">{u.role}</span>
                            </td>
                            {user.role === "faculty_admin" && (
                              <td className="py-3 px-3 text-right">
                                <select
                                  value={u.role}
                                  onChange={async (e) => {
                                    const newR = e.target.value as UserRole;
                                    await fetch("/api/portal/admin/users", {
                                      method: "PATCH",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({ userId: u.id, role: newR }),
                                    });
                                    loadPortalData();
                                  }}
                                  className="bg-[#181c20] border border-[#2c3238] rounded px-2 py-1 text-[10px] text-[#f0f2f5] font-mono outline-none"
                                >
                                  <option value="member">member</option>
                                  <option value="domain_lead">domain_lead</option>
                                  <option value="student_coordinator">student_coordinator</option>
                                  <option value="faculty_admin">faculty_admin</option>
                                </select>
                              </td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Audit Trail Log */}
                <div className="bg-[#121518] border border-[#22262a] rounded-xl p-6 space-y-4">
                  <h3 className="font-heading font-bold text-lg text-[#f0f2f5]">System Security Audit Trail</h3>
                  <div className="space-y-2">
                    {auditLogs.map((log) => (
                      <div key={log.id} className="p-3 rounded-lg bg-[#0a0d0f] border border-[#22262a] font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="space-y-0.5">
                          <span className="text-[#e05638] font-bold mr-2">[{log.action}]</span>
                          <span className="text-[#f0f2f5]">{log.details}</span>
                        </div>
                        <div className="text-[10px] text-[#5a626a] flex-shrink-0">
                          <span>{log.actor_name} · {new Date(log.timestamp).toLocaleTimeString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>

      {/* =====================================================================
          DOCUMENT PREVIEW MODAL
          ===================================================================== */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121518] border border-[#2c3238] rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-5 bg-[#14181c] border-b border-[#22262a] flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase text-[#e05638] font-bold tracking-wider">
                  FOUNDRY DOCUMENT PREVIEW // {previewDoc.category.toUpperCase()}
                </span>
                <h3 className="font-heading font-bold text-lg text-[#f0f2f5]">{previewDoc.title}</h3>
              </div>
              <button
                onClick={() => setPreviewDoc(null)}
                className="p-1.5 rounded-lg bg-[#181c20] hover:bg-[#252b31] text-[#9ca3af] hover:text-[#f0f2f5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 flex-1 font-sans text-sm text-[#9ca3af] leading-relaxed">
              <div className="p-4 rounded-xl bg-[#0a0d0f] border border-[#22262a] space-y-1 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-[#5a626a]">FILE ASSET:</span>
                  <span className="text-[#f0f2f5]">{previewDoc.file_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5a626a]">SIZE:</span>
                  <span className="text-[#f0f2f5]">{(previewDoc.file_size / 1024).toFixed(1)} KB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5a626a]">MINIMUM CLEARANCE:</span>
                  <span className="text-[#e05638] uppercase font-bold">{previewDoc.min_role}</span>
                </div>
              </div>

              <div>
                <h4 className="font-heading font-bold text-sm text-[#f0f2f5] mb-1">Description:</h4>
                <p>{previewDoc.description}</p>
              </div>

              <div>
                <h4 className="font-heading font-bold text-sm text-[#f0f2f5] mb-1">Extracted Source Text:</h4>
                <pre className="p-4 rounded-xl bg-[#0a0d0f] border border-[#22262a] font-mono text-xs text-[#9ca3af] whitespace-pre-wrap max-h-60 overflow-y-auto leading-relaxed">
                  {previewDoc.extracted_text}
                </pre>
              </div>
            </div>

            <div className="p-4 bg-[#14181c] border-t border-[#22262a] flex items-center justify-between">
              <span className="font-mono text-xs text-[#5a626a]">PRESERVED IN /assets/docs/originals/</span>
              <a
                href={`/api/portal/documents/${previewDoc.id}/download`}
                download={previewDoc.file_name}
                className="px-4 py-2 rounded-lg bg-[#e05638] hover:bg-[#d0492c] text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD FILE</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ===============================================================
          TASK SUBMISSION MODAL
          =============================================================== */}
      {submitTaskModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121518] border border-[#2c3238] rounded-2xl max-w-xl w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#22262a]">
              <div>
                <span className="font-mono text-[10px] text-[#e05638] font-bold uppercase tracking-wider">
                  SUBMIT TASK DELIVERABLE // {submitTaskModal.domain_name}
                </span>
                <h3 className="font-heading font-bold text-lg text-[#f0f2f5]">{submitTaskModal.title}</h3>
              </div>
              <button
                onClick={() => setSubmitTaskModal(null)}
                className="p-1 rounded text-[#9ca3af] hover:text-[#f0f2f5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submissionSuccess ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-[#10b981] mx-auto animate-bounce" />
                <h4 className="font-heading font-bold text-lg text-[#f0f2f5]">Solution Submitted Successfully!</h4>
                <p className="font-sans text-xs text-[#9ca3af]">Your submission has been queued for evaluation by Core Leads.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitTask} className="space-y-4 font-mono text-xs">
                <div>
                  <label className="text-[#9ca3af] uppercase block mb-1">GitHub / CAD / Cloud Deliverable Link:</label>
                  <input
                    type="url"
                    value={submissionUrl}
                    onChange={(e) => setSubmissionUrl(e.target.value)}
                    placeholder="https://github.com/... or https://cad.onshape.com/..."
                    className="w-full bg-[#181c20] border border-[#2c3238] focus:border-[#e05638] rounded-lg p-2.5 text-sm text-[#f0f2f5] outline-none"
                  />
                </div>

                <div>
                  <label className="text-[#9ca3af] uppercase block mb-1">Technical Write-up / Implementation Notes:</label>
                  <textarea
                    rows={4}
                    value={submissionText}
                    onChange={(e) => setSubmissionText(e.target.value)}
                    placeholder="Describe your design choices, algorithms, sensor calibrations, or simulation results..."
                    className="w-full bg-[#181c20] border border-[#2c3238] focus:border-[#e05638] rounded-lg p-2.5 text-sm text-[#f0f2f5] outline-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-[#e05638] hover:bg-[#d0492c] text-white font-bold tracking-wider uppercase transition-colors"
                >
                  DISPATCH DELIVERABLE FOR REVIEW
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ===============================================================
          UPLOAD NEW DOCUMENT MODAL (LEADS & ADMIN)
          =============================================================== */}
      {uploadDocModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121518] border border-[#2c3238] rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#22262a]">
              <div>
                <span className="font-mono text-[10px] text-[#e05638] font-bold uppercase tracking-wider">
                  AUTHORIZE &amp; INGEST REQUISITION
                </span>
                <h3 className="font-heading font-bold text-lg text-[#f0f2f5]">Upload New Document</h3>
              </div>
              <button
                onClick={() => setUploadDocModal(false)}
                className="p-1 rounded text-[#9ca3af] hover:text-[#f0f2f5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadDocument} className="space-y-4 font-mono text-xs">
              <div>
                <label className="text-[#9ca3af] uppercase block mb-1">Document Title:</label>
                <input
                  type="text"
                  required
                  value={newDocTitle}
                  onChange={(e) => setNewDocTitle(e.target.value)}
                  placeholder="e.g. 2026 Telemetry Link Calibration Protocol"
                  className="w-full bg-[#181c20] border border-[#2c3238] focus:border-[#e05638] rounded-lg p-2.5 text-sm text-[#f0f2f5] outline-none"
                />
              </div>

              <div>
                <label className="text-[#9ca3af] uppercase block mb-1">Description:</label>
                <textarea
                  rows={2}
                  required
                  value={newDocDesc}
                  onChange={(e) => setNewDocDesc(e.target.value)}
                  placeholder="Summary of document purpose and technical scope..."
                  className="w-full bg-[#181c20] border border-[#2c3238] focus:border-[#e05638] rounded-lg p-2.5 text-sm text-[#f0f2f5] outline-none font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#9ca3af] uppercase block mb-1">Category:</label>
                  <select
                    value={newDocCategory}
                    onChange={(e) => setNewDocCategory(e.target.value)}
                    className="w-full bg-[#181c20] border border-[#2c3238] rounded-lg p-2.5 text-xs text-[#f0f2f5] outline-none"
                  >
                    <option value="projects">Projects &amp; Builds</option>
                    <option value="recruitment">Recruitment</option>
                    <option value="code">Firmware Code</option>
                    <option value="committee">Governance</option>
                    <option value="competitions">Competitions</option>
                    <option value="procurement">Procurement</option>
                    <option value="research">Research</option>
                  </select>
                </div>

                <div>
                  <label className="text-[#9ca3af] uppercase block mb-1">Minimum Clearance:</label>
                  <select
                    value={newDocMinRole}
                    onChange={(e) => setNewDocMinRole(e.target.value as UserRole)}
                    className="w-full bg-[#181c20] border border-[#2c3238] rounded-lg p-2.5 text-xs text-[#f0f2f5] outline-none"
                  >
                    <option value="member">member (General)</option>
                    <option value="domain_lead">domain_lead</option>
                    <option value="student_coordinator">student_coordinator</option>
                    <option value="faculty_admin">faculty_admin</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[#9ca3af] uppercase block mb-1">Tags (Comma-Separated):</label>
                <input
                  type="text"
                  value={newDocTags}
                  onChange={(e) => setNewDocTags(e.target.value)}
                  placeholder="Hardware, Telemetry, ESP32"
                  className="w-full bg-[#181c20] border border-[#2c3238] focus:border-[#e05638] rounded-lg p-2.5 text-sm text-[#f0f2f5] outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={uploading}
                className="w-full py-3 rounded-lg bg-[#e05638] hover:bg-[#d0492c] text-white font-bold tracking-wider uppercase transition-colors disabled:opacity-50"
              >
                {uploading ? "INGESTING DOCUMENT..." : "INGEST INTO FOUNDRY LIBRARY"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PortalPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-[#0b0d0e] flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#e05638] border-t-transparent animate-spin" />
          <span className="font-mono text-xs text-[#9ca3af] uppercase tracking-widest">
            AUTHENTICATING FOUNDRY SESSION...
          </span>
        </div>
      }
    >
      <PortalContent />
    </React.Suspense>
  );
}
