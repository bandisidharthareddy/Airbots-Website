"use client";

import React, { useRef } from "react";
import { Link } from "next-view-transitions";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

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
              UNBOXED EDITORIAL LEADERSHIP PYRAMID
              Inspired by Apple Leadership & Linear — ZERO boxes, ZERO pill soup.
              Every portrait & name sits cleanly on the open canvas with generous space.
              ================================================================= */}
          <div className="flex flex-col gap-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <span className="font-mono text-[10px] tracking-[0.25em] text-white/45 uppercase block mb-2">
                  Leadership &amp; Governance
                </span>
                <h3 className="font-heading font-bold text-3xl sm:text-5xl text-[#f5f5f3] tracking-tight">
                  Team Leads &amp; Mentors
                </h3>
              </div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
                VNRVJIET · 2025–2026
              </span>
            </div>

            {(() => {
              const principal = CADRE_ROSTER.find((m) => m.code === "PRIN-VNR");
              const deans = CADRE_ROSTER.filter((m) => m.tier === "admin" && m.code !== "PRIN-VNR");
              const faculty = CADRE_ROSTER.filter((m) => m.tier === "faculty");
              const core = CADRE_ROSTER.filter((m) => m.tier === "core");
              const founders = CADRE_ROSTER.filter((m) => m.tier === "founders");

              const PortraitFrame = ({
                member,
                large,
              }: {
                member: CadreMember;
                large: boolean;
              }) => {
                const ref = useRef<HTMLDivElement>(null);
                const mx = useMotionValue(0);
                const my = useMotionValue(0);
                const sx = useSpring(mx, { stiffness: 260, damping: 24 });
                const sy = useSpring(my, { stiffness: 260, damping: 24 });
                const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
                const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7]);
                const glareX = useTransform(sx, [-0.5, 0.5], ["15%", "85%"]);
                const glareY = useTransform(sy, [-0.5, 0.5], ["15%", "85%"]);
                const glareBg = useTransform(
                  [glareX, glareY],
                  ([x, y]) =>
                    `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.22), transparent 60%)`
                );

                const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
                  if (!ref.current) return;
                  const r = ref.current.getBoundingClientRect();
                  mx.set((e.clientX - r.left) / r.width - 0.5);
                  my.set((e.clientY - r.top) / r.height - 0.5);
                };

                const handleLeave = () => {
                  mx.set(0);
                  my.set(0);
                };

                const sizeClass = large
                  ? "w-44 h-52 sm:w-52 sm:h-60"
                  : "w-36 h-44 sm:w-44 sm:h-52";

                if (!member.photo) {
                  return (
                    <motion.div
                      whileHover={{ y: -4, scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 300, damping: 22 }}
                      className={`${
                        large ? "w-44 h-44" : "w-28 h-28"
                      } rounded-full bg-white/[0.04] ring-1 ring-white/10 group-hover:ring-[#e05638]/50 mb-5 flex items-center justify-center transition-shadow duration-300`}
                    >
                      <span className="font-heading font-black text-2xl text-white/40 group-hover:text-white/80 tracking-tight transition-colors">
                        {member.title
                          .split(" ")
                          .filter((w) => w !== "&")
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join("")}
                      </span>
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    ref={ref}
                    onMouseMove={handleMove}
                    onMouseLeave={handleLeave}
                    style={{
                      rotateX,
                      rotateY,
                      transformPerspective: 900,
                      transformStyle: "preserve-3d",
                    }}
                    className={`relative ${sizeClass} overflow-hidden rounded-lg bg-[#141619] mb-5 ring-1 ring-white/15 group-hover:ring-[#e05638]/70 shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-shadow duration-300 will-change-transform`}
                  >
                    <img
                      src={member.photo}
                      alt={member.title}
                      className="w-full h-full object-cover object-top grayscale contrast-[1.18] brightness-[0.92] group-hover:grayscale-[0.2] group-hover:contrast-[1.06] group-hover:brightness-100 transition-all duration-500"
                    />
                    {/* Unified dark-studio color wash so mismatched backgrounds blend as one set */}
                    <div className="pointer-events-none absolute inset-0 bg-[#141619]/35 mix-blend-multiply group-hover:opacity-40 transition-opacity duration-500" />
                    <div className="pointer-events-none absolute inset-0 bg-[#e05638]/[0.08] mix-blend-color" />
                    {/* Matching bottom & edge vignette */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d0e]/80 via-transparent to-[#0b0d0e]/25" />
                    {/* Dynamic cursor sheen */}
                    <motion.div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: glareBg }}
                    />
                  </motion.div>
                );
              };

              const Person = ({
                member,
                large = false,
                showCreds = false,
                delay = 0,
              }: {
                member: CadreMember;
                large?: boolean;
                showCreds?: boolean;
                delay?: number;
              }) => (
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col items-center text-center"
                >
                  <PortraitFrame member={member} large={large} />

                  {/* Clean independent typography — zero wrapping box */}
                  <h4
                    className={`font-heading font-bold text-[#f5f5f3] tracking-tight leading-snug relative ${
                      large ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
                    }`}
                  >
                    {member.title}
                    <span className="block mx-auto mt-1 h-[1.5px] w-0 group-hover:w-10 bg-[#e05638] transition-all duration-300" />
                  </h4>

                  <p className="font-sans text-xs sm:text-sm text-white/60 group-hover:text-white/85 mt-1 transition-colors">
                    {member.role
                      .replace("—", "·")
                      .toLowerCase()
                      .replace(/\b\w/g, (c) => c.toUpperCase())}
                  </p>

                  {showCreds && member.credentials && (
                    <p className="font-sans text-xs text-white/40 leading-relaxed max-w-xs mt-2">
                      {member.credentials.split("·")[0].trim()}
                    </p>
                  )}

                  {(member.email || member.profileUrl) && (
                    <div className="flex items-center justify-center gap-3 mt-2.5 text-[11px] font-mono">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="text-white/35 hover:text-white/85 transition-colors"
                        >
                          {member.email}
                        </a>
                      )}
                      {member.profileUrl && (
                        <a
                          href={member.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-[#e05638] hover:text-white hover:translate-x-0.5 hover:-translate-y-0.5 transition-all"
                        >
                          ↗
                        </a>
                      )}
                    </div>
                  )}
                </motion.div>
              );

              const TierLabel = ({ text }: { text: string }) => (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center justify-center gap-4 mb-10"
                >
                  <span className="h-px w-10 bg-gradient-to-r from-transparent to-white/20" />
                  <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/40">
                    {text}
                  </span>
                  <span className="h-px w-10 bg-gradient-to-l from-transparent to-white/20" />
                </motion.div>
              );

              return (
                <div className="flex flex-col items-center gap-20 pt-2">
                  {/* APEX: PRINCIPAL */}
                  {principal && (
                    <div className="w-full max-w-sm">
                      <Person member={principal} large />
                    </div>
                  )}

                  {/* TIER 1: DEANS (4 ACROSS) */}
                  <div className="w-full">
                    <TierLabel text="Deans" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                      {deans.map((m, i) => (
                        <Person key={m.code} member={m} delay={i * 0.08} />
                      ))}
                    </div>
                  </div>

                  {/* TIER 2: DEPT. OF EIE FACULTY */}
                  <div className="w-full max-w-3xl">
                    <TierLabel text="Dept. of EIE · Faculty Advisory" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
                      {faculty.map((m, i) => (
                        <Person key={m.code} member={m} showCreds delay={i * 0.1} />
                      ))}
                    </div>
                  </div>

                  {/* TIER 3: CORE STUDENT COMMITTEE */}
                  <div className="w-full max-w-2xl">
                    <TierLabel text="Core Student Committee" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
                      {core.map((m, i) => (
                        <Person key={m.code} member={m} delay={i * 0.1} />
                      ))}
                    </div>
                  </div>

                  {/* BASE: STUDENT FOUNDERS */}
                  <div className="w-full max-w-sm">
                    <TierLabel text="Founders · Est. 2025" />
                    {founders.map((m) => (
                      <Person key={m.code} member={m} />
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
