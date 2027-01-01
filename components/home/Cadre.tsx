"use client";

import React from "react";
import { Link } from "next-view-transitions";

interface Pillar {
  num: string;
  code: string;
  tag: string;
  title: string;
  desc: string;
}

const STRATEGIC_PILLARS: Pillar[] = [
  {
    num: "01",
    code: "TRN-01",
    tag: "COMPETITIVE ROBOTICS",
    title: "National Tournaments",
    desc: "Design, build, and deploy high-performance combat robots and precision systems engineered to win national collegiate robotics tournaments across India.",
  },
  {
    num: "02",
    code: "RND-02",
    tag: "RESEARCH & INNOVATION",
    title: "Hardware R&D",
    desc: "Experiment with custom sensor carrier boards, power distribution matrices, specialized kinematics, and rapid iterative hardware prototyping.",
  },
  {
    num: "03",
    code: "FAB-03",
    tag: "HANDS-ON LEARNING",
    title: "Prototyping & Machining",
    desc: "Direct practical mastery of CNC milling, additive 3D manufacturing, carbon fiber composites, and precision sheet metal fabrication.",
  },
  {
    num: "04",
    code: "SYS-04",
    tag: "TECHNICAL TRAINING",
    title: "Firmware & Autonomy",
    desc: "Rigorous member development in bare-metal C/C++, discrete 400Hz PID control loops, ROS2 navigation stacks, and real-time computer vision.",
  },
];

export type CadreTier = "admin" | "faculty" | "core" | "founders";

export interface CadreMember {
  role: string;
  code: string;
  title: string;
  domain: string;
  status: string;
  division: string;
  tier: CadreTier;
  photo?: string;
  email?: string;
  credentials?: string;
  profileUrl?: string;
}

