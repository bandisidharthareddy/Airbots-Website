"use client";

import React, { useState, useMemo } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export interface LedgerRecord {
  id: string;
  code: string;
  name: string;
  category: "hackathon" | "robotics" | "project";
  categoryLabel: string;
  date: string;
  year: number;
  era: "founder" | "official";
  venue: string;
  result: string;
  placementType: "first" | "podium" | "finalist" | "participant" | "collaboration";
  highlight?: boolean;
}

const LEDGER_DATA: LedgerRecord[] = [
  { id: "hack-01", code: "HACK // 2024.01", name: "YUKTHI NATIONAL LEVEL HACKATHON", category: "hackathon", categoryLabel: "Autonomous Systems & Hardware", date: "Apr 24, 2024", year: 2024, era: "founder", venue: "BVRIT Hyderabad", result: "01 // 1ST PLACE CHAMPION", placementType: "first", highlight: true },
  { id: "hack-02", code: "HACK // 2025.01", name: "EMERGE 2025 NATIONAL LEVEL HACKATHON", category: "hackathon", categoryLabel: "Hardware R&D & Embedded Systems", date: "Apr 22, 2025", year: 2025, era: "official", venue: "VNRVJIET Campus", result: "01 // 1ST PLACE CHAMPION", placementType: "first", highlight: true },
  { id: "hack-03", code: "HACK // 2025.02", name: "ELAN & NVISION SUSTAINABLE DEV HACKATHON", category: "hackathon", categoryLabel: "Sustainable Systems Engineering", date: "Jan 10-11, 2025", year: 2025, era: "official", venue: "IIT Hyderabad", result: "01 // 1ST PLACE CHAMPION", placementType: "first", highlight: true },
  { id: "hack-04", code: "HACK // 2025.03", name: "FOUNDER’S ARENA PITCHING FEST", category: "hackathon", categoryLabel: "Venture Hardware Prototyping", date: "May 31, 2025", year: 2025, era: "official", venue: "WeWork, Hyderabad", result: "02 // 2ND PLACE RUNNER-UP", placementType: "podium" },
  { id: "hack-05", code: "HACK // 2023.01", name: "CONVERGENCE HARDWARE HACKATHON", category: "hackathon", categoryLabel: "Hardware Foundry Prototyping", date: "Jan 25, 2023", year: 2023, era: "founder", venue: "VNRVJIET Campus", result: "04 // 4TH PLACE", placementType: "finalist" },
  { id: "hack-06", code: "HACK // 2024.02", name: "TECHXCELERATE NATIONAL LEVEL HACKATHON", category: "hackathon", categoryLabel: "National Innovation Challenge", date: "Oct 09-10, 2024", year: 2024, era: "founder", venue: "BITS Pilani Hyderabad", result: "10 // NATIONAL WINNER (10TH PLACE)", placementType: "finalist" },
  { id: "hack-07", code: "HACK // 2023.02", name: "NASA SPACE APPS HACKATHON", category: "hackathon", categoryLabel: "Aerospace & Planetary Data Systems", date: "Aug 01, 2023", year: 2023, era: "founder", venue: "VNRVJIET / NASA Space Apps", result: "STATE LEVEL TOP 10", placementType: "finalist" },
  { id: "hack-08", code: "HACK // 2024.03", name: "ENGI 2025 NATIONAL LEVEL TECH FEST", category: "hackathon", categoryLabel: "National Innovation Grand Prix", date: "Oct 18-20, 2024", year: 2024, era: "founder", venue: "NIT Surathkal", result: "NATIONAL FINALISTS", placementType: "finalist" },
  { id: "hack-09", code: "HACK // 2025.04", name: "INNOVATHON 2.0", category: "hackathon", categoryLabel: "Hardware Innovation & IoT", date: "Jan 29-30, 2025", year: 2025, era: "official", venue: "VNRVJIET Campus", result: "FINALISTS", placementType: "finalist" },
  { id: "hack-10", code: "HACK // 2025.05", name: "TECHXCELERATE NATIONAL LEVEL HACKATHON", category: "hackathon", categoryLabel: "Automation & Embedded Systems", date: "Feb 09-10, 2025", year: 2025, era: "official", venue: "BITS Pilani Goa", result: "NATIONAL FINALISTS", placementType: "finalist" },
  { id: "hack-11", code: "HACK // 2024.04", name: "SMART INDIA HACKATHON (SIH 2024)", category: "hackathon", categoryLabel: "Nationwide Problem Statement", date: "Sep 30, 2024", year: 2024, era: "founder", venue: "Government of India", result: "CLEARED ROUND 01 (NATIONAL)", placementType: "participant" },
  { id: "hack-12", code: "HACK // 2024.05", name: "FLIPKART GRID 6.0 — ROBOTICS DIVISION", category: "hackathon", categoryLabel: "Autonomous Warehouse Robotics", date: "Oct 20, 2024", year: 2024, era: "founder", venue: "Online National Portal", result: "QUALIFIED ROUND 01 (NATIONALLY)", placementType: "participant" },
  { id: "hack-13", code: "HACK // 2023.03", name: "IOT SPRINT HACKATHON", category: "hackathon", categoryLabel: "Connected Sensor Architecture", date: "Oct 19-20, 2023", year: 2023, era: "founder", venue: "VNRVJIET Campus", result: "COMPLETED // PROTOTYPE BUILT", placementType: "participant" },
  { id: "hack-14", code: "HACK // 2024.06", name: "HACKSAVVY NATIONAL LEVEL HACKATHON", category: "hackathon", categoryLabel: "Hardware-Software Integration", date: "Mar 22, 2024", year: 2024, era: "founder", venue: "MGIT Hyderabad", result: "COMPLETED // DEPLOYED", placementType: "participant" },
  { id: "robo-01", code: "ROBO // 2024.01", name: "ROBOTEC 2025 LINE FOLLOWER ROBOT", category: "robotics", categoryLabel: "High-Frequency Optical Track", date: "Mar 29, 2024", year: 2024, era: "founder", venue: "MLRIT Hyderabad", result: "01 // 1ST PLACE CHAMPION (FASTEST LAP)", placementType: "first", highlight: true },
  { id: "robo-02", code: "ROBO // 2026.01", name: "LINE FOLLOWING ROBOT AT INFINITUS 2026", category: "robotics", categoryLabel: "Autonomous Optical Track Solver", date: "Feb 25-28, 2026", year: 2026, era: "official", venue: "SRM AP", result: "02 // 2ND PLACE RUNNER-UP", placementType: "podium" },
  { id: "robo-03", code: "ROBO // 2026.02", name: "ROBO RACE COMPETITION AT INFINITUS 2026", category: "robotics", categoryLabel: "All-Terrain Racer & Obstacle Sprint", date: "Feb 25-28, 2026", year: 2026, era: "official", venue: "SRM AP", result: "02 // 2ND PLACE RUNNER-UP", placementType: "podium" },
  { id: "robo-04", code: "ROBO // 2025.01", name: "ELAN & NVISION MAZE SOLVER ROBOT", category: "robotics", categoryLabel: "Autonomous Labyrinth Grid", date: "Feb 23, 2025", year: 2025, era: "official", venue: "IIT Hyderabad", result: "04 // 4TH POSITION", placementType: "finalist" },
  { id: "robo-05", code: "ROBO // 2024.02", name: "CONNAISSANCE 2025 MAZE SOLVING ROBOT", category: "robotics", categoryLabel: "Pathfinding & Dead-Reckoning", date: "Apr 05, 2024", year: 2024, era: "founder", venue: "JNTU Hyderabad", result: "05 // 5TH PLACE", placementType: "finalist" },
  { id: "robo-06", code: "ROBO // 2026.03", name: "TECHFEST HYDERABAD ZONALS — IIT BOMBAY", category: "robotics", categoryLabel: "National Championship Qualifiers", date: "Oct 15, 2026", year: 2026, era: "official", venue: "JNTU Hyderabad", result: "OFFICIALLY INVITED // ZONAL SQUAD", placementType: "collaboration" },
  { id: "robo-07", code: "ROBO // 2024.03", name: "TECHNOXIAN WORLD ROBOTICS CHAMPIONSHIP", category: "robotics", categoryLabel: "Robo Race, LFR, Maze & Drone Rescue", date: "Jun 09-11, 2024", year: 2024, era: "founder", venue: "SRM Chennai", result: "MULTI-TRACK NATIONAL DEPLOYMENT", placementType: "participant" },
  { id: "robo-08", code: "ROBO // 2025.02", name: "QUARK 2025 LINE FOLLOWER COMPETITION", category: "robotics", categoryLabel: "Precision Optical Sprint Track", date: "Feb 09-10, 2025", year: 2025, era: "official", venue: "BITS Pilani Goa", result: "COMPLETED // ADVANCED TRACK", placementType: "participant" },
  { id: "robo-09", code: "ROBO // 2025.03", name: "ELAN & NVISION MAZE SOLVER TRIAL", category: "robotics", categoryLabel: "Autonomous Path Resolver", date: "Jan 10-11, 2025", year: 2025, era: "official", venue: "IIT Hyderabad", result: "COMPLETED // SEMI-FINAL ROUND", placementType: "participant" },
  { id: "robo-10", code: "ROBO // 2026.04", name: "ROBOVEDA 9.0 AT SUDHEE 2026", category: "robotics", categoryLabel: "LFR, Robo Race & Project Exposition", date: "Feb 17-18, 2026", year: 2026, era: "official", venue: "CBIT Hyderabad", result: "TRIPLE-TRACK PARTICIPATION", placementType: "participant" },
  { id: "proj-01", code: "PROJ // 2026.01", name: "IIT-BOMBAY E-YANTRA NATIONAL PROJECT", category: "project", categoryLabel: "Hardware-in-the-Loop Embedded Systems", date: "Jun 15, 2026", year: 2026, era: "official", venue: "IIT Bombay / VNRVJIET", result: "TECHNICAL COLLABORATION // HIL TESTBED", placementType: "collaboration" },
  { id: "proj-02", code: "PROJ // 2025.01", name: "AIRBOTS ROBOTICS WORKSHOP SERIES", category: "project", categoryLabel: "MCU Architecture & Kinematics", date: "May 01 - Jun 01, 2025", year: 2025, era: "official", venue: "Online / VNRVJIET", result: "LEAD INSTRUCTORS // APPRENTICE CADRE", placementType: "collaboration" },
  { id: "proj-03", code: "PROJ // 2025.02", name: "ROBOTIC ARM FINE-TUNING FOR AUTOMATION", category: "project", categoryLabel: "Industrial Motion & Pick-and-Place", date: "Jun 15 - Jul 12, 2025", year: 2025, era: "official", venue: "Xairo Tech", result: "INDUSTRIAL MOTION MODEL FINE-TUNED", placementType: "collaboration" },
];

