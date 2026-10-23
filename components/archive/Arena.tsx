"use client";

import React, { useState, useMemo } from "react";


export interface LedgerRecord {
  id: string;
  code: string;
  name: string;
  category: "hackathon" | "robotics" | "project";
  categoryLabel: string;
  date: string;
  year: number;
  era: "founder" | "official"; // founder: 2023-2024, official: 2025-2026
  venue: string;
  result: string;
  placementType: "first" | "podium" | "finalist" | "participant" | "collaboration";
  highlight?: boolean;
}

const LEDGER_DATA: LedgerRecord[] = [
  // =========================================================================
  // HACKATHONS & INNOVATION CHALLENGES (14 Entries)
  // =========================================================================
  {
    id: "hack-01",
    code: "HACK // 2024.01",
    name: "YUKTHI NATIONAL LEVEL HACKATHON",
    category: "hackathon",
    categoryLabel: "Autonomous Systems & Hardware",
    date: "Apr 24, 2024",
    year: 2024,
    era: "founder",
    venue: "BVRIT Hyderabad",
    result: "01 // 1ST PLACE CHAMPION",
    placementType: "first",
    highlight: true,
  },
  {
    id: "hack-02",
    code: "HACK // 2025.01",
    name: "EMERGE 2025 NATIONAL LEVEL HACKATHON",
    category: "hackathon",
    categoryLabel: "Hardware R&D & Embedded Systems",
    date: "Apr 22, 2025",
    year: 2025,
    era: "official",
    venue: "VNRVJIET Campus",
    result: "01 // 1ST PLACE CHAMPION",
    placementType: "first",
    highlight: true,
  },
  {
    id: "hack-03",
    code: "HACK // 2025.02",
    name: "ELAN & NVISION SUSTAINABLE DEV HACKATHON",
    category: "hackathon",
    categoryLabel: "Sustainable Systems Engineering",
    date: "Jan 10-11, 2025",
    year: 2025,
    era: "official",
    venue: "IIT Hyderabad",
    result: "01 // 1ST PLACE CHAMPION",
    placementType: "first",
    highlight: true,
  },
  {
    id: "hack-04",
    code: "HACK // 2025.03",
    name: "FOUNDER’S ARENA PITCHING FEST",
    category: "hackathon",
    categoryLabel: "Venture Hardware Prototyping",
    date: "May 31, 2025",
    year: 2025,
    era: "official",
    venue: "WeWork, Hyderabad",
    result: "02 // 2ND PLACE RUNNER-UP",
    placementType: "podium",
  },
  {
    id: "hack-05",
    code: "HACK // 2023.01",
    name: "CONVERGENCE HARDWARE HACKATHON",
    category: "hackathon",
    categoryLabel: "Hardware Foundry Prototyping",
    date: "Jan 25, 2023",
    year: 2023,
    era: "founder",
    venue: "VNRVJIET Campus",
    result: "04 // 4TH PLACE",
    placementType: "finalist",
  },
  {
    id: "hack-06",
    code: "HACK // 2024.02",
    name: "TECHXCELERATE NATIONAL LEVEL HACKATHON",
    category: "hackathon",
    categoryLabel: "National Innovation Challenge",
    date: "Oct 09-10, 2024",
    year: 2024,
    era: "founder",
    venue: "BITS Pilani Hyderabad",
    result: "10 // NATIONAL WINNER (10TH PLACE)",
    placementType: "finalist",
  },
  {
    id: "hack-07",
    code: "HACK // 2023.02",
    name: "NASA SPACE APPS HACKATHON",
    category: "hackathon",
    categoryLabel: "Aerospace & Planetary Data Systems",
    date: "Aug 01, 2023",
    year: 2023,
    era: "founder",
    venue: "VNRVJIET / NASA Space Apps",
    result: "STATE LEVEL TOP 10",
    placementType: "finalist",
  },
  {
    id: "hack-08",
    code: "HACK // 2024.03",
    name: "ENGI 2025 NATIONAL LEVEL TECH FEST",
    category: "hackathon",
    categoryLabel: "National Innovation Grand Prix",
    date: "Oct 18-20, 2024",
    year: 2024,
    era: "founder",
    venue: "NIT Surathkal",
    result: "NATIONAL FINALISTS",
    placementType: "finalist",
  },
  {
    id: "hack-09",
    code: "HACK // 2025.04",
    name: "INNOVATHON 2.0",
    category: "hackathon",
    categoryLabel: "Hardware Innovation & IoT",
    date: "Jan 29-30, 2025",
    year: 2025,
    era: "official",
    venue: "VNRVJIET Campus",
    result: "FINALISTS",
    placementType: "finalist",
  },
  {
    id: "hack-10",
    code: "HACK // 2025.05",
    name: "TECHXCELERATE NATIONAL LEVEL HACKATHON",
    category: "hackathon",
    categoryLabel: "Automation & Embedded Systems",
    date: "Feb 09-10, 2025",
    year: 2025,
    era: "official",
    venue: "BITS Pilani Goa",
    result: "NATIONAL FINALISTS",
    placementType: "finalist",
  },
  {
    id: "hack-11",
    code: "HACK // 2024.04",
    name: "SMART INDIA HACKATHON (SIH 2024)",
    category: "hackathon",
    categoryLabel: "Nationwide Problem Statement",
    date: "Sep 30, 2024",
    year: 2024,
    era: "founder",
    venue: "Government of India",
    result: "CLEARED ROUND 01 (NATIONAL)",
    placementType: "participant",
  },
  {
    id: "hack-12",
    code: "HACK // 2024.05",
    name: "FLIPKART GRID 6.0 — ROBOTICS DIVISION",
    category: "hackathon",
    categoryLabel: "Autonomous Warehouse Robotics",
    date: "Oct 20, 2024",
    year: 2024,
    era: "founder",
    venue: "Online National Portal",
    result: "QUALIFIED ROUND 01 (NATIONALLY)",
    placementType: "participant",
  },
  {
    id: "hack-13",
    code: "HACK // 2023.03",
    name: "IOT SPRINT HACKATHON",
    category: "hackathon",
    categoryLabel: "Connected Sensor Architecture",
    date: "Oct 19-20, 2023",
    year: 2023,
    era: "founder",
    venue: "VNRVJIET Campus",
    result: "COMPLETED // PROTOTYPE BUILT",
    placementType: "participant",
  },
  {
    id: "hack-14",
    code: "HACK // 2024.06",
    name: "HACKSAVVY NATIONAL LEVEL HACKATHON",
    category: "hackathon",
    categoryLabel: "Hardware-Software Integration",
    date: "Mar 22, 2024",
    year: 2024,
    era: "founder",
    venue: "MGIT Hyderabad",
    result: "COMPLETED // DEPLOYED",
    placementType: "participant",
  },

  // =========================================================================
  // ROBOTICS & HARDWARE COMPETITIONS (10 Entries)
  // =========================================================================
  {
    id: "robo-01",
    code: "ROBO // 2024.01",
    name: "ROBOTEC 2025 LINE FOLLOWER ROBOT",
    category: "robotics",
    categoryLabel: "High-Frequency Optical Track",
    date: "Mar 29, 2024",
    year: 2024,
    era: "founder",
    venue: "MLRIT Hyderabad",
    result: "01 // 1ST PLACE CHAMPION (FASTEST LAP)",
    placementType: "first",
    highlight: true,
  },
  {
    id: "robo-02",
    code: "ROBO // 2026.01",
    name: "LINE FOLLOWING ROBOT AT INFINITUS 2026",
    category: "robotics",
    categoryLabel: "Autonomous Optical Track Solver",
    date: "Feb 25-28, 2026",
    year: 2026,
    era: "official",
    venue: "SRM AP",
    result: "02 // 2ND PLACE RUNNER-UP",
    placementType: "podium",
  },
  {
    id: "robo-03",
    code: "ROBO // 2026.02",
    name: "ROBO RACE COMPETITION AT INFINITUS 2026",
    category: "robotics",
    categoryLabel: "All-Terrain Racer & Obstacle Sprint",
    date: "Feb 25-28, 2026",
    year: 2026,
    era: "official",
    venue: "SRM AP",
    result: "02 // 2ND PLACE RUNNER-UP",
    placementType: "podium",
  },
  {
    id: "robo-04",
    code: "ROBO // 2025.01",
    name: "ELAN & NVISION MAZE SOLVER ROBOT",
    category: "robotics",
    categoryLabel: "Autonomous Labyrinth Grid",
    date: "Feb 23, 2025",
    year: 2025,
    era: "official",
    venue: "IIT Hyderabad",
    result: "04 // 4TH POSITION",
    placementType: "finalist",
  },
  {
    id: "robo-05",
    code: "ROBO // 2024.02",
    name: "CONNAISSANCE 2025 MAZE SOLVING ROBOT",
    category: "robotics",
    categoryLabel: "Pathfinding & Dead-Reckoning",
    date: "Apr 05, 2024",
    year: 2024,
    era: "founder",
    venue: "JNTU Hyderabad",
    result: "05 // 5TH PLACE",
    placementType: "finalist",
  },
  {
    id: "robo-06",
    code: "ROBO // 2026.03",
    name: "TECHFEST HYDERABAD ZONALS — IIT BOMBAY",
    category: "robotics",
    categoryLabel: "National Championship Qualifiers",
    date: "Oct 15, 2026",
    year: 2026,
    era: "official",
    venue: "JNTU Hyderabad",
    result: "OFFICIALLY INVITED // ZONAL SQUAD",
    placementType: "collaboration",
  },
  {
    id: "robo-07",
    code: "ROBO // 2024.03",
    name: "TECHNOXIAN WORLD ROBOTICS CHAMPIONSHIP",
    category: "robotics",
    categoryLabel: "Robo Race, LFR, Maze & Drone Rescue",
    date: "Jun 09-11, 2024",
    year: 2024,
    era: "founder",
    venue: "SRM Chennai",
    result: "MULTI-TRACK NATIONAL DEPLOYMENT",
    placementType: "participant",
  },
  {
    id: "robo-08",
    code: "ROBO // 2025.02",
    name: "QUARK 2025 LINE FOLLOWER COMPETITION",
    category: "robotics",
    categoryLabel: "Precision Optical Sprint Track",
    date: "Feb 09-10, 2025",
    year: 2025,
    era: "official",
    venue: "BITS Pilani Goa",
    result: "COMPLETED // ADVANCED TRACK",
    placementType: "participant",
  },
  {
    id: "robo-09",
    code: "ROBO // 2025.03",
    name: "ELAN & NVISION MAZE SOLVER TRIAL",
    category: "robotics",
    categoryLabel: "Autonomous Path Resolver",
    date: "Jan 10-11, 2025",
    year: 2025,
    era: "official",
    venue: "IIT Hyderabad",
    result: "COMPLETED // SEMI-FINAL ROUND",
    placementType: "participant",
  },
  {
    id: "robo-10",
    code: "ROBO // 2026.04",
    name: "ROBOVEDA 9.0 AT SUDHEE 2026",
    category: "robotics",
    categoryLabel: "LFR, Robo Race & Project Exposition",
    date: "Feb 17-18, 2026",
    year: 2026,
    era: "official",
    venue: "CBIT Hyderabad",
    result: "TRIPLE-TRACK PARTICIPATION",
    placementType: "participant",
  },

  // =========================================================================
  // PROJECTS, WORKSHOPS & RESEARCH (3 Entries)
  // =========================================================================
  {
    id: "proj-01",
    code: "PROJ // 2026.01",
    name: "IIT-BOMBAY E-YANTRA NATIONAL PROJECT",
    category: "project",
    categoryLabel: "Hardware-in-the-Loop Embedded Systems",
    date: "Jun 15, 2026",
    year: 2026,
    era: "official",
    venue: "IIT Bombay / VNRVJIET",
    result: "TECHNICAL COLLABORATION // HIL TESTBED",
    placementType: "collaboration",
  },
  {
    id: "proj-02",
    code: "PROJ // 2025.01",
    name: "AIRBOTS ROBOTICS WORKSHOP SERIES",
    category: "project",
    categoryLabel: "MCU Architecture & Kinematics",
    date: "May 01 - Jun 01, 2025",
    year: 2025,
    era: "official",
    venue: "Online / VNRVJIET",
    result: "LEAD INSTRUCTORS // APPRENTICE CADRE",
    placementType: "collaboration",
  },
  {
    id: "proj-03",
    code: "PROJ // 2025.02",
    name: "ROBOTIC ARM FINE-TUNING FOR AUTOMATION",
    category: "project",
    categoryLabel: "Industrial Motion & Pick-and-Place",
    date: "Jun 15 - Jul 12, 2025",
    year: 2025,
    era: "official",
    venue: "Xairo Tech",
    result: "INDUSTRIAL MOTION MODEL FINE-TUNED",
    placementType: "collaboration",
  },
];

