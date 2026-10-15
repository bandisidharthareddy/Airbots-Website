"use client";

import React from "react";
import Link from "next/link";

interface Pillar {
  num: string;
  code: string;
  tag: string;
  title: string;
  desc: string;
  accent: string;
}

const STRATEGIC_PILLARS: Pillar[] = [
  {
    num: "01",
    code: "TRN-01",
    tag: "COMPETITIVE ROBOTICS",
    title: "National Tournaments",
    desc: "Build and program high-performance robots engineered to win national collegiate robotics tournaments across India.",
    accent: "text-[#ff8d51] border-[#ff8d51]/30 bg-[#ff8d51]/10",
  },
  {
    num: "02",
    code: "RND-02",
    tag: "RESEARCH & INNOVATION",
    title: "Hardware R&D",
    desc: "Experiment with custom sensor boards, specialized kinematics, and rapid iterative prototyping.",
    accent: "text-[#32a0a1] border-[#32a0a1]/30 bg-[#32a0a1]/10",
  },
  {
    num: "03",
    code: "FAB-03",
    tag: "HANDS-ON LEARNING",
    title: "Prototyping & Machining",
    desc: "Direct practical experience with CNC routing, 3D printing, laser cutting, and precision sheet metal fabrication.",
    accent: "text-[#8bd7d2] border-[#8bd7d2]/30 bg-[#8bd7d2]/10",
  },
  {
    num: "04",
    code: "SYS-04",
    tag: "TECHNICAL TRAINING",
    title: "Firmware & Autonomy",
    desc: "Train members in bare-metal C, discrete PID control, ROS2 integration, and real-time computer vision.",
    accent: "text-[#fff0c6] border-[#fff0c6]/30 bg-[#fff0c6]/10",
  },
];

interface CadreMember {
  role: string;
  title: string;
  domain: string;
  division: string;
}

const CADRE_ROSTER: CadreMember[] = [
  {
    role: "FACULTY ADVISOR",
    title: "Faculty Advisor",
    domain: "Senior Faculty Advisor • Dept. of Electronics & Instrumentation Engineering",
    division: "FACULTY MENTOR",
  },
  {
    role: "CLUB PRESIDENT",
    title: "Chief Student Lead",
    domain: "Robotics Operations, Tournament Strategy & Systems Integration",
    division: "EXECUTIVE",
  },
  {
    role: "UAV & FLIGHT LEAD",
    title: "Aerospace Flight Lead",
    domain: "Fixed-Wing UAVs, Aerodynamic Design & Telemetry Systems",
    division: "AEROSPACE",
  },
  {
    role: "MECHANICAL DESIGN LEAD",
    title: "Structural Dynamics Lead",
    domain: "Chassis Design, Finite Element Analysis & CNC Fabrication",
    division: "MECHANICAL",
  },
  {
    role: "EMBEDDED FIRMWARE LEAD",
    title: "Microcontroller Lead",
    domain: "Bare-Metal C/C++, Real-Time PID Loops & Sensor Interfacing",
    division: "FIRMWARE",
  },
  {
    role: "AI & NAVIGATION LEAD",
    title: "Perception & Autonomy Lead",
    domain: "Computer Vision, SLAM Trajectory Planning & ROS 2 Navigation",
    division: "ROBOTICS AI",
  },
  {
    role: "POWER SYSTEMS LEAD",
    title: "Power Electronics Lead",
    domain: "Battery Management Systems, High-Current Bus Architecture & ESCs",
    division: "POWER SYSTEMS",
  },
  {
    role: "FOUNDING COHORT",
    title: "Founding Engineers",
    domain: "Foundational System Architecture & Laboratory Infrastructure (Est. 2023)",
    division: "FOUNDING TEAM",
  },
];

