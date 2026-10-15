"use client";

import React from "react";
import Link from "next/link";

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

interface CadreMember {
  role: string;
  code: string;
  title: string;
  domain: string;
  status: string;
  division: string;
}

const CADRE_ROSTER: CadreMember[] = [
  {
    role: "FACULTY ADVISOR",
    code: "FAC-ADV",
    title: "Senior Faculty Mentor (Dept. of Electronics & Instrumentation)",
    domain: "Academic Guidance, Technical Peer Review & University Administration Interface",
    status: "FACULTY MENTOR",
    division: "DEPT. OF EIE",
  },
  {
    role: "CLUB PRESIDENT",
    code: "EXEC-01",
    title: "Chief Student Engineer",
    domain: "Robotics Operations, Tournament Architecture & Cross-Discipline Systems Integration",
    status: "ACTIVE LEAD",
    division: "OPERATIONS",
  },
  {
    role: "UAV & FLIGHT LEAD",
    code: "AERO-02",
    title: "Aerospace Avionics Lead",
    domain: "Fixed-Wing UAVs, Long-Range Telemetry Links & Autonomous Aerodynamic Stability",
    status: "ACTIVE LEAD",
    division: "AVIONICS",
  },
  {
    role: "MECHANICAL LEAD",
    code: "MECH-03",
    title: "Structural Dynamics Lead",
    domain: "Hardox Armor Shells, Finite Element Analysis (FEA) & 5-Axis CNC Precision Machining",
    status: "ACTIVE LEAD",
    division: "STRUCTURES",
  },
  {
    role: "FIRMWARE LEAD",
    code: "EMBD-04",
    title: "Embedded Systems Lead",
    domain: "Bare-Metal C/C++, 400Hz Discrete PID Control Loops & Low-Latency SPI/CAN Sensor Buses",
    status: "ACTIVE LEAD",
    division: "FIRMWARE",
  },
  {
    role: "AI & PERCEPTION LEAD",
    code: "NVAI-05",
    title: "Navigation & Robotics AI Lead",
    domain: "Edge Machine Vision, SLAM Trajectory Planning, Point-Cloud Processing & ROS2 Stacks",
    status: "ACTIVE LEAD",
    division: "AUTONOMY",
  },
  {
    role: "POWER SYSTEMS LEAD",
    code: "POWR-06",
    title: "High-Current Power Lead",
    domain: "Battery Management Systems, Inverter Thermal Dissipation & 6S-12S LiPo Distribution",
    status: "ACTIVE LEAD",
    division: "POWER",
  },
  {
    role: "FOUNDING COHORT",
    code: "FND-00",
    title: "Founding Engineers (Est. 2023)",
    domain: "Foundational System Architecture, Machine Tooling Acquisition & Laboratory Charter",
    status: "EST. 2023",
    division: "FOUNDING",
  },
];