export default function Arena() {
  const [activeCategory, setActiveCategory] = useState<"all" | "hackathon" | "robotics" | "project">("all");

  const filteredRecords = useMemo(() => {
    return LEDGER_DATA.filter((item) => {
      return activeCategory === "all" || item.category === activeCategory;
    });
  }, [activeCategory]);

  return (
    <section id="arena" className="w-full relative z-30 bg-void py-32 px-6 md:px-16">
      
      {/* SECTION HEADER */}
      <div className="max-w-[1400px] mx-auto mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-shinobi-card border border-chakra-orange/30 flex items-center justify-center p-2.5 [box-shadow:0_0_20px_rgba(255,107,0,0.25)] flex-shrink-0">
            <img
              src="/assets/naruto_svgs/Naruto_fourth_ninja_world_war.svg"
              alt="Grand Campaign Alliance Insignia"
              className="w-full h-full object-contain filter invert opacity-95"
            />
          </div>
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-sharingan-red uppercase block mb-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sharingan-red animate-pulse" />
              04 // ALLIANCE PROVING GROUND
            </span>
            <h2 className="font-serif text-5xl sm:text-7xl md:text-8xl text-editorial tracking-tight">
              Competitive Ledger
            </h2>
          </div>
        </div>
        <p className="font-mono text-xs text-editorial/60 max-w-sm leading-relaxed uppercase tracking-wider">
          27 verified tournament campaigns across national collegiate circuits and hardware hackathons.
        </p>
      </div>

      <div className="max-w-[1400px] mx-auto">
        {/* Category Filter Controls with Chakra Geometric Accents */}
        <div className="flex flex-wrap gap-4 mb-16 pb-6 border-b border-chakra-orange/20">
          {(["all", "hackathon", "robotics", "project"] as const).map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`group relative px-6 py-2.5 font-mono text-[11px] tracking-[0.2em] uppercase transition-all duration-300 flex items-center gap-2 border ${
                  isActive
                    ? "text-void bg-chakra-orange border-chakra-orange font-bold [box-shadow:0_0_20px_rgba(255,107,0,0.4)]"
                    : "text-editorial/70 hover:text-editorial bg-shinobi-card border-chakra-orange/20 hover:border-sharingan-red"
                }`}
              >
                <span
                  className={`w-2 h-2 bg-sharingan-red [clip-path:polygon(0_0,100%_50%,0_100%)] transition-transform ${
                    isActive ? "opacity-100 scale-100" : "opacity-0 group-hover:opacity-100 scale-75"
                  }`}
                />
                <span>{cat === "all" ? "ALL CAMPAIGNS [27]" : cat}</span>
              </button>
            );
          })}
        </div>

        {/* Ledger Table */}
        <div className="flex flex-col">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-12 pb-4 mb-2 border-b border-chakra-orange/20 font-mono text-[10px] text-editorial/50 tracking-[0.2em] uppercase">
            <div className="col-span-2">ID // ERA</div>
            <div className="col-span-5">TOURNAMENT // VENUE</div>
            <div className="col-span-3">CATEGORY SPEC</div>
            <div className="col-span-2 text-right">OUTCOME</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-editorial/5">
            {filteredRecords.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-1 md:grid-cols-12 py-5 group hover:bg-shinobi-card/80 transition-all items-baseline gap-2 md:gap-0 px-3 border-l-2 border-transparent hover:border-chakra-orange"
              >
                {/* Code & Era */}
                <div className="col-span-2 flex items-center gap-2 font-mono text-[11px]">
                  <span className="text-chakra-gold font-bold">[{row.code.replace(' // ', '-')}]</span>
                  <span className="text-[9px] text-editorial/50 tracking-wider uppercase">{row.era}</span>
                </div>

                {/* Name & Venue */}
                <div className="col-span-5 flex flex-col">
                  <span className="font-serif text-xl sm:text-2xl text-editorial group-hover:text-chakra-orange transition-colors tracking-tight">
                    {row.name}
                  </span>
                  <span className="font-mono text-[11px] text-editorial/60 mt-1">
                    {row.venue} // {row.date}
                  </span>
                </div>

                {/* Category Label */}
                <div className="col-span-3 font-mono text-[11px] text-editorial/70 tracking-wider uppercase">
                  {row.categoryLabel}
                </div>

                {/* Result */}
                <div className="col-span-2 md:text-right font-mono text-xs tracking-wider uppercase font-bold">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 ${
                      row.placementType === "first"
                        ? "text-sharingan-red bg-sharingan-red/10 border border-sharingan-red/30 [box-shadow:0_0_15px_rgba(255,30,39,0.2)]"
                        : "text-editorial/80"
                    }`}
                  >
                    {row.placementType === "first" && (
                      <img 
                        src="/assets/naruto_svgs/Konohagakure.svg" 
                        alt="Victory Mark" 
                        className="w-3.5 h-3.5 filter invert opacity-95 inline-block flex-shrink-0" 
                      />
                    )}
                    <span>{row.result}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ROBO ARENA 2.0 // HOME TURF SECTION */}
      <div id="turf" className="max-w-[1400px] mx-auto mt-40 pt-24 border-t border-chakra-orange/20">
        
        {/* Turf Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-2.5 h-2.5 bg-chakra-orange [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
              <span className="font-mono text-xs tracking-[0.25em] text-editorial/70 uppercase">
                HOME TURF // PROVING GROUNDS
              </span>
            </div>
            <h2 className="font-serif text-5xl sm:text-7xl md:text-8xl text-editorial tracking-tight">
              Robo Arena 2.0
            </h2>
          </div>

          <div className="flex flex-col gap-2 font-mono text-xs">
            <span className="text-chakra-orange tracking-widest uppercase font-semibold">
              SEPTEMBER 18TH & 19TH, 2026 // CO-ORGANIZED WITH IEEE
            </span>
            <span className="text-editorial/50 tracking-wider uppercase">
              6-HOUR NON-STOP ACTION ARENA // VNRVJIET CAMPUS
            </span>
          </div>
        </div>

        {/* 4 Turf Tracks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              trackNo: "01",
              bulletColor: "bg-sharingan-red",
              tag: "TRACK 01 // MAZE",
              title: "MICROMOUSE SOLVER",
              desc: "Complex 16x16 walled maze navigation demanding autonomous flood-fill algorithms, infrared wall sensing, and high-speed diagonal dashing.",
              spec: "SPEC // 16x16 GRID AUTONOMY",
              icon: "/assets/naruto_svgs/Sharingan_triple.svg",
            },
            {
              trackNo: "02",
              bulletColor: "bg-chakra-orange",
              tag: "TRACK 02 // COMBAT",
              title: "KINETIC IMPACT",
              desc: "Heavyweight destruction pit designed for high-RPM weapon systems, tungsten drum spinners, and kinetic energy dissipation inside a Hardox cage.",
              spec: "SPEC // HARDOX ENCLOSURE",
              icon: "/assets/naruto_svgs/Akatsuki_nuage.svg",
            },
            {
              trackNo: "03",
              bulletColor: "bg-chakra-gold",
              tag: "TRACK 03 // LFR",
              title: "HIGH-SPEED TRACK",
              desc: "Low-friction surface with sharp intersecting curves, acute turns, and crossover lines testing microsecond sensor polling limits and discrete PID damping.",
              spec: "SPEC // PID LOOP CORRECTION",
              icon: "/assets/naruto_svgs/Simbolo_konoha.svg",
            },
            {
              trackNo: "04",
              bulletColor: "bg-rinnegan-purple",
              tag: "TRACK 04 // SPRINT",
              title: "CIRCUIT RACING",
              desc: "Pure sprint trial across high-traction switchback pavement testing micro-controlled throttle curves, electronic differential steering, and straight speed.",
              spec: "SPEC // HIGH-SPEED LAP RECORD",
              icon: "/assets/naruto_svgs/Logo_academie_konoha.svg",
            },
          ].map((track) => (
            <div
              key={track.trackNo}
              className="flex flex-col justify-between min-h-[380px] bg-shinobi-card p-8 md:p-10 group hover:border-sharingan-red transition-all border border-chakra-orange/20 hover:[box-shadow:0_0_30px_rgba(255,30,39,0.25)] relative overflow-hidden"
            >
              {/* Subtle background track watermark */}
              <div className="absolute -right-4 -bottom-4 w-28 h-28 opacity-[0.05] group-hover:opacity-[0.14] transition-opacity pointer-events-none select-none">
                <img src={track.icon} alt="" className="w-full h-full object-contain filter invert" />
              </div>

              <div>
                {/* Header with tactical icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-3 ${track.bulletColor} rounded-full group-hover:scale-125 transition-transform duration-300`} />
                    <span className="font-mono text-[10px] tracking-[0.25em] text-editorial/60 uppercase">
                      {track.tag}
                    </span>
                  </div>
                  <div className="w-6 h-6 opacity-75 group-hover:opacity-100 transition-opacity">
                    <img src={track.icon} alt="" className="w-full h-full object-contain filter invert" />
                  </div>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-editorial tracking-tight mb-4 group-hover:text-chakra-orange transition-colors">
                  {track.title}
                </h3>

                <p className="font-mono text-xs text-editorial/75 leading-relaxed">
                  {track.desc}
                </p>
              </div>

              <div className="font-mono text-[10px] tracking-[0.2em] text-chakra-orange uppercase pt-6 border-t border-chakra-orange/20 mt-6 font-semibold">
                {track.spec}
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