export default function Cadre() {
  return (
    <section id="cadre" className="w-full relative z-30 bg-transparent py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-16 overflow-hidden">
      
      {/* SECTION HEADER */}
      <div className="max-w-[1400px] mx-auto mb-12 sm:mb-20 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#ff8d51]" />
            <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-[#8bd7d2] uppercase font-bold">
              05 TEAM LEADERSHIP
            </span>
          </div>
          <h2 className="font-heading font-bold text-4xl sm:text-6xl md:text-7xl text-white tracking-tight">
            The Team
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <p className="font-mono text-xs sm:text-sm text-[#fff0c6]/70 max-w-sm leading-relaxed tracking-wide">
            Workshop Room B-321 • Dept. of Electronics & Instrumentation Eng, VNRVJIET Hyderabad.
          </p>
        </div>
      </div>

      {/* ABOUT & DIVISION HISTORY */}
      <div className="max-w-[1400px] mx-auto mb-16 sm:mb-24 md:mb-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        <div className="lg:col-span-8 flex flex-col justify-center">
          <h3 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-white mb-4 sm:mb-6 leading-snug">
            The Official Competitive Robotics Club of VNRVJIET.
          </h3>
          <p className="font-mono text-xs sm:text-base text-[#fff0c6]/85 leading-relaxed mb-4 sm:mb-6">
            Established in <span className="text-[#ff8d51] font-bold">2023</span> by passionate engineering students and formally recognized as the official university robotics club in <span className="text-[#8bd7d2] font-bold">2025</span>, AIRBOTS operates out of <span className="text-white font-bold">Room B-321</span> as an active hardware and prototyping lab.
          </p>
          <p className="font-mono text-xs sm:text-sm text-[#fff0c6]/65 leading-relaxed">
            Our members collaborate across mechanical design, embedded firmware, high-speed motor controls, and drone systems to build winning robots for national collegiate competitions.
          </p>
        </div>

        {/* Quick Stats Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between border-l border-[#8bd7d2]/20 pl-6 sm:pl-8 py-2">
          <div className="pb-5">
            <span className="font-mono text-[10px] text-[#8bd7d2] tracking-[0.25em] uppercase block mb-1">
              PHYSICAL LAB
            </span>
            <span className="font-heading font-bold text-2xl sm:text-3xl text-white">Room B-321</span>
            <p className="font-mono text-xs text-[#fff0c6]/60 mt-1">EIE Dept, VNRVJIET Campus</p>
          </div>

          <div className="border-t border-[#8bd7d2]/15 py-5">
            <span className="font-mono text-[10px] text-[#8bd7d2] tracking-[0.25em] uppercase block mb-1">
              CLUB TIMELINE
            </span>
            <span className="font-heading font-bold text-2xl sm:text-3xl text-[#ff8d51]">2023 → 2026</span>
            <p className="font-mono text-xs text-[#fff0c6]/60 mt-1">From Student Initiative to Official Club</p>
          </div>

          <div className="border-t border-[#8bd7d2]/15 pt-5">
            <span className="font-mono text-[10px] text-[#8bd7d2] tracking-[0.25em] uppercase block mb-1">
              TOURNAMENT AWARDS
            </span>
            <span className="font-heading font-bold text-2xl sm:text-3xl text-[#32a0a1]">27 Records</span>
            <p className="font-mono text-xs text-[#fff0c6]/60 mt-1">National Wins & Podium Finishes</p>
          </div>
        </div>
      </div>

      {/* STRATEGIC PILLARS */}
      <div className="max-w-[1400px] mx-auto mb-28">
        <div className="mb-10">
          <span className="font-mono text-xs tracking-[0.25em] text-[#8bd7d2] uppercase block mb-2 font-bold">
            CORE OBJECTIVES
          </span>
          <h3 className="font-heading font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Our Focus Areas
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STRATEGIC_PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              className="clean-card p-6 sm:p-7 flex flex-col justify-between min-h-[290px]"
            >
              <div>
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#8bd7d2]/15">
                  <span className="font-mono text-xs text-[#ff8d51] font-bold">
                    PILLAR {pillar.num}
                  </span>
                  <span className="font-mono text-[10px] text-[#8bd7d2] tracking-widest">{pillar.code}</span>
                </div>

                <span className="font-mono text-[10px] text-[#8bd7d2] tracking-wider uppercase block mb-2">
                  {pillar.tag}
                </span>

                <h4 className="font-heading font-bold text-xl text-white mb-2 tracking-tight">
                  {pillar.title}
                </h4>

                <p className="font-mono text-xs text-[#fff0c6]/75 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-[#8bd7d2]/15 font-mono text-[10px] text-[#8bd7d2]/60 uppercase tracking-widest">
                ACTIVE PROGRAM
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CADRE ROSTER */}
      <div className="max-w-[1400px] mx-auto mb-28">
        <div className="mb-10 border-b border-[#8bd7d2]/15 pb-6">
          <span className="font-mono text-xs tracking-[0.25em] text-[#ff8d51] uppercase block mb-2 font-bold">
            06 LEADERSHIP DIRECTORY
          </span>
          <h3 className="font-heading font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Team Leads & Mentors
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CADRE_ROSTER.map((member) => (
            <div
              key={member.role}
              className="clean-card p-6 flex flex-col justify-between min-h-[240px]"
            >
              <div>
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#8bd7d2]/15">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#8bd7d2] uppercase font-semibold">
                    {member.role}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#32a0a1]" />
                </div>

                <h4 className="font-heading font-bold text-xl text-white mb-2 tracking-tight">
                  {member.title}
                </h4>

                <p className="font-mono text-xs text-[#fff0c6]/70 leading-relaxed">
                  {member.domain}
                </p>
              </div>

              <div className="font-mono text-[10px] tracking-[0.16em] text-[#8bd7d2]/70 uppercase pt-4 border-t border-[#8bd7d2]/15 flex justify-between items-center">
                <span>{member.division}</span>
                <span className="text-[#ff8d51] font-mono text-xs font-bold">ACTIVE</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FUTURE VISION */}
      <div className="max-w-[1400px] mx-auto pt-12 border-t border-[#8bd7d2]/15 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-8">
          <span className="font-mono text-xs tracking-[0.25em] text-[#ff8d51] uppercase block mb-3 flex items-center gap-2 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#ff8d51]" />
            LOOKING AHEAD • 2026 & BEYOND
          </span>
          <blockquote className="font-sans text-xl sm:text-3xl text-white font-medium leading-snug tracking-tight">
            “Our goal is to push the boundaries of student engineering. AIRBOTS is expanding beyond collegiate contests into hands-on research in autonomous navigation, drone vision, and industrial robotics.”
          </blockquote>
          <p className="font-mono text-xs text-[#8bd7d2] uppercase tracking-wider mt-5">
            — AIRBOTS Varsity Division • Lab Room B-321
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-2.5 font-mono text-xs clean-panel p-6">
          <div className="flex justify-between p-3 rounded bg-[#0c1618] border border-[#8bd7d2]/15">
            <span className="text-[#8bd7d2]/70 uppercase">LAB STATUS</span>
            <span className="text-white font-bold">OPERATIONAL</span>
          </div>
          <div className="flex justify-between p-3 rounded bg-[#0c1618] border border-[#8bd7d2]/15">
            <span className="text-[#8bd7d2]/70 uppercase">NEXT EVENT</span>
            <span className="text-[#fff0c6] font-semibold">ROBO ARENA 2.0</span>
          </div>
          <div className="flex justify-between p-3 rounded bg-[#0c1618] border border-[#8bd7d2]/15">
            <span className="text-[#8bd7d2]/70 uppercase">RECRUITMENT</span>
            <span className="text-[#ff8d51] font-bold">OPEN FOR APPLICANTS</span>
          </div>
        </div>
      </div>

    </section>
  );
}