export default function Cadre() {
  return (
    <section id="cadre" className="w-full relative z-30 bg-[#0b0d0e] py-20 sm:py-28 px-4 sm:px-8 md:px-12 border-b border-[#22262a]">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-16 sm:gap-24">
        
        {/* SECTION HEADER & EYEBROW */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#22262a]">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e05638]" />
              <span className="font-mono text-xs tracking-[0.2em] text-[#9ca3af] uppercase font-semibold">
                02 · LABORATORY ARCHITECTURE & PERSONNEL
              </span>
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl md:text-6xl text-[#f0f2f5] tracking-tight">
              The Cadre
            </h2>
          </div>
          <p className="font-sans text-sm text-[#9ca3af] max-w-md leading-relaxed">
            Operational directory, research infrastructure, and engineering leads presiding over Room B-321 at VNRVJIET Hyderabad.
          </p>
        </div>

        {/* ABOUT & DIVISION HISTORY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start pb-16 sm:pb-20 border-b border-[#22262a]">
          <div className="lg:col-span-8 flex flex-col justify-center">
            <div className="font-mono text-xs text-[#9ca3af] uppercase tracking-wider mb-3">
              INSTITUTIONAL CHARTER // EST. 2023
            </div>
            <h3 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-[#f0f2f5] mb-5 leading-snug tracking-tight">
              The Official Competitive Robotics Club of VNRVJIET.
            </h3>
            <p className="font-sans text-base text-[#9ca3af] leading-relaxed mb-4">
              Established in <span className="text-[#f0f2f5] font-semibold">2023</span> by passionate engineering undergraduates and formally designated as the university&apos;s premier technical robotics laboratory in <span className="text-[#f0f2f5] font-semibold">2025</span>, AIRBOTS operates out of <span className="text-[#f0f2f5] font-semibold">Room B-321</span> as an active hardware and prototyping facility.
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
              <p className="font-sans text-xs text-[#9ca3af] mt-1">Dept. of Electronics & Instrumentation Eng, VNRVJIET</p>
            </div>

            <div className="py-5">
              <span className="font-mono text-[11px] text-[#9ca3af] tracking-[0.2em] uppercase block mb-1">
                DIVISION TIMELINE
              </span>
              <span className="font-mono font-bold text-2xl sm:text-3xl text-[#f0f2f5]">2023 → 2026</span>
              <p className="font-sans text-xs text-[#9ca3af] mt-1">From Student Initiative to Official University Lab</p>
            </div>

            <div className="pt-5">
              <span className="font-mono text-[11px] text-[#9ca3af] tracking-[0.2em] uppercase block mb-1">
                TOURNAMENT PODIUMS
              </span>
              <span className="font-mono font-bold text-2xl sm:text-3xl text-[#f0f2f5]">27 Records</span>
              <p className="font-sans text-xs text-[#9ca3af] mt-1">National Wins, Podiums & Autonomous Accolades</p>
            </div>
          </div>
        </div>

        {/* CORE OBJECTIVES (STRATEGIC PILLARS - UNBOXED HORIZONTAL COLUMNS) */}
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

        {/* LEADERSHIP DIRECTORY (SWISS TABULAR ROSTER) */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#22262a]">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-[#9ca3af] uppercase block mb-2 font-semibold">
                LEADERSHIP DIRECTORY // CADRE ROSTER
              </span>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#f0f2f5] tracking-tight">
                Team Leads & Mentors
              </h3>
            </div>
            <span className="font-mono text-xs text-[#9ca3af]">
              OFFICIAL ROSTER // 2025–2026 CYCLE
            </span>
          </div>

          <div className="w-full overflow-x-auto border-t border-b border-[#22262a]">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-[#22262a] text-[11px] font-mono text-[#9ca3af] uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-normal">ROLE</th>
                  <th className="py-3.5 px-4 font-normal">LEAD ENGINEER / TITLE</th>
                  <th className="py-3.5 px-4 font-normal">DISCIPLINE & ENGINEERING DOMAIN</th>
                  <th className="py-3.5 px-4 font-normal text-right">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#22262a]">
                {CADRE_ROSTER.map((member) => (
                  <tr
                    key={member.role}
                    className="hover:bg-[#181c20] transition-colors duration-150 group"
                  >
                    <td className="py-4 px-4 align-top">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9ca3af]/40 group-hover:bg-[#e05638] transition-colors" />
                        <span className="font-mono text-xs font-semibold text-[#f0f2f5] tracking-wider">
                          {member.role}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-[#9ca3af] block mt-1 pl-3.5">
                        {member.code}
                      </span>
                    </td>
                    <td className="py-4 px-4 align-top">
                      <div className="font-sans font-semibold text-sm sm:text-base text-[#f0f2f5]">
                        {member.title}
                      </div>
                      <span className="font-mono text-[11px] text-[#9ca3af] block mt-0.5">
                        {member.division}
                      </span>
                    </td>
                    <td className="py-4 px-4 align-top">
                      <p className="font-sans text-xs sm:text-sm text-[#9ca3af] leading-relaxed max-w-xl">
                        {member.domain}
                      </p>
                    </td>
                    <td className="py-4 px-4 align-top text-right">
                      <span className="inline-block px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider uppercase border border-[#22262a] rounded bg-[#131619] text-[#f0f2f5]">
                        {member.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FUTURE VISION & FACILITY STATUS */}
        <div className="pt-12 border-t border-[#22262a] grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e05638]" />
                <span className="font-mono text-xs tracking-[0.2em] text-[#9ca3af] uppercase font-semibold">
                  LOOKING AHEAD // 2026 & BEYOND
                </span>
              </div>
              <blockquote className="font-heading font-medium text-xl sm:text-2xl md:text-3xl text-[#f0f2f5] leading-snug tracking-tight">
                &ldquo;Our mandate is to push the boundaries of collegiate engineering. AIRBOTS is expanding beyond collegiate contests into hands-on research in autonomous navigation, drone vision, and industrial robotics.&rdquo;
              </blockquote>
            </div>
            <div className="pt-6 mt-6 border-t border-[#22262a] flex items-center justify-between text-xs font-mono text-[#9ca3af]">
              <span>EXECUTIVE MANDATE · AIRBOTS VARSITY DIVISION</span>
              <span>LABORATORY ROOM B-321</span>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#131619] border border-[#22262a] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs text-[#9ca3af] uppercase tracking-wider pb-3 mb-3 border-b border-[#22262a]">
                FACILITY STATUS // ROOM B-321
              </div>
              <div className="divide-y divide-[#22262a]">
                <div className="py-3 flex items-center justify-between">
                  <span className="font-sans text-xs sm:text-sm text-[#9ca3af]">Lab Facility</span>
                  <span className="font-mono text-xs font-semibold text-[#f0f2f5]">OPERATIONAL</span>
                </div>
                <div className="py-3 flex items-center justify-between">
                  <span className="font-sans text-xs sm:text-sm text-[#9ca3af]">Next Campaign</span>
                  <span className="font-mono text-xs font-semibold text-[#f0f2f5]">ROBO ARENA 2.0</span>
                </div>
                <div className="py-3 flex items-center justify-between">
                  <span className="font-sans text-xs sm:text-sm text-[#9ca3af]">Recruitment Intake</span>
                  <span className="font-mono text-xs font-semibold text-[#e05638]">COHORT &apos;26 OPEN</span>
                </div>
                <div className="py-3 flex items-center justify-between">
                  <span className="font-sans text-xs sm:text-sm text-[#9ca3af]">Access Protocol</span>
                  <span className="font-mono text-xs text-[#9ca3af]">BADGE ACCESS</span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#22262a] flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#9ca3af]">AFFILIATION</span>
              <span className="font-mono text-[11px] text-[#f0f2f5]">VNRVJIET EIE DEPT</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
