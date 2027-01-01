"use client";

import React, { useState, useMemo } from "react";
import { Link } from "next-view-transitions";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Compass, Shield, Gauge, Flag, Trophy, Search } from "lucide-react";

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
  { id: "hack-01", code: "HACK-2024.01", name: "Yukthi National Level Hackathon", category: "hackathon", categoryLabel: "Autonomous Systems & Hardware", date: "Apr 24, 2024", year: 2024, era: "founder", venue: "BVRIT Hyderabad", result: "1st place champion", placementType: "first", highlight: true },
  { id: "hack-02", code: "HACK-2025.01", name: "Emerge 2025 National Level Hackathon", category: "hackathon", categoryLabel: "Hardware R&D & Embedded Systems", date: "Apr 22, 2025", year: 2025, era: "official", venue: "VNRVJIET Campus", result: "1st place champion", placementType: "first", highlight: true },
  { id: "hack-03", code: "HACK-2025.02", name: "Elan & nVision Sustainable Dev Hackathon", category: "hackathon", categoryLabel: "Sustainable Systems Engineering", date: "Jan 10-11, 2025", year: 2025, era: "official", venue: "IIT Hyderabad", result: "1st place champion", placementType: "first", highlight: true },
  { id: "hack-04", code: "HACK-2025.03", name: "Founder's Arena Pitching Fest", category: "hackathon", categoryLabel: "Venture Hardware Prototyping", date: "May 31, 2025", year: 2025, era: "official", venue: "WeWork, Hyderabad", result: "2nd place runner-up", placementType: "podium" },
  { id: "hack-05", code: "HACK-2023.01", name: "Convergence Hardware Hackathon", category: "hackathon", categoryLabel: "Hardware Foundry Prototyping", date: "Jan 25, 2023", year: 2023, era: "founder", venue: "VNRVJIET Campus", result: "4th place", placementType: "finalist" },
  { id: "hack-06", code: "HACK-2024.02", name: "TechXcelerate National Level Hackathon", category: "hackathon", categoryLabel: "National Innovation Challenge", date: "Oct 09-10, 2024", year: 2024, era: "founder", venue: "BITS Pilani Hyderabad", result: "10th place (national)", placementType: "finalist" },
  { id: "hack-07", code: "HACK-2023.02", name: "NASA Space Apps Hackathon", category: "hackathon", categoryLabel: "Aerospace & Planetary Data Systems", date: "Aug 01, 2023", year: 2023, era: "founder", venue: "VNRVJIET / NASA Space Apps", result: "State level top 10", placementType: "finalist" },
  { id: "hack-08", code: "HACK-2024.03", name: "Engi 2025 National Level Tech Fest", category: "hackathon", categoryLabel: "National Innovation Grand Prix", date: "Oct 18-20, 2024", year: 2024, era: "founder", venue: "NIT Surathkal", result: "National finalists", placementType: "finalist" },
  { id: "hack-09", code: "HACK-2025.04", name: "Innovathon 2.0", category: "hackathon", categoryLabel: "Hardware Innovation & IoT", date: "Jan 29-30, 2025", year: 2025, era: "official", venue: "VNRVJIET Campus", result: "Finalists", placementType: "finalist" },
  { id: "hack-10", code: "HACK-2025.05", name: "TechXcelerate National Level Hackathon", category: "hackathon", categoryLabel: "Automation & Embedded Systems", date: "Feb 09-10, 2025", year: 2025, era: "official", venue: "BITS Pilani Goa", result: "National finalists", placementType: "finalist" },
  { id: "hack-11", code: "HACK-2024.04", name: "Smart India Hackathon (SIH 2024)", category: "hackathon", categoryLabel: "Nationwide Problem Statement", date: "Sep 30, 2024", year: 2024, era: "founder", venue: "Government of India", result: "Cleared round 1", placementType: "participant" },
  { id: "hack-12", code: "HACK-2024.05", name: "Flipkart GRID 6.0 (Robotics Division)", category: "hackathon", categoryLabel: "Autonomous Warehouse Robotics", date: "Oct 20, 2024", year: 2024, era: "founder", venue: "Online National Portal", result: "Qualified round 1", placementType: "participant" },
  { id: "hack-13", code: "HACK-2023.03", name: "IoT Sprint Hackathon", category: "hackathon", categoryLabel: "Connected Sensor Architecture", date: "Oct 19-20, 2023", year: 2023, era: "founder", venue: "VNRVJIET Campus", result: "Prototype built", placementType: "participant" },
  { id: "hack-14", code: "HACK-2024.06", name: "HackSavvy National Level Hackathon", category: "hackathon", categoryLabel: "Hardware-Software Integration", date: "Mar 22, 2024", year: 2024, era: "founder", venue: "MGIT Hyderabad", result: "Completed", placementType: "participant" },
  { id: "robo-01", code: "ROBO-2024.01", name: "Robotec 2025 Line Follower Robot", category: "robotics", categoryLabel: "High-Frequency Optical Track", date: "Mar 29, 2024", year: 2024, era: "founder", venue: "MLRIT Hyderabad", result: "1st place (fastest lap)", placementType: "first", highlight: true },
  { id: "robo-02", code: "ROBO-2026.01", name: "Line Following Robot at Infinitus 2026", category: "robotics", categoryLabel: "Autonomous Optical Track Solver", date: "Feb 25-28, 2026", year: 2026, era: "official", venue: "SRM AP", result: "2nd place runner-up", placementType: "podium" },
  { id: "robo-03", code: "ROBO-2026.02", name: "Robo Race at Infinitus 2026", category: "robotics", categoryLabel: "All-Terrain Racer & Obstacle Sprint", date: "Feb 25-28, 2026", year: 2026, era: "official", venue: "SRM AP", result: "2nd place runner-up", placementType: "podium" },
  { id: "robo-04", code: "ROBO-2025.01", name: "Elan & nVision Maze Solver Robot", category: "robotics", categoryLabel: "Autonomous Labyrinth Grid", date: "Feb 23, 2025", year: 2025, era: "official", venue: "IIT Hyderabad", result: "4th position", placementType: "finalist" },
  { id: "robo-05", code: "ROBO-2024.02", name: "Connaissance 2025 Maze Solving Robot", category: "robotics", categoryLabel: "Pathfinding & Dead-Reckoning", date: "Apr 05, 2024", year: 2024, era: "founder", venue: "JNTU Hyderabad", result: "5th place", placementType: "finalist" },
  { id: "robo-06", code: "ROBO-2026.03", name: "Techfest Hyderabad Zonals (IIT Bombay)", category: "robotics", categoryLabel: "National Championship Qualifiers", date: "Oct 15, 2026", year: 2026, era: "official", venue: "JNTU Hyderabad", result: "Zonal squad", placementType: "collaboration" },
  { id: "robo-07", code: "ROBO-2024.03", name: "TechnoXian World Robotics Championship", category: "robotics", categoryLabel: "Robo Race, LFR, Maze & Drone Rescue", date: "Jun 09-11, 2024", year: 2024, era: "founder", venue: "SRM Chennai", result: "Multi-track entry", placementType: "participant" },
  { id: "robo-08", code: "ROBO-2025.02", name: "Quark 2025 Line Follower Competition", category: "robotics", categoryLabel: "Precision Optical Sprint Track", date: "Feb 09-10, 2025", year: 2025, era: "official", venue: "BITS Pilani Goa", result: "Advanced track", placementType: "participant" },
  { id: "robo-09", code: "ROBO-2025.03", name: "Elan & nVision Maze Solver Trial", category: "robotics", categoryLabel: "Autonomous Path Resolver", date: "Jan 10-11, 2025", year: 2025, era: "official", venue: "IIT Hyderabad", result: "Semi-final round", placementType: "participant" },
  { id: "robo-10", code: "ROBO-2026.04", name: "Roboveda 9.0 at Sudhee 2026", category: "robotics", categoryLabel: "LFR, Robo Race & Project Exposition", date: "Feb 17-18, 2026", year: 2026, era: "official", venue: "CBIT Hyderabad", result: "Triple-track entry", placementType: "participant" },
  { id: "proj-01", code: "PROJ-2026.01", name: "IIT Bombay e-Yantra National Project", category: "project", categoryLabel: "Hardware-in-the-Loop Embedded Systems", date: "Jun 15, 2026", year: 2026, era: "official", venue: "IIT Bombay / VNRVJIET", result: "HIL collaboration", placementType: "collaboration" },
  { id: "proj-02", code: "PROJ-2025.01", name: "AIRBOTS Robotics Workshop Series", category: "project", categoryLabel: "MCU Architecture & Kinematics", date: "May 01 - Jun 01, 2025", year: 2025, era: "official", venue: "Online / VNRVJIET", result: "Lead instructors", placementType: "collaboration" },
  { id: "proj-03", code: "PROJ-2025.02", name: "Robotic Arm Fine-Tuning for Automation", category: "project", categoryLabel: "Industrial Motion & Pick-and-Place", date: "Jun 15 - Jul 12, 2025", year: 2025, era: "official", venue: "Xairo Tech", result: "Motion model tuned", placementType: "collaboration" },
];

