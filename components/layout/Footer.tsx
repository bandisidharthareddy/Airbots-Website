"use client";

import React from "react";
import { Link } from "next-view-transitions";
import Image from "next/image";

export default function Footer() {
  const editorialNavColumns = [
    {
      heading: "PLATFORMS & HARDWARE",
      code: "FLT-01",
      links: [
        { label: "4-DOF Robotic Arm (AICTE IDEA Lab)", href: "/arsenal" },
        { label: "Precision Line Follower (1st Place)", href: "/arsenal" },
        { label: "All-Terrain Robo Racer (SRM AP Podium)", href: "/arsenal" },
        { label: "Autonomous Maze Solver (IIT H Finalist)", href: "/arsenal" },
        { label: "SuperTac Multimodal Skin Research", href: "/arsenal" },
      ],
    },
    {
      heading: "TELEMETRY & CONTROLS",
      code: "TLM-02",
      links: [
        { label: "Discrete 400Hz PID Control Loop", href: "/telemetry" },
        { label: "Bare-Metal ATmega328P Timer1 CTC", href: "/telemetry" },
        { label: "Embedded Servo & Motor Control", href: "/telemetry" },
        { label: "Vendor Logistics & Procurement Network", href: "/telemetry" },
      ],
    },
    {
      heading: "TOURNAMENTS & HONORS",
      code: "TRN-03",
      links: [
        { label: "Yukthi Hackathon BVRIT (1st Place)", href: "/arena" },
        { label: "Robotec 2025 MLRIT (1st Place LFR)", href: "/arena" },
        { label: "Infinitus 2026 SRM AP (2nd Place)", href: "/arena" },
        { label: "27-Podium Championship Archive", href: "/arena" },
      ],
    },
    {
      heading: "LABORATORY & CADRE",
      code: "DIR-04",
      links: [
        { label: "Room B-321 Hardware Foundry", href: "/#cadre" },
        { label: "Faculty & Student Directorate", href: "/#cadre" },
        { label: "Members Portal & Archive", href: "/portal" },
        { label: "8-Domain Recruitment Intake", href: "/cadre-intake" },
        { label: "Institutional Safety Charter", href: "/legal" },
      ],
    },
  ];

  return (
    <footer className="w-full airbots-glass-panel pt-20 pb-12 relative overflow-hidden border-t border-[#22262a] z-20 select-none">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 lg:pl-48 lg:pr-12 xl:pl-56 xl:pr-16 flex flex-col gap-16">
        
        {/* Top Institutional Header Band */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 border-b border-[#22262a] gap-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-[#131619] border border-[#2c3238] flex-shrink-0 relative shadow-md mt-1">
              <Image
                src="/images/airbots-logo-circle.png"
                alt="AIRBOTS Emblem"
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#e05638]" />
                <span className="font-mono text-xs text-[#9ca3af] uppercase tracking-[0.2em] font-semibold">
                  INSTITUTIONAL REPOSITORY · ROOM B-321
                </span>
              </div>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#f0f2f5] tracking-tight">
                AIRBOTS VNRVJIET
              </h2>
              <p className="font-sans text-sm text-[#9ca3af] mt-1 max-w-md">
                Department of Electronics &amp; Instrumentation Engineering, Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering &amp; Technology.
              </p>
              <div className="mt-2 flex items-center gap-3 text-xs font-mono text-[#9ca3af]">
                <span>FACULTY COORDINATOR: DR. SENTHIL KUMAR SELVARAJ</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end font-mono text-xs text-[#9ca3af] gap-1">
            <span className="text-[#f0f2f5] font-bold tracking-wider">
              GEOLOCATION: 17.5385° N, 78.3860° E
            </span>
            <span>HARDWARE FACILITY ROOM B-321</span>
            <span className="text-[#e05638] font-semibold mt-1">
              EST. 2025 · 27 AUTHENTIC COMPETITION RECORDS
            </span>
          </div>
        </div>

        {/* 4 Structured Editorial Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {editorialNavColumns.map((col) => (
            <div key={col.heading} className="flex flex-col gap-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#22262a]">
                <span className="font-mono text-xs font-bold text-[#f0f2f5] tracking-wider uppercase">
                  {col.heading}
                </span>
                <span className="font-mono text-[10px] text-[#e05638]">
                  {col.code}
                </span>
              </div>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-sans text-xs sm:text-sm text-[#9ca3af] hover:text-[#f0f2f5] hover:translate-x-1 transition-all inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Massive Editorial Watermark */}
        <div className="w-full flex justify-center items-center pointer-events-none select-none overflow-hidden my-4">
          <h1 className="font-heading font-black text-[15vw] leading-none text-[#f0f2f5] opacity-[0.025] tracking-tighter whitespace-nowrap">
            AIRBOTS FOUNDRY
          </h1>
        </div>

        {/* Colophon, Copyright & Legal Directive */}
        <div className="pt-8 border-t border-[#22262a] flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono text-[#6b7280]">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <span>© {new Date().getFullYear()} AIRBOTS VNRVJIET. ALL RIGHTS RESERVED.</span>
            <span className="hidden sm:inline text-[#22262a]">|</span>
            <span>HYDERABAD, TELANGANA, INDIA</span>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/legal"
              className="text-[#9ca3af] hover:text-[#f0f2f5] transition-colors underline underline-offset-4"
            >
              CLUB CHARTER &amp; SAFETY DIRECTIVE
            </Link>
            <Link
              href="/cadre-intake"
              className="text-[#e05638] hover:text-[#ff6432] transition-colors underline underline-offset-4 font-bold"
            >
              JOIN THE CADRE →
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