const CADRE_ROSTER: CadreMember[] = [
  // TIER 0: INSTITUTIONAL LEADERSHIP (PRINCIPAL & DEANS)
  {
    role: "PRINCIPAL",
    code: "PRIN-VNR",
    title: "Dr. B. Chennakesava Rao",
    domain: "Principal, VNRVJIET & Chairperson, IQAC · Institutional Leadership & Strategic Vision",
    credentials: "Principal, VNR Vignana Jyothi Institute of Engineering & Technology",
    email: "principal@vnrvjiet.ac.in",
    photo: "/images/faculty/dr-chennakesava-rao.jpg",
    profileUrl: "https://docs.vnrvjiet.ac.in/assets/pdfs/Director-Profile-Dr-Chennakesavarao.pdf",
    status: "PRINCIPAL",
    division: "ADMINISTRATION",
    tier: "admin",
  },
  {
    role: "DEAN — ADMINISTRATION",
    code: "DEAN-ADM",
    title: "Dr. S. Rajendra Prasad",
    domain: "Dean – Administration, VNRVJIET · Institutional Operations & Infrastructure Oversight",
    email: "deanadmin@vnrvjiet.in",
    photo: "/images/faculty/dr-rajendra-prasad.webp",
    profileUrl: "https://docs.vnrvjiet.ac.in/assets/pdfs/ecedept/Faculty-and-Staff/4%20Dr%20S%20Rajendra%20Prasad.pdf",
    status: "DEANATE",
    division: "ADMINISTRATION",
    tier: "admin",
  },
  {
    role: "DEAN — ACADEMICS",
    code: "DEAN-ACA",
    title: "Dr. Y. Shivraj Narayan",
    domain: "Dean – Academics, VNRVJIET · Academic Governance & Curriculum Programs",
    email: "deanacademics@vnrvjiet.in",
    photo: "/images/faculty/dr-shivraj-narayan.webp",
    profileUrl: "https://docs.vnrvjiet.ac.in/assets/pdfs/mechdept/faculty/10Dr%20Y%20Shivaraj%20Narayan.pdf",
    status: "DEANATE",
    division: "ACADEMICS",
    tier: "admin",
  },
  {
    role: "DEAN — IQAC",
    code: "DEAN-IQAC",
    title: "Dr. A. Mallika",
    domain: "Dean – IQAC & Professor, Dept. of Civil Engineering · Internal Quality Assurance Cell",
    credentials: "Professor, CE · Dean – IQAC",
    email: "deaniqac@vnrvjiet.in",
    photo: "/images/faculty/dr-a-mallika.webp",
    profileUrl: "https://docs.vnrvjiet.ac.in/assets/pdfs/civildept/facuity-25-07-23/1-Dr-A-Mallika.pdf",
    status: "DEANATE",
    division: "QUALITY ASSURANCE",
    tier: "admin",
  },
  {
    role: "DEAN — STUDENT PROGRESSION",
    code: "DEAN-STU",
    title: "Dr. T. Srinivasa Rao",
    domain: "Dean – Student Progression, VNRVJIET · Strategic Oversight & Inter-Collegiate Competition Approval",
    email: "deanstudentprogression@vnrvjiet.in",
    photo: "/images/faculty/dr-srinivasa-rao.webp",
    profileUrl: "https://docs.vnrvjiet.ac.in/assets/pdfs/TSR.pdf",
    status: "DEANATE",
    division: "STUDENT PROGRESSION",
    tier: "admin",
  },

  // TIER 1: FACULTY ADVISORY & DEPT. OF EIE
  {
    role: "FACULTY COORDINATOR",
    code: "FAC-COORD",
    title: "Dr. S. Senthil Kumar",
    domain: "Assistant Professor, Dept. of EIE · Faculty Coordinator & Research Lead, AIRBOTS VNRVJIET",
    credentials: "Ph.D. Robotics & Automation (Anna Univ., 2018) · M.E. Process Control & Instrumentation (Annamalai, 2009) · B.E. EIE (2006)",
    email: "senthilkumar_s@vnrvjiet.in",
    photo: "/images/faculty/dr-senthil-kumar.png",
    profileUrl: "https://www.vnrvjiet.ac.in/departments/ei/faculty/dr-s-senthil-kumar",
    status: "FACULTY LEAD",
    division: "DEPT. OF EIE",
    tier: "faculty",
  },
  {
    role: "HEAD OF DEPARTMENT",
    code: "HOD-EIE",
    title: "Dr. Harikrishna Mulam",
    domain: "Associate Professor & HoD, Dept. of Electronics & Instrumentation Engineering · Academic Patronage & Lab Allocation",
    credentials: "Ph.D. Biomedical Engineering (Osmania Univ., 2022) · M.Tech. Instrumentation & Control (JNTUK, 2010) · B.Tech. EIE (JNTUH, 2001)",
    email: "harikrishna_m@vnrvjiet.in",
    photo: "/images/faculty/dr-harikrishna-mulam.jpg",
    profileUrl: "https://www.vnrvjiet.ac.in/departments/ei/faculty/dr-harikrishna-mulam",
    status: "DEPT. HEAD",
    division: "DEPT. OF EIE",
    tier: "faculty",
  },

  // TIER 2: CORE STUDENT COMMITTEE
  {
    role: "STUDENT LEAD / CORE",
    code: "CORE-01",
    title: "K. Ritheesh Dath",
    domain: "4th Year, EIE (Roll: 23071A1039) · Lead Student Coordinator & Core Committee Chair, AIRBOTS",
    status: "STUDENT LEAD",
    division: "CORE COMMITTEE",
    tier: "core",
  },
  {
    role: "CORE COMMITTEE",
    code: "CORE-02",
    title: "Y. Yashashree",
    domain: "2nd Year, RAI - Robotics & Artificial Intelligence (Roll: 25071A3963) · Core Committee & Systems Architect",
    status: "CORE LEAD",
    division: "ROBOTICS & AI",
    tier: "core",
  },

  // TIER 3: STUDENT FOUNDERS
  {
    role: "STUDENT FOUNDERS",
    code: "FND-2025",
    title: "Sharath & Karthikeya",
    domain: "Founding Student Engineers · Established the competitive robotics foundation at VNRVJIET in 2025; pioneered the first-generation high-speed Line Following chassis and proving grounds.",
    status: "EST. 2025",
    division: "FOUNDING COHORT",
    tier: "founders",
  },
];