const TRACKS = [
  {
    code: "Track 01",
    title: "Micromouse Solver",
    desc: "Autonomous flood-fill navigation through 16x16 walled grids with infrared wall proximity sensing.",
    spec: "16x16 grid",
    Icon: Compass,
  },
  {
    code: "Track 02",
    title: "Kinetic Impact Pit",
    desc: "Reinforced Hardox battle pit built for 6500 RPM weapon impact and severe shock dissipation.",
    spec: "60 kg class",
    Icon: Shield,
  },
  {
    code: "Track 03",
    title: "High-Speed LFR Track",
    desc: "Galvanized steel track with acute hairpin bends evaluated at 400Hz discrete PID correction cycles.",
    spec: "400 Hz PID",
    Icon: Gauge,
  },
  {
    code: "Track 04",
    title: "Circuit Racing",
    desc: "High-traction switchback course pushing electronic differential steering and top straight-line speed.",
    spec: "Closed circuit",
    Icon: Flag,
  },
];

export default function ArenaPage() {
  const [activeCategory, setActiveCategory] = useState<"all" | "hackathon" | "robotics" | "project">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRecords = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return LEDGER_DATA.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.venue.toLowerCase().includes(q) ||
        item.result.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="w-full min-h-screen bg-transparent text-[#050401] relative overflow-x-hidden">
      <Header />

      {/* Header */}
      <section className="pt-32 sm:pt-36 pb-12 px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#050401]/15">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FC5130]" aria-hidden="true" />
              <span className="font-mono text-xs text-[#303036] tabular-nums">
                {LEDGER_DATA.length} verified campaigns
              </span>
            </div>
            <h1 className="font-heading font-semibold text-4xl sm:text-6xl text-[#050401] tracking-tight">
              Tournaments &amp; Arenas
            </h1>
            <p className="font-sans text-sm sm:text-base text-[#303036] mt-3 max-w-2xl leading-relaxed">
              Competition ledger and host track specifications for Robo Arena 2.0 at VNRVJIET.
            </p>
          </div>

          <Link href="/register" className="clean-btn-primary w-full sm:w-auto min-h-[44px]">
            Register for 2027 events
          </Link>
        </div>
      </section>

      {/* Tracks (Distinct stone band) */}
      <section className="w-full bg-[#E0DDD4]/75 border-t-2 border-b-2 border-[#050401] py-16 sm:py-20">
        <div className="px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1440px] mx-auto">
        <div className="mb-8">
          <span className="font-mono text-xs text-[#303036] block mb-1">
            VNRVJIET Campus
          </span>
          <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#050401] tracking-tight">
            Robo Arena 2.0 tracks
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
          {TRACKS.map(({ code, title, desc, spec, Icon }) => (
            <div key={code} className="border-t border-[#050401]/20 pt-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-[#303036]">{code}</span>
                  <Icon className="w-4 h-4 text-[#303036]" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-[#050401] mb-2">{title}</h3>
                <p className="font-sans text-sm text-[#303036] leading-relaxed">{desc}</p>
              </div>
              <span className="font-mono text-xs text-[#FC5130]">{spec}</span>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* Ledger */}
      <section className="px-5 sm:px-8 md:px-12 lg:px-16 py-20 sm:py-24 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6 border-b border-[#050401]/15">
          <div>
            <span className="font-mono text-xs text-[#303036] block mb-1 tabular-nums">
              {filteredRecords.length} of {LEDGER_DATA.length} shown
            </span>
            <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#050401] tracking-tight">
              Competitive records ledger
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="arena-search" className="sr-only">
              Search tournaments
            </label>
            <Search className="w-4 h-4 text-[#303036] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} aria-hidden="true" />
            <input
              id="arena-search"
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#E0DDD4] border border-[#050401]/20 focus:border-[#FC5130] rounded-lg pl-9 pr-3 py-2 text-sm text-[#050401] placeholder-[#6b7280] outline-none transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto gap-2 py-5 -mx-5 px-5 sm:mx-0 sm:px-0 border-b border-[#050401]/15">
          {(["all", "hackathon", "robotics", "project"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 whitespace-nowrap min-h-[44px] sm:min-h-0 px-4 py-2 font-sans text-xs font-medium rounded-none transition-colors capitalize ${
                activeCategory === cat
                  ? "bg-[#FC5130] text-[#EAE8E1]"
                  : "bg-[#EAE8E1] text-[#303036] hover:text-[#050401] border border-[#050401]/20"
              }`}
            >
              {cat === "all" ? `All (${LEDGER_DATA.length})` : cat}
            </button>
          ))}
        </div>

        <div className="divide-y divide-[#050401]/15">
          <div className="hidden md:grid grid-cols-12 py-3 font-sans text-xs text-[#303036]">
            <div className="col-span-2">Code</div>
            <div className="col-span-5">Tournament and venue</div>
            <div className="col-span-3">Category</div>
            <div className="col-span-2 text-right">Result</div>
          </div>

          {filteredRecords.length === 0 ? (
            <div className="py-12 text-center font-sans text-sm text-[#303036]">
              No campaigns match your search.
            </div>
          ) : (
            filteredRecords.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-1 md:grid-cols-12 py-4 items-baseline gap-1.5 md:gap-0 hover:bg-[#050401]/[0.05] transition-colors"
              >
                <div className="col-span-2 font-mono text-xs text-[#303036] tabular-nums">
                  {row.code}
                </div>
                <div className="col-span-5 pr-4">
                  <span className="font-sans font-medium text-sm sm:text-base text-[#050401] block">
                    {row.name}
                  </span>
                  <span className="font-sans text-xs text-[#303036]">
                    {row.venue} · {row.date}
                  </span>
                </div>
                <div className="col-span-3 font-sans text-xs text-[#303036] pr-4">
                  {row.categoryLabel}
                </div>
                <div className="col-span-2 md:text-right font-sans text-xs">
                  <span
                    className={`inline-flex items-center gap-1.5 ${
                      row.placementType === "first"
                        ? "text-[#FC5130] font-medium"
                        : "text-[#050401]"
                    }`}
                  >
                    {row.placementType === "first" && (
                      <Trophy className="w-3.5 h-3.5 text-[#FC5130]" strokeWidth={1.5} aria-hidden="true" />
                    )}
                    <span>{row.result}</span>
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
