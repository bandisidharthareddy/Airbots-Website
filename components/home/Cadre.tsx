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
    <section id="cadre" className="w-full relative z-30 select-none">
      
      {/* =====================================================================
          PART 1: THE DIRECTORATE (TRANSLUCENT CONTINUOUS BACKGROUND)
          Left gutter lg:pl-48 xl:pl-56 guarantees ZERO text behind left rail
          ===================================================================== */}
      <div className="w-full bg-[#080e10]/84 backdrop-blur-md py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:pl-48 lg:pr-12 xl:pl-56 xl:pr-16 border-t border-b border-[#22262a]">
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
                INSTITUTIONAL CHARTER // EST. 2023
              </div>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-[#f0f2f5] mb-5 leading-snug tracking-tight">
                The Official Competitive Robotics Club of VNRVJIET.
              </h3>
              <p className="font-sans text-base text-[#9ca3af] leading-relaxed mb-4">
                Established in <span className="text-[#f0f2f5] font-semibold">2023</span> by undergraduate engineers and formally designated as the university&apos;s premier technical robotics laboratory in <span className="text-[#f0f2f5] font-semibold">2025</span>, AIRBOTS operates out of <span className="text-[#f0f2f5] font-semibold">Room B-321</span> as an active hardware and prototyping facility.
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
                <span className="font-mono font-bold text-2xl sm:text-3xl text-[#f0f2f5]">2023 → 2026</span>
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
              SWISS TABULAR DIRECTORATE TABLE (4 COLUMNS)
              ================================================================= */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#22262a]">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] text-[#9ca3af] uppercase block mb-2 font-semibold">
                  LEADERSHIP DIRECTORY // CADRE ROSTER
                </span>
                <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#f0f2f5] tracking-tight">
                  Team Leads &amp; Mentors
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
                    <th className="py-3.5 px-4 font-normal">DISCIPLINE &amp; ENGINEERING DOMAIN</th>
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

        </div>
      </div>

      {/* =====================================================================
          PART 2: RECRUITMENT INTAKE (TRANSLUCENT CONTINUOUS BACKGROUND)
          Left gutter lg:pl-48 xl:pl-56 guarantees ZERO text behind left rail
          ===================================================================== */}
      <div id="intake-section" className="w-full bg-[#080e10]/90 backdrop-blur-md text-[#f0f2f5] py-20 px-4 sm:px-8 md:px-12 lg:pl-48 lg:pr-12 xl:pl-56 xl:pr-16 border-t border-[#22262a]">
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

            {/* 4 Specialized Engineering Tracks */}
            <div>
              <span className="font-mono text-xs text-[#9ca3af] uppercase tracking-[0.16em] block mb-4 font-bold">
                OPEN SPECIALIZED DISCIPLINES &amp; WORKSTREAMS:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Track 1 */}
                <div className="bg-[#181c20]/90 border border-[#2c3238] p-5 flex flex-col justify-between rounded-lg">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#e05638] block mb-1">
                      TRACK 01
                    </span>
                    <h4 className="font-heading font-bold text-lg text-[#f0f2f5] mb-2">
                      Mechanical Dynamics
                    </h4>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      SolidWorks FEA modeling, 5-axis CNC machining, Hardox 500 armor welding, and high-impact torsional kinetic analysis.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#22262a] font-mono text-[10px] text-[#9ca3af] uppercase">
                    HARDWARE FABRICATION
                  </div>
                </div>

                {/* Track 2 */}
                <div className="bg-[#181c20]/90 border border-[#2c3238] p-5 flex flex-col justify-between rounded-lg">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#e05638] block mb-1">
                      TRACK 02
                    </span>
                    <h4 className="font-heading font-bold text-lg text-[#f0f2f5] mb-2">
                      Embedded Firmware
                    </h4>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      Bare-metal C/C++, 400Hz discrete PID state estimation, low-jitter timer interrupts, and STM32/ATmega hardware peripherals.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#22262a] font-mono text-[10px] text-[#9ca3af] uppercase">
                    CONTROLS &amp; FIRMWARE
                  </div>
                </div>

                {/* Track 3 */}
                <div className="bg-[#181c20]/90 border border-[#2c3238] p-5 flex flex-col justify-between rounded-lg">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#e05638] block mb-1">
                      TRACK 03
                    </span>
                    <h4 className="font-heading font-bold text-lg text-[#f0f2f5] mb-2">
                      Avionics &amp; Flight
                    </h4>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      Fixed-wing aerodynamic design, Pixhawk 6C / ArduPilot RTK mission planning, and 25km long-range RF telemetry links.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#22262a] font-mono text-[10px] text-[#9ca3af] uppercase">
                    AEROSPACE SYSTEMS
                  </div>
                </div>

                {/* Track 4 */}
                <div className="bg-[#181c20]/90 border border-[#2c3238] p-5 flex flex-col justify-between rounded-lg">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#e05638] block mb-1">
                      TRACK 04
                    </span>
                    <h4 className="font-heading font-bold text-lg text-[#f0f2f5] mb-2">
                      Computer Vision &amp; SLAM
                    </h4>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      Edge AI on NVIDIA Jetson, ROS2 navigation, LiDAR point cloud registration, and real-time autonomous obstacle mapping.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#22262a] font-mono text-[10px] text-[#9ca3af] uppercase">
                    AUTONOMOUS AI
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