const TIER_CONFIG: Record<
  CadreTier,
  {
    tierName: string;
    tierBadge: string;
    rowBg: string;
    rowHover: string;
    borderAccent: string;
    dotColor: string;
    roleColor: string;
    divisionColor: string;
    badgeStyle: string;
    headerBannerBg: string;
    headerBannerBorder: string;
    headerBannerText: string;
  }
> = {
  admin: {
    tierName: "INSTITUTIONAL LEADERSHIP · PRINCIPAL & DEANS",
    tierBadge: "VNRVJIET GOVERNANCE",
    rowBg: "bg-[#121622]/70",
    rowHover: "hover:bg-[#192030]/85",
    borderAccent: "border-l-4 border-l-[#a78bfa]",
    dotColor: "bg-[#a78bfa]",
    roleColor: "text-[#c4b5fd]",
    divisionColor: "text-[#a78bfa]",
    badgeStyle: "border-[#a78bfa]/40 bg-[#a78bfa]/15 text-[#c4b5fd]",
    headerBannerBg: "bg-[#0e121d]",
    headerBannerBorder: "border-[#a78bfa]/30",
    headerBannerText: "text-[#c4b5fd]",
  },
  faculty: {
    tierName: "DIVISION 01 · FACULTY ADVISORY & DEPT. OF EIE",
    tierBadge: "ACADEMIC LEADERSHIP",
    rowBg: "bg-[#0a1828]/60",
    rowHover: "hover:bg-[#0f243a]/80",
    borderAccent: "border-l-4 border-l-[#38bdf8]",
    dotColor: "bg-[#38bdf8]",
    roleColor: "text-[#7dd3fc]",
    divisionColor: "text-[#38bdf8]",
    badgeStyle: "border-[#38bdf8]/40 bg-[#38bdf8]/15 text-[#7dd3fc]",
    headerBannerBg: "bg-[#091726]",
    headerBannerBorder: "border-[#38bdf8]/30",
    headerBannerText: "text-[#38bdf8]",
  },
  core: {
    tierName: "DIVISION 02 · CORE STUDENT COMMITTEE & OPERATIONS",
    tierBadge: "STUDENT GOVERNANCE",
    rowBg: "bg-[#241309]/60",
    rowHover: "hover:bg-[#341b0d]/80",
    borderAccent: "border-l-4 border-l-[#ff6432]",
    dotColor: "bg-[#ff6432]",
    roleColor: "text-[#ffaa75]",
    divisionColor: "text-[#ff8d51]",
    badgeStyle: "border-[#ff6432]/40 bg-[#ff6432]/15 text-[#ffaa75]",
    headerBannerBg: "bg-[#1c0d05]",
    headerBannerBorder: "border-[#ff6432]/30",
    headerBannerText: "text-[#ff8d51]",
  },
  founders: {
    tierName: "DIVISION 03 · STUDENT FOUNDERS",
    tierBadge: "FOUNDING COHORT · EST. 2025",
    rowBg: "bg-[#201906]/60",
    rowHover: "hover:bg-[#2e2409]/80",
    borderAccent: "border-l-4 border-l-[#eab308]",
    dotColor: "bg-[#eab308]",
    roleColor: "text-[#fde047]",
    divisionColor: "text-[#fbbf24]",
    badgeStyle: "border-[#eab308]/40 bg-[#eab308]/15 text-[#fde047]",
    headerBannerBg: "bg-[#181304]",
    headerBannerBorder: "border-[#eab308]/30",
    headerBannerText: "text-[#fbbf24]",
  },
};

