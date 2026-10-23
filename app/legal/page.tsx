"use client";

import React, { useState } from "react";
import { Link } from "next-view-transitions";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function LegalPage() {
  const [activeSection, setActiveSection] = useState<
    "constitution" | "privacy" | "safety" | "governance"
  >("constitution");

  const tabs: { id: "constitution" | "privacy" | "safety" | "governance"; label: string }[] = [
    { id: "constitution", label: "01 · CONSTITUTION" },
    { id: "privacy", label: "02 · PRIVACY" },
    { id: "safety", label: "03 · SAFETY" },
    { id: "governance", label: "04 · GOVERNANCE" },
  ];

  return (
    <main className="min-h-screen bg-[#0b0d0e] text-[#f0f2f5] font-body flex flex-col justify-between selection:bg-[#e05638] selection:text-[#f0f2f5]">
      <Header />

      <div className="max-w-[1300px] mx-auto w-full pt-28 sm:pt-36 pb-20 px-4 sm:px-8 md:px-12 flex-1">
        
        {/* DOCUMENT CLASSIFICATION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#22262a] mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#e05638]" />
              <span className="font-mono text-[11px] text-[#e05638] tracking-[0.2em] uppercase font-semibold">
                COMPLIANCE & GOVERNANCE · PROTOCOL B-321
              </span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl text-[#f0f2f5] tracking-tight">
              Club Charter & Compliance
            </h1>
          </div>

          <div className="text-left md:text-right font-mono text-[11px] text-[#9ca3af] tracking-wider space-y-1">
            <p>REV 2026.04 · VNRVJIET CAMPUS</p>
            <p>DEPT. OF ELECTRONICS & INSTRUMENTATION</p>
          </div>
        </div>

        {/* SECTION NAVIGATION TABS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {tabs.map((tab) => {
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`p-4 text-left font-mono text-xs tracking-wider uppercase transition-all rounded-lg border font-semibold flex items-center justify-between ${
                  isActive
                    ? "bg-[#22262a] text-[#f0f2f5] border-[#e05638]"
                    : "bg-[#131619] text-[#9ca3af] border-[#22262a] hover:text-[#f0f2f5] hover:border-[#3b424a]"
                }`}
              >
                <span>{tab.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#e05638]" />}
              </button>
            );
          })}
        </div>

        {/* CONTENT PANELS */}
        <div className="clean-panel p-6 sm:p-10 rounded-xl bg-[#131619] border border-[#22262a]">
          
          {/* SECTION 01: CONSTITUTION & MISSION */}
          {activeSection === "constitution" && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3 pb-4 border-b border-[#22262a]">
                <span className="text-[#e05638] font-mono text-xs font-semibold uppercase tracking-wider">
                  ARTICLE 01
                </span>
                <h2 className="font-heading font-bold text-2xl text-[#f0f2f5]">
                  Club Mission & Institutional Constitution
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#9ca3af] leading-relaxed font-body">
                <strong className="text-[#f0f2f5]">AIRBOTS</strong> is the official collegiate competitive robotics organization of Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering and Technology (VNRVJIET), Hyderabad, established in 2025.
              </p>

              <div className="p-5 rounded-lg bg-[#0b0d0e] border border-[#22262a] text-[#f0f2f5] font-body text-sm leading-relaxed">
                <span className="font-mono text-xs text-[#e05638] uppercase font-semibold block mb-1">
                  CORE MISSION:
                </span>
                To provide collegiate engineering students with direct access to advanced hardware fabrication, precision CNC machining, rapid prototyping, and embedded firmware development, enabling competitive excellence across national collegiate engineering events (IIT Techfests, BITS, SIH).
              </div>

              <p className="text-sm sm:text-base text-[#9ca3af] leading-relaxed font-body">
                The club is run entirely by student engineers under the guidance of the Department of Electronics & Instrumentation Engineering. All equipment, prototypes, and hardware in Room B-321 are funded and supported through academic grants, university sponsorship, and competition prizes.
              </p>
            </div>
          )}

          {/* SECTION 02: DATA PRIVACY */}
          {activeSection === "privacy" && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3 pb-4 border-b border-[#22262a]">
                <span className="text-[#e05638] font-mono text-xs font-semibold uppercase tracking-wider">
                  ARTICLE 02
                </span>
                <h2 className="font-heading font-bold text-2xl text-[#f0f2f5]">
                  Student Data Privacy & Application Protection
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#9ca3af] leading-relaxed font-body">
                This protocol governs data collected via our intake application form (<code className="text-[#e05638] font-mono px-1.5 py-0.5 rounded bg-[#0b0d0e] border border-[#22262a]">/cadre-intake</code>) and member authentication systems.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-lg bg-[#0b0d0e] border border-[#22262a]">
                  <h4 className="font-mono font-semibold text-[#f0f2f5] text-xs uppercase mb-2">1. Data Collected</h4>
                  <p className="text-xs sm:text-sm text-[#9ca3af] font-body leading-relaxed">
                    Full name, student roll number, university email, engineering domain preferences, and technical statements.
                  </p>
                </div>

                <div className="p-5 rounded-lg bg-[#0b0d0e] border border-[#22262a]">
                  <h4 className="font-mono font-semibold text-[#f0f2f5] text-xs uppercase mb-2">2. Purpose</h4>
                  <p className="text-xs sm:text-sm text-[#9ca3af] font-body leading-relaxed">
                    Evaluation of applicant competency for competitive robot squads (UAVs, combat bots, line tracers, and SLAM rovers).
                  </p>
                </div>

                <div className="p-5 rounded-lg bg-[#0b0d0e] border border-[#22262a]">
                  <h4 className="font-mono font-semibold text-[#f0f2f5] text-xs uppercase mb-2">3. Confidentiality</h4>
                  <p className="text-xs sm:text-sm text-[#9ca3af] font-body leading-relaxed">
                    Applications are accessible exclusively by the Faculty Advisor and Executive Student Leads. Never shared with external commercial entities.
                  </p>
                </div>

                <div className="p-5 rounded-lg bg-[#0b0d0e] border border-[#22262a]">
                  <h4 className="font-mono font-semibold text-[#f0f2f5] text-xs uppercase mb-2">4. Security Standards</h4>
                  <p className="text-xs sm:text-sm text-[#9ca3af] font-body leading-relaxed">
                    Authentication credentials are protected using salted bcrypt encryption and secure HTTP-only session tokens.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 03: LAB SAFETY */}
          {activeSection === "safety" && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3 pb-4 border-b border-[#22262a]">
                <span className="text-[#e05638] font-mono text-xs font-semibold uppercase tracking-wider">
                  ARTICLE 03
                </span>
                <h2 className="font-heading font-bold text-2xl text-[#f0f2f5]">
                  Room B-321 Laboratory Safety Protocols
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#9ca3af] leading-relaxed font-body">
                The AIRBOTS hardware lab in <strong className="text-[#f0f2f5]">Room B-321</strong> operates high-velocity rotary machinery, power electronics, and multi-cell LiPo batteries.
              </p>

              <div className="p-5 rounded-lg bg-[#0b0d0e] border border-[#22262a] border-l-4 border-l-[#e05638] flex flex-col gap-3 font-body">
                <span className="text-[#e05638] font-mono font-semibold uppercase tracking-wider text-xs">
                  MANDATORY LABORATORY SAFETY REGULATIONS:
                </span>
                <ul className="list-disc pl-5 flex flex-col gap-2.5 text-xs sm:text-sm text-[#9ca3af]">
                  <li><strong className="text-[#f0f2f5]">Eye Protection:</strong> ANSI-certified impact safety glasses must be worn whenever machinery or spin tests are active.</li>
                  <li><strong className="text-[#f0f2f5]">Combat Rotor Testing:</strong> High-RPM weapon spinners are strictly prohibited from spin-up outside certified polycarbonate ballistic testing cages.</li>
                  <li><strong className="text-[#f0f2f5]">Radio Failsafes:</strong> Autonomous UAVs and ground vehicles must verify automated throttle-cut within 100ms of signal loss before power-up.</li>
                  <li><strong className="text-[#f0f2f5]">Battery Isolation:</strong> Multi-cell LiPo battery packs must be stored in fireproof bags and charged only under direct observation.</li>
                </ul>
              </div>
            </div>
          )}

          {/* SECTION 04: GOVERNANCE */}
          {activeSection === "governance" && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3 pb-4 border-b border-[#22262a]">
                <span className="text-[#e05638] font-mono text-xs font-semibold uppercase tracking-wider">
                  ARTICLE 04
                </span>
                <h2 className="font-heading font-bold text-2xl text-[#f0f2f5]">
                  Collegiate Affiliation & Equal Opportunity
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#9ca3af] leading-relaxed font-body">
                AIRBOTS is chartered under the <strong className="text-[#f0f2f5]">Department of Electronics and Instrumentation Engineering</strong> at VNRVJIET.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-body">
                <div className="p-5 rounded-lg bg-[#0b0d0e] border border-[#22262a]">
                  <span className="text-[#6b7280] block text-[10px] font-mono uppercase tracking-wider">HOST INSTITUTION</span>
                  <strong className="text-[#f0f2f5] font-heading block mt-1 text-base">VNRVJIET Hyderabad</strong>
                  <p className="text-[#9ca3af] text-xs mt-1">Autonomous, NAAC A++, NBA Accredited</p>
                </div>

                <div className="p-5 rounded-lg bg-[#0b0d0e] border border-[#22262a]">
                  <span className="text-[#6b7280] block text-[10px] font-mono uppercase tracking-wider">ACADEMIC OVERSIGHT</span>
                  <strong className="text-[#f0f2f5] font-heading block mt-1 text-base">EIE Department</strong>
                  <p className="text-[#9ca3af] text-xs mt-1">Faculty supervision & lab facility allocation</p>
                </div>

                <div className="p-5 rounded-lg bg-[#0b0d0e] border border-[#22262a]">
                  <span className="text-[#6b7280] block text-[10px] font-mono uppercase tracking-wider">COLLEGIATE STATUS</span>
                  <strong className="text-[#f0f2f5] font-heading block mt-1 text-base">Varsity Robotics</strong>
                  <p className="text-[#9ca3af] text-xs mt-1">Official national contest representation</p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#9ca3af] leading-relaxed font-body">
                <strong className="text-[#f0f2f5]">Equal Opportunity Policy:</strong> Recruitment is conducted strictly on technical merit, problem-solving capability, and passion. Membership is open to all enrolled students across all branches and years without discrimination.
              </p>
            </div>
          )}

        </div>

        {/* BOTTOM ACTION LINKS */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#22262a]">
          <Link
            href="/"
            className="clean-btn-secondary px-5 py-2.5 text-xs uppercase tracking-wider font-semibold rounded-lg"
          >
            ← RETURN HOME
          </Link>

          <Link
            href="/cadre-intake"
            className="clean-btn-primary px-6 py-2.5 text-xs uppercase tracking-wider font-semibold rounded-lg"
          >
            SUBMIT APPLICATION →
          </Link>
        </div>

      </div>

      <Footer />
    </main>
  );
}
