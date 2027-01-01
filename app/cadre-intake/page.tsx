"use client";

import React, { useState } from "react";
import { Link } from "next-view-transitions";

export default function CadreIntakePage() {
  const [activeTab, setActiveTab] = useState<"notice" | "candidate_login">("notice");
  const [candidateEmail, setCandidateEmail] = useState("");
  const [candidateCode, setCandidateCode] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [submissionUrl, setSubmissionUrl] = useState("");
  const [submissionNotes, setSubmissionNotes] = useState("");
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleCandidateLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (candidateEmail.trim()) {
      setIsAuthenticated(true);
    }
  };

  const handleTaskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submissionUrl.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/cadre-intake/candidate-tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: candidateEmail,
          submissionUrl,
          notes: submissionNotes,
        }),
      });
      if (res.ok) {
        setSubmittedSuccess(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen pt-28 pb-20 px-4 sm:px-8 max-w-5xl mx-auto select-none">
      {/* =======================================================================
          TOP STATUS HERO: INTAKE CONCLUDED BANNER
          ======================================================================= */}
      <div className="border-b border-[#050401]/15 pb-8 mb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#050401]/15">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FC5130]" aria-hidden="true" />
            <span className="font-mono text-xs text-[#FC5130]">
              Intake cycle concluded, registration closed
            </span>
          </div>
          <span className="font-mono text-xs text-[#303036]">
            Room B-321, VNRVJIET
          </span>
        </div>

        <div className="py-6">
          <h1 className="font-heading font-semibold text-4xl sm:text-5xl text-[#050401] tracking-tight leading-tight">
            Cadre Intake Closed
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#303036] mt-3 max-w-2xl leading-relaxed">
            The active recruitment window for Room B-321 Hardware Foundry has concluded.
            General applications are locked. Existing applicants can sign in below to track evaluation status and submit technical trial challenges.
          </p>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={() => setActiveTab("notice")}
            className={`font-sans text-xs font-medium px-4 py-2 rounded-lg transition-colors ${
              activeTab === "notice"
                ? "bg-[#f0f2f5] text-[#0b0d0e]"
                : "text-[#303036] hover:text-[#050401] border border-[#050401]/20"
            }`}
          >
            Intake protocol
          </button>
          <button
            onClick={() => setActiveTab("candidate_login")}
            className={`font-sans text-xs font-medium px-4 py-2 rounded-lg transition-colors ${
              activeTab === "candidate_login"
                ? "bg-[#FC5130] text-[#EAE8E1]"
                : "text-[#303036] hover:text-[#050401] border border-[#050401]/20"
            }`}
          >
            Applicant task console
          </button>
        </div>
      </div>

      {/* =======================================================================
          TAB 1: NOTICE & CRITERIA (PUBLIC READONLY)
          ======================================================================= */}
      {activeTab === "notice" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 airbots-glass-panel border border-[#050401]/25 rounded-xl p-6 sm:p-8 flex flex-col gap-6">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#050401] tracking-tight">
              Recruitment Lifecycle &amp; Schedule
            </h2>
            <div className="space-y-4 font-mono text-xs">
              <div className="p-4 bg-[#E0DDD4] rounded-lg border border-[#050401]/20 flex justify-between items-center">
                <div>
                  <span className="text-[#303036] block text-[10px]">STAGE 1</span>
                  <span className="text-[#050401] font-bold">Public Registration Period</span>
                </div>
                <span className="text-[#FC5130] font-bold px-2 py-0.5 bg-[#FC5130]/10 rounded border border-[#FC5130]/20">
                  CONCLUDED
                </span>
              </div>

              <div className="p-4 bg-[#E0DDD4] rounded-lg border border-[#050401]/40 flex justify-between items-center">
                <div>
                  <span className="text-[#10b981] block text-[10px]">STAGE 2 (ACTIVE)</span>
                  <span className="text-[#050401] font-bold">Technical Challenge &amp; Screening Trials</span>
                </div>
                <span className="text-[#10b981] font-bold px-2 py-0.5 bg-[#10b981]/10 rounded border border-[#10b981]/20">
                  IN PROGRESS
                </span>
              </div>

              <div className="p-4 bg-[#E0DDD4] rounded-lg border border-[#050401]/20 flex justify-between items-center">
                <div>
                  <span className="text-[#303036] block text-[10px]">STAGE 3</span>
                  <span className="text-[#050401] font-bold">Room B-321 Foundry Interviews &amp; Induction</span>
                </div>
                <span className="text-[#303036] font-semibold">
                  NOV 2026
                </span>
              </div>
            </div>

            <p className="font-sans text-xs text-[#303036] leading-relaxed">
              New admissions will open for the next semester. Sign in to the applicant console if you submitted a registration before the deadline.
            </p>
          </div>

          <div className="airbots-glass-panel border border-[#050401]/25 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <span className="font-mono text-xs text-[#FC5130] uppercase tracking-widest font-semibold block mb-2">
                APPLICATION REVIEWERS
              </span>
              <h3 className="font-heading font-bold text-lg text-[#050401] tracking-tight">
                Staff &amp; Committee Access
              </h3>
              <p className="font-sans text-xs text-[#303036] mt-2 leading-relaxed">
                Application Reviewers and Directorate officers can evaluate candidate submissions through the internal portal.
              </p>
            </div>

            <Link
              href="/portal"
              className="font-mono text-xs uppercase tracking-wider text-center py-3 bg-[#E0DDD4] hover:bg-[#1f252a] text-[#050401] border border-[#050401]/25 rounded-lg transition-colors block"
            >
              Open Reviewer Portal →
            </Link>
          </div>
        </div>
      )}

      {/* =======================================================================
          TAB 2: APPLICANT / CANDIDATE TASK CONSOLE
          ======================================================================= */}
      {activeTab === "candidate_login" && (
        <div className="airbots-glass-panel border border-[#050401]/25 rounded-xl p-6 sm:p-10 shadow-xl">
          {!isAuthenticated ? (
            <form onSubmit={handleCandidateLogin} className="max-w-md mx-auto flex flex-col gap-5 py-4">
              <div className="text-center mb-2">
                <span className="font-mono text-[10px] text-[#FC5130] uppercase tracking-[0.2em] font-bold">
                  APPLICANT AUTHENTICATION
                </span>
                <h2 className="font-heading font-black text-2xl text-[#050401] tracking-tight mt-1">
                  Candidate Status &amp; Tasks
                </h2>
                <p className="font-sans text-xs text-[#303036] mt-1">
                  Enter your registered application email to check evaluation status.
                </p>
              </div>

              <div>
                <label className="font-mono text-[11px] text-[#303036] uppercase tracking-wider block mb-1.5">
                  Application Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="operative@vnrvjiet.in"
                  value={candidateEmail}
                  onChange={(e) => setCandidateEmail(e.target.value)}
                  className="clean-input w-full"
                />
              </div>

              <div>
                <label className="font-mono text-[11px] text-[#303036] uppercase tracking-wider block mb-1.5">
                  Application ID or Roll Number
                </label>
                <input
                  type="text"
                  placeholder="e.g. 22071A04XX"
                  value={candidateCode}
                  onChange={(e) => setCandidateCode(e.target.value)}
                  className="clean-input w-full"
                />
              </div>

              <button
                type="submit"
                className="w-full font-mono text-xs uppercase tracking-widest font-bold py-3 bg-[#FC5130] hover:bg-[#FC5130] text-[#EAE8E1] rounded-lg transition-colors cursor-pointer shadow-lg mt-2"
              >
                Access Candidate Workspace →
              </button>
            </form>
          ) : (
            <div className="flex flex-col gap-8">
              {/* Candidate Info Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#050401]/20">
                <div>
                  <span className="font-mono text-[10px] text-[#10b981] tracking-widest uppercase font-semibold">
                    AUTHENTICATED CANDIDATE DOSSIER
                  </span>
                  <h3 className="font-heading font-black text-xl text-[#050401] tracking-tight">
                    {candidateEmail}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs px-3 py-1 bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/30 rounded">
                    STAGE: TECHNICAL CHALLENGE ASSIGNED
                  </span>
                  <button
                    onClick={() => setIsAuthenticated(false)}
                    className="font-mono text-xs text-[#303036] hover:text-[#050401] px-2 py-1"
                  >
                    [ Sign Out ]
                  </button>
                </div>
              </div>

              {/* Assigned Technical Task Brief */}
              <div className="bg-[#0c0f12] border border-[#050401]/25 rounded-xl p-6">
                <span className="font-mono text-[10px] text-[#FC5130] uppercase tracking-widest font-bold">
                  ASSIGNED SCREENING CHALLENGE
                </span>
                <h4 className="font-heading font-black text-lg text-[#050401] tracking-tight mt-1">
                  VNRVJIET Foundry Technical Screening Trial
                </h4>
                <p className="font-sans text-xs text-[#303036] leading-relaxed mt-2">
                  Please complete the technical trial challenge according to your primary engineering division (CAD chassis FEA for Combat Robotics, ArduPilot configuration for Aerospace, or ROS 2 navigation launch for Autonomous).
                </p>
                <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs text-[#303036]">
                  <span>DEADLINE: <strong>OCT 31, 2026</strong></span>
                  <span>FORMAT: <strong>GITHUB REPO / CLOUD CAD / DRIVE LINK</strong></span>
                </div>
              </div>

              {/* Submission Form */}
              <form onSubmit={handleTaskSubmit} className="flex flex-col gap-4">
                <h4 className="font-heading font-bold text-base text-[#050401] tracking-tight">
                  Submit Deliverable Link
                </h4>

                <div>
                  <label className="font-mono text-[11px] text-[#303036] uppercase tracking-wider block mb-1">
                    Repository / Deliverable URL *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://github.com/username/airbots-screening-task"
                    value={submissionUrl}
                    onChange={(e) => setSubmissionUrl(e.target.value)}
                    className="clean-input w-full"
                  />
                </div>

                <div>
                  <label className="font-mono text-[11px] text-[#303036] uppercase tracking-wider block mb-1">
                    Submission Notes &amp; Verification Details
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe your approach, tools used, and verification steps..."
                    value={submissionNotes}
                    onChange={(e) => setSubmissionNotes(e.target.value)}
                    className="clean-input w-full"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="font-mono text-xs uppercase tracking-widest font-bold px-6 py-3 bg-[#FC5130] hover:bg-[#FC5130] text-[#EAE8E1] rounded-lg transition-colors cursor-pointer shadow-lg disabled:opacity-50"
                  >
                    {submitting ? "RECORDING DELIVERABLE..." : "SUBMIT SCREENING CHALLENGE →"}
                  </button>

                  {submittedSuccess && (
                    <span className="font-mono text-xs text-[#10b981] font-semibold">
                      ✓ Deliverable recorded in Room B-321 ledger!
                    </span>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