export default function Cadre() {
  return (
    <section id="cadre" className="w-full relative z-30 select-none">
      
      {/* =====================================================================
          PART 1: THE DIRECTORATE (TRANSLUCENT CONTINUOUS BACKGROUND)
          Left gutter lg:pl-48 xl:pl-56 guarantees ZERO text behind left rail
          ===================================================================== */}
      <div className="w-full airbots-glass-panel py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-12 xl:px-16 border-t border-b border-[#22262a]">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-16 sm:gap-24">
          
          {/* Section Eyebrow & Headline */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#22262a]">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#e05638]" />
                <span className="font-mono text-xs tracking-[0.2em] text-[#9ca3af] uppercase font-semibold">
                  02 · LABORATORY ARCHITECTURE &amp; PERSONNEL
                </span>
              </div>
              <h2 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl text-[#f0f2f5] tracking-tight">
                The Cadre
              </h2>
            </div>
            <p className="font-sans text-sm text-[#9ca3af] max-w-md leading-relaxed">
              Operational directory, research infrastructure, and engineering leads presiding over Room B-321 at VNRVJIET Hyderabad.
            </p>
          </div>

          {/* Institutional Charter & Quick Stats Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start pb-16 sm:pb-20 border-b border-[#22262a]">
            <div className="lg:col-span-8 flex flex-col justify-center">
              <div className="font-mono text-xs text-[#9ca3af] uppercase tracking-wider mb-3">
                INSTITUTIONAL CHARTER // EST. 2025
              </div>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-[#f0f2f5] mb-5 leading-snug tracking-tight">
                The Official Competitive Robotics Club of VNRVJIET.
              </h3>
              <p className="font-sans text-base text-[#9ca3af] leading-relaxed mb-4">
                Founded in <span className="text-[#f0f2f5] font-semibold">2025</span> by student engineers <span className="text-[#f0f2f5] font-semibold">Sharath &amp; Karthikeya</span> and formally designated as the university&apos;s premier technical robotics laboratory, AIRBOTS operates out of <span className="text-[#f0f2f5] font-semibold">Room B-321</span> as an active hardware and prototyping facility.
              </p>
              <p className="font-sans text-base text-[#9ca3af] leading-relaxed">
                Our multidisciplinary cohort collaborates across structural dynamics, embedded firmware, high-speed motor control loops, autonomous telemetry links, and aerial robotics to engineer tournament-grade platforms for national collegiate championships across India.
              </p>
            </div>

            {/* Unboxed Quick Stats Panel */}
            <div className="lg:col-span-4 border-l border-[#22262a] pl-6 sm:pl-8 flex flex-col divide-y divide-[#22262a]">
              <div className="pb-5">
                <span className="font-mono text-[11px] text-[#9ca3af] tracking-[0.2em] uppercase block mb-1">
                  PHYSICAL LABORATORY
                </span>
                <span className="font-mono font-bold text-2xl sm:text-3xl text-[#f0f2f5]">Room B-321</span>
                <p className="font-sans text-xs text-[#9ca3af] mt-1">Dept. of Electronics &amp; Instrumentation Eng, VNRVJIET</p>
              </div>

              <div className="py-5">
                <span className="font-mono text-[11px] text-[#9ca3af] tracking-[0.2em] uppercase block mb-1">
                  DIVISION TIMELINE
                </span>
                <span className="font-mono font-bold text-2xl sm:text-3xl text-[#f0f2f5]">2025 → 2026</span>
                <p className="font-sans text-xs text-[#9ca3af] mt-1">From Student Initiative to Official University Lab</p>
              </div>

              <div className="pt-5">
                <span className="font-mono text-[11px] text-[#9ca3af] tracking-[0.2em] uppercase block mb-1">
                  TOURNAMENT PODIUMS
                </span>
                <span className="font-mono font-bold text-2xl sm:text-3xl text-[#f0f2f5]">27 Records</span>
                <p className="font-sans text-xs text-[#9ca3af] mt-1">National Wins, Podiums &amp; Autonomous Accolades</p>
              </div>
            </div>
          </div>

          {/* =================================================================
              CORE OBJECTIVES: 4 UNBOXED HORIZONTAL TYPOGRAPHIC COLUMNS
              ================================================================= */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#22262a]">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] text-[#9ca3af] uppercase block mb-2 font-semibold">
                  CORE OBJECTIVES // STRATEGIC PILLARS
                </span>
                <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#f0f2f5] tracking-tight">
                  Operational Focus Areas
                </h3>
              </div>
              <span className="font-mono text-xs text-[#9ca3af]">
                4 ACTIVE ENGINEERING WORKSTREAMS
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pt-2">
              {STRATEGIC_PILLARS.map((pillar) => (
                <div
                  key={pillar.num}
                  className="flex flex-col justify-between border-t border-[#22262a] pt-5"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#22262a]">
                      <span className="font-mono text-xs font-semibold text-[#f0f2f5]">
                        PILLAR {pillar.num}
                      </span>
                      <span className="font-mono text-xs text-[#e05638] tracking-wider font-semibold">
                        {pillar.code}
                      </span>
                    </div>

                    <span className="font-mono text-[11px] text-[#9ca3af] tracking-wider uppercase block mb-2">
                      {pillar.tag}
                    </span>

                    <h4 className="font-heading font-semibold text-lg sm:text-xl text-[#f0f2f5] mb-3 tracking-tight">
                      {pillar.title}
                    </h4>

                    <p className="font-sans text-sm text-[#9ca3af] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-6 border-t border-[#22262a] font-mono text-[11px] text-[#9ca3af] flex items-center justify-between">
                    <span>STATUS</span>
                    <span className="text-[#f0f2f5] font-semibold">ACTIVE PROGRAM</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* =================================================================
              EDITORIAL PYRAMID LEADERSHIP BOARD
              Sharp architectural framing · Zero pill/glow bloat · Real hierarchy
              ================================================================= */}
          <div className="flex flex-col gap-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-white/15">
              <div>
                <span className="font-mono text-[10px] tracking-[0.25em] text-[#9ca3af] uppercase block mb-2">
                  03 / LEADERSHIP &amp; GOVERNANCE
                </span>
                <h3 className="font-heading font-bold text-3xl sm:text-4xl text-[#f5f5f3] tracking-tight">
                  Team Leads &amp; Mentors
                </h3>
              </div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#9ca3af] uppercase">
                VNRVJIET · 2025–2026
              </span>
            </div>

            {(() => {
              const principal = CADRE_ROSTER.find((m) => m.code === "PRIN-VNR");
              const deans = CADRE_ROSTER.filter((m) => m.tier === "admin" && m.code !== "PRIN-VNR");
              const faculty = CADRE_ROSTER.filter((m) => m.tier === "faculty");
              const core = CADRE_ROSTER.filter((m) => m.tier === "core");
              const founders = CADRE_ROSTER.filter((m) => m.tier === "founders");

              const HorizontalFeature = ({ member, accent }: { member: CadreMember; accent: string }) => (
                <div className="group border border-white/12 bg-[#0e1012] hover:border-white/30 transition-colors flex flex-col sm:flex-row items-stretch">
                  {member.photo ? (
                    <div className="sm:w-44 md:w-48 aspect-[4/4] sm:aspect-auto overflow-hidden bg-[#181a1d] flex-shrink-0 border-b sm:border-b-0 sm:border-r border-white/10">
                      <img
                        src={member.photo}
                        alt={member.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="sm:w-28 bg-[#14171a] border-b sm:border-b-0 sm:border-r border-white/10 flex items-center justify-center p-6 flex-shrink-0">
                      <span className="font-heading font-black text-2xl text-white/35 tracking-tight">
                        {member.title
                          .split(" ")
                          .filter((w) => w !== "&")
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join("")}
                      </span>
                    </div>
                  )}
                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className={`font-mono text-[10px] tracking-[0.2em] uppercase font-semibold ${accent}`}>
                          {member.role}
                        </span>
                        <span className="font-mono text-[10px] text-white/35">{member.code}</span>
                      </div>
                      <h4 className="font-heading font-bold text-xl sm:text-2xl text-[#f5f5f3] tracking-tight">
                        {member.title}
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-[#9ca3af] leading-relaxed mt-2">
                        {member.domain}
                      </p>
                      {member.credentials && member.credentials !== member.domain && (
                        <p className="font-mono text-[10px] text-white/45 leading-relaxed mt-2">
                          {member.credentials}
                        </p>
                      )}
                    </div>
                    {(member.email || member.profileUrl) && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
                        {member.email ? (
                          <a
                            href={`mailto:${member.email}`}
                            className="font-mono text-[10px] text-white/55 hover:text-white transition-colors"
                          >
                            {member.email}
                          </a>
                        ) : (
                          <span />
                        )}
                        {member.profileUrl && (
                          <a
                            href={member.profileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e05638] hover:text-white transition-colors font-semibold"
                          >
                            Profile ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );

              const PortraitTile = ({ member }: { member: CadreMember }) => (
                <div className="group border border-white/12 bg-[#0e1012] hover:border-white/30 transition-colors flex flex-col">
                  {member.photo && (
                    <div className="w-full aspect-[4/4] overflow-hidden bg-[#181a1d] border-b border-white/10">
                      <img
                        src={member.photo}
                        alt={member.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#9ca3af] block mb-1.5">
                        {member.role}
                      </span>
                      <h4 className="font-heading font-bold text-base text-[#f5f5f3] leading-snug">
                        {member.title}
                      </h4>
                      <span className="font-mono text-[10px] text-white/40 block mt-1">
                        {member.division}
                      </span>
                    </div>
                    <div className="pt-3 border-t border-white/10 flex flex-col gap-1">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="font-mono text-[10px] text-white/50 hover:text-white truncate transition-colors"
                        >
                          {member.email}
                        </a>
                      )}
                      {member.profileUrl && (
                        <a
                          href={member.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e05638] hover:text-white transition-colors font-semibold w-fit"
                        >
                          Profile ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );

              const Stem = () => (
                <div className="w-px h-8 bg-white/15 mx-auto" aria-hidden="true" />
              );

              return (
                <div className="flex flex-col items-center">
                  {/* APEX: PRINCIPAL */}
                  {principal && (
                    <div className="w-full max-w-2xl">
                      <HorizontalFeature member={principal} accent="text-[#e05638]" />
                    </div>
                  )}

                  <Stem />

                  {/* TIER 1: 4 DEANS */}
                  <div className="w-full">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-px flex-1 bg-white/10" />
                      <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/45">
                        Deans
                      </span>
                      <div className="h-px flex-1 bg-white/10" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {deans.map((m) => (
                        <PortraitTile key={m.code} member={m} />
                      ))}
                    </div>
                  </div>

                  <Stem />

                  {/* TIER 2: DEPT. OF EIE FACULTY */}
                  <div className="w-full max-w-5xl">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-px flex-1 bg-white/10" />
                      <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/45">
                        Dept. of EIE · Faculty Advisory
                      </span>
                      <div className="h-px flex-1 bg-white/10" />
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {faculty.map((m) => (
                        <HorizontalFeature key={m.code} member={m} accent="text-[#8bd7d2]" />
                      ))}
                    </div>
                  </div>

                  <Stem />

                  {/* TIER 3: CORE STUDENT COMMITTEE */}
                  <div className="w-full max-w-4xl">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-px flex-1 bg-white/10" />
                      <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/45">
                        Core Student Committee
                      </span>
                      <div className="h-px flex-1 bg-white/10" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {core.map((m) => (
                        <HorizontalFeature key={m.code} member={m} accent="text-[#ff8d51]" />
                      ))}
                    </div>
                  </div>

                  <Stem />

                  {/* BASE: STUDENT FOUNDERS */}
                  <div className="w-full max-w-2xl">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-px flex-1 bg-white/10" />
                      <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/45">
                        Founders · Est. 2025
                      </span>
                      <div className="h-px flex-1 bg-white/10" />
                    </div>
                    {founders.map((m) => (
                      <HorizontalFeature key={m.code} member={m} accent="text-[#f59e0b]" />
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

        </div>
      </div>

      {/* =====================================================================
          PART 2: RECRUITMENT INTAKE (TRANSLUCENT CONTINUOUS BACKGROUND)
          Left gutter lg:pl-48 xl:pl-56 guarantees ZERO text behind left rail
          ===================================================================== */}
      <div id="intake-section" className="w-full airbots-glass-panel text-[#f0f2f5] py-20 px-4 sm:px-8 md:px-12 lg:px-12 xl:px-16 border-t border-[#22262a]">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-10">
          
          {/* Constructivist Poster Banner on Dark Translucent Surface */}
          <div className="bg-[#121518]/92 border border-[#2c3238] p-8 sm:p-12 md:p-14 shadow-2xl flex flex-col justify-between gap-10 rounded-xl">
            
            {/* Poster Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-[#22262a]">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 bg-[#e05638]" />
                  <span className="font-mono text-xs text-[#9ca3af] uppercase tracking-[0.2em] font-bold">
                    VNRVJIET HARDWARE FOUNDRY // CANDIDACY DOSSIER
                  </span>
                </div>
                <h3 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#f0f2f5] tracking-tight leading-tight">
                  JOIN THE FOUNDRY · ROOM B-321 INTAKE ACTIVE
                </h3>
              </div>
              <div className="flex flex-col items-start md:items-end font-mono text-xs text-[#9ca3af]">
                <span className="px-3 py-1 bg-[#181c20] border border-[#2c3238] font-bold text-[#f0f2f5] uppercase tracking-wider rounded">
                  COHORT &apos;26 ROLLING INTAKE
                </span>
                <span className="mt-1">LAB BADGE CLEARANCE REQUIRED</span>
              </div>
            </div>

            {/* 8 Official Specialized Recruitment Disciplines */}
            <div className="cv-auto-section">
              <span className="font-mono text-xs text-[#9ca3af] uppercase tracking-[0.16em] block mb-4 font-bold">
                8 AUTHORIZED RECRUITMENT DOMAINS &amp; WORKSTREAMS:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Track 1: Design */}
                <div className="bg-[#181c20]/90 border border-[#2c3238] p-5 flex flex-col justify-between rounded-lg">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#e05638] block mb-1">
                      DOMAIN 01
                    </span>
                    <h4 className="font-heading font-bold text-lg text-[#f0f2f5] mb-2">
                      Design &amp; UI/UX
                    </h4>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      Figma UI/UX prototyping, event posters, club logos, presentation decks, and visual communication assets for national expositions.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#22262a] font-mono text-[10px] text-[#9ca3af] uppercase">
                    VISUAL ASSETS
                  </div>
                </div>

                {/* Track 2: Management */}
                <div className="bg-[#181c20]/90 border border-[#2c3238] p-5 flex flex-col justify-between rounded-lg">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#e05638] block mb-1">
                      DOMAIN 02
                    </span>
                    <h4 className="font-heading font-bold text-lg text-[#f0f2f5] mb-2">
                      Operations &amp; Management
                    </h4>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      Event timelines, campus logistics, workshop operations, student coordination, and administrative alignment across departments.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#22262a] font-mono text-[10px] text-[#9ca3af] uppercase">
                    OPERATIONS
                  </div>
                </div>

                {/* Track 3: Programming */}
                <div className="bg-[#181c20]/90 border border-[#2c3238] p-5 flex flex-col justify-between rounded-lg">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#e05638] block mb-1">
                      DOMAIN 03
                    </span>
                    <h4 className="font-heading font-bold text-lg text-[#f0f2f5] mb-2">
                      Embedded Programming
                    </h4>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      Arduino, ESP32 &amp; STM32 firmware in C/C++, high-speed discrete PID line follower loops, obstacle avoidance, and sensor polling.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#22262a] font-mono text-[10px] text-[#9ca3af] uppercase">
                    FIRMWARE &amp; ALGORITHMS
                  </div>
                </div>

                {/* Track 4: Mechanical & CAD */}
                <div className="bg-[#181c20]/90 border border-[#2c3238] p-5 flex flex-col justify-between rounded-lg">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#e05638] block mb-1">
                      DOMAIN 04
                    </span>
                    <h4 className="font-heading font-bold text-lg text-[#f0f2f5] mb-2">
                      Mechanical &amp; CAD
                    </h4>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      SolidWorks / Fusion 360 modeling, custom LFR chassis development, planetary gearboxes, and AICTE IDEA Lab 3D printing fabrication.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#22262a] font-mono text-[10px] text-[#9ca3af] uppercase">
                    CAD &amp; 3D PROTOTYPING
                  </div>
                </div>

                {/* Track 5: Electronics */}
                <div className="bg-[#181c20]/90 border border-[#2c3238] p-5 flex flex-col justify-between rounded-lg">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#e05638] block mb-1">
                      DOMAIN 05
                    </span>
                    <h4 className="font-heading font-bold text-lg text-[#f0f2f5] mb-2">
                      Electronics &amp; Hardware
                    </h4>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      Schematic capture, breadboard prototyping, sensor interfacing (IR arrays, ultrasonic), power rails, and Tinkercad/Proteus simulation.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#22262a] font-mono text-[10px] text-[#9ca3af] uppercase">
                    CIRCUITS &amp; SENSORS
                  </div>
                </div>

                {/* Track 6: Research */}
                <div className="bg-[#181c20]/90 border border-[#2c3238] p-5 flex flex-col justify-between rounded-lg">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#e05638] block mb-1">
                      DOMAIN 06
                    </span>
                    <h4 className="font-heading font-bold text-lg text-[#f0f2f5] mb-2">
                      Robotics Research
                    </h4>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      Technical paper authorship, literature review, and advanced tactile perception research including the SuperTac multimodal artificial skin.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#22262a] font-mono text-[10px] text-[#9ca3af] uppercase">
                    R&amp;D PUBLICATIONS
                  </div>
                </div>

                {/* Track 7: Finance & Procurement */}
                <div className="bg-[#181c20]/90 border border-[#2c3238] p-5 flex flex-col justify-between rounded-lg">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#e05638] block mb-1">
                      DOMAIN 07
                    </span>
                    <h4 className="font-heading font-bold text-lg text-[#f0f2f5] mb-2">
                      Finance &amp; Procurement
                    </h4>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      Component budgeting, BOM tracking, and active sourcing with verified vendors: Hiraa Robotics, RoboKreeda, Potential Labs, and Leap Robots.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#22262a] font-mono text-[10px] text-[#9ca3af] uppercase">
                    VENDOR LOGISTICS
                  </div>
                </div>

                {/* Track 8: Troubleshooting */}
                <div className="bg-[#181c20]/90 border border-[#2c3238] p-5 flex flex-col justify-between rounded-lg">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#e05638] block mb-1">
                      DOMAIN 08
                    </span>
                    <h4 className="font-heading font-bold text-lg text-[#f0f2f5] mb-2">
                      Troubleshooting &amp; QA
                    </h4>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      Motor driver diagnostics (L298N/TB6612FNG), hardware isolation, soldering inspection, and pre-tournament bench testing.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#22262a] font-mono text-[10px] text-[#9ca3af] uppercase">
                    HARDWARE DEBUGGING
                  </div>
                </div>

              </div>
            </div>

            {/* Poster Footer CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-[#22262a]">
              <div className="font-sans text-sm text-[#9ca3af] max-w-xl leading-relaxed text-center sm:text-left">
                Open to all dedicated engineering undergraduates at VNRVJIET. Candidates are evaluated on technical curiosity, hands-on commitment, and collaborative problem-solving.
              </div>

              {/* High-Contrast Actuator Button */}
              <Link
                href="/cadre-intake"
                className="btn-actuator w-full sm:w-auto text-center font-mono text-xs tracking-wider"
              >
                <span>SUBMIT CANDIDACY DOSSIER</span>
                <span className="text-[#e05638]">→</span>
              </Link>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}