export default function ArenaPage() {
  const [activeCategory, setActiveCategory] = useState<"all" | "hackathon" | "robotics" | "project">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRecords = useMemo(() => {
    return LEDGER_DATA.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const matchesSearch =
        searchQuery === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.result.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="w-full min-h-screen bg-transparent text-[#fff0c6] font-mono relative overflow-x-hidden select-none">
      <Header />

      {/* Top Header */}
      <section className="pt-28 sm:pt-32 pb-8 sm:pb-12 px-4 sm:px-8 md:px-16 max-w-[1440px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 sm:pb-8 border-b border-[#8bd7d2]/20">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#ff8d51]" />
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-[#8bd7d2] uppercase font-bold">
                COMPETITIVE ARENAS // 27 NATIONAL CAMPAIGNS
              </span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-6xl md:text-7xl text-white tracking-tight">
              Tournaments & Arenas
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/register"
              className="inline-flex items-center gap-2 bg-[#ff8d51] hover:bg-[#ffa06d] text-[#0c1618] font-mono text-xs font-bold uppercase tracking-wider rounded-xl px-4 sm:px-6 py-2.5 sm:py-3 transition-colors"
            >
              REGISTER FOR THESE →
            </a>
            <div className="flex items-center gap-3 bg-[#132225] border border-[#8bd7d2]/30 rounded-xl px-4 sm:px-6 py-2.5 sm:py-3 font-mono text-xs w-fit">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff8d51] animate-pulse" />
              <span className="text-[#fff0c6] font-bold text-xs">ROBO ARENA 2.0 HOSTING ACTIVE</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Turf Tracks Showcase */}
      <section className="px-4 sm:px-8 md:px-16 pb-16 sm:pb-20 max-w-[1440px] mx-auto relative z-10">
        <div className="mb-8">
          <span className="text-[10px] text-[#8bd7d2] tracking-[0.25em] uppercase block mb-2 font-bold">
            HOST TRACK BLUEPRINTS // VNRVJIET CAMPUS
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-4xl text-white tracking-tight">
            Robo Arena 2.0 Track Blueprints
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              track: "TRACK 01 // MAZE",
              title: "MICROMOUSE SOLVER",
              desc: "Autonomous flood-fill navigation through 16x16 walled grids with infrared wall proximity sensing.",
              spec: "16x16 GRID // CELL SPRINT",
              icon: "🧭",
              badgeColor: "text-[#8bd7d2]",
            },
            {
              track: "TRACK 02 // COMBAT",
              title: "KINETIC IMPACT PIT",
              desc: "Reinforced Hardox battle pit designed for 6500 RPM tungsten weapon impact and severe shock dissipation.",
              spec: "60KG CLASS // HARDOX ENCLOSURE",
              icon: "⚔️",
              badgeColor: "text-[#ff8d51]",
            },
            {
              track: "TRACK 03 // LFR",
              title: "HIGH-SPEED TRACK",
              desc: "Galvanized steel track with acute hairpin bends evaluated at 400Hz discrete PID correction cycles.",
              spec: "PID DAMPER // MAGNETIC DOWNFORCE",
              icon: "🏎️",
              badgeColor: "text-[#32a0a1]",
            },
            {
              track: "TRACK 04 // SPRINT",
              title: "CIRCUIT RACING",
              desc: "High-traction tarmac switchback course pushing electronic differential steering and top straight-line speed.",
              spec: "CLOSED CIRCUIT // LAP TIME MATRIX",
              icon: "🏁",
              badgeColor: "text-[#fff0c6]",
            },
          ].map((t, idx) => (
            <div
              key={idx}
              className="clean-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between min-h-[300px] hover:-translate-y-1 transition-all"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className={`text-[10px] font-mono tracking-widest uppercase font-bold ${t.badgeColor}`}>{t.track}</span>
                  <span className="text-xl">{t.icon}</span>
                </div>
                <h3 className="font-sans font-bold text-xl text-white tracking-tight mb-2.5">{t.title}</h3>
                <p className="font-mono text-xs text-[#fff0c6]/75 leading-relaxed">{t.desc}</p>
              </div>
              <span className="font-mono text-[10px] text-[#8bd7d2] uppercase tracking-wider pt-4 border-t border-[#8bd7d2]/15 mt-4">
                {t.spec}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Searchable Tournament Ledger */}
      <section className="px-4 sm:px-8 md:px-16 pb-20 sm:pb-32 max-w-[1440px] mx-auto relative z-10">
        <div className="clean-card p-5 sm:p-8 md:p-10 rounded-2xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 pb-8 border-b border-[#8bd7d2]/15">
            <div>
              <span className="text-[10px] text-[#ff8d51] tracking-[0.25em] uppercase block mb-1 font-bold">
                CAMPAIGN DATABASE // 27 TOURNAMENTS
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight">
                Competitive Records Ledger
              </h2>
            </div>

            {/* Live Search Bar */}
            <div className="w-full md:w-80">
              <input
                type="text"
                placeholder="Search tournament, venue, or award..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="clean-input w-full px-4 py-2.5 text-xs font-mono rounded-lg placeholder:text-[#fff0c6]/30"
              />
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap gap-2.5 mb-8">
            {(["all", "hackathon", "robotics", "project"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 font-mono text-[11px] tracking-wider uppercase rounded-lg transition-all font-semibold ${
                  activeCategory === cat
                    ? "bg-[#ff8d51] text-[#0c1618] shadow-[0_2px_12px_rgba(255,141,81,0.35)]"
                    : "bg-[#0c1618] text-[#8bd7d2] hover:text-[#fff0c6] border border-[#8bd7d2]/20"
                }`}
              >
                {cat === "all" ? `ALL CAMPAIGNS [${LEDGER_DATA.length}]` : cat}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="divide-y divide-[#8bd7d2]/10">
            <div className="hidden md:grid grid-cols-12 pb-3 font-mono text-[10px] text-[#8bd7d2]/70 uppercase tracking-wider font-semibold">
              <div className="col-span-2">CODE</div>
              <div className="col-span-5">TOURNAMENT // VENUE</div>
              <div className="col-span-3">CATEGORY SPEC</div>
              <div className="col-span-2 text-right">RESULT</div>
            </div>

            {filteredRecords.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-1 md:grid-cols-12 py-4 items-baseline gap-2 md:gap-0 hover:bg-[#0c1618]/50 transition-colors px-2 rounded cv-auto-card"
              >
                <div className="col-span-2 font-mono text-xs text-[#8bd7d2]">
                  [{row.code.replace(" // ", "-")}]
                </div>
                <div className="col-span-5">
                  <span className="font-sans font-bold text-base text-white block">
                    {row.name}
                  </span>
                  <span className="font-mono text-[11px] text-[#fff0c6]/50">
                    {row.venue} // {row.date}
                  </span>
                </div>
                <div className="col-span-3 font-mono text-xs text-[#fff0c6]/70">
                  {row.categoryLabel}
                </div>
                <div className="col-span-2 md:text-right font-mono text-xs font-bold">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded ${
                      row.placementType === "first"
                        ? "text-[#ff8d51] bg-[#ff8d51]/10 border border-[#ff8d51]/30 font-bold"
                        : "text-[#fff0c6]/80"
                    }`}
                  >
                    {row.placementType === "first" && <span>🏆</span>}
                    <span>{row.result}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
