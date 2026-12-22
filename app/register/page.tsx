"use client";

import React, { useState, useMemo } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ExternalLink, Calendar, MapPin, Clock, Search } from "lucide-react";

interface UpcomingCompetition {
  id: string;
  code: string;
  month: "jan" | "feb" | "mar";
  monthLabel: string;
  name: string;
  organizer: string;
  date: string;
  deadline?: string;
  tracks: string[];
  url: string;
  platform: string;
  highlight?: boolean;
  urgent?: boolean;
}

const UPCOMING_COMPETITIONS: UpcomingCompetition[] = [
  // JANUARY 2027
  {
    id: "jan-01",
    code: "2027.01",
    month: "jan",
    monthLabel: "January 2027",
    name: "Shaastra 2027",
    organizer: "IIT Madras, Chennai",
    date: "Jan 2–6, 2027",
    deadline: "RoboRun Closed Dec 1, 2026 (Video: Dec 15)",
    tracks: [
      "RoboRun (LFR / Maze Solver)",
      "Caterpillar Autonomy",
      "Robowars (8kg / 15kg)",
      "AeroFest",
      "Nitro GP",
      "Roboceana (Hovercraft)",
      "Pixel2Path",
    ],
    url: "https://unstop.com/",
    platform: "Unstop",
    highlight: true,
    urgent: true,
  },
  {
    id: "jan-02",
    code: "2027.02",
    month: "jan",
    monthLabel: "January 2027",
    name: "Spider Race",
    organizer: "Avantika University, Ujjain",
    date: "Jan 7, 2027",
    tracks: ["Wireless Robo Race", "RC Car Obstacle Track"],
    url: "https://unstop.com/",
    platform: "Unstop",
    urgent: true,
  },
  {
    id: "jan-03",
    code: "2027.03",
    month: "jan",
    monthLabel: "January 2027",
    name: "Kshitij 2027",
    organizer: "IIT Kharagpur",
    date: "Jan 15–17, 2027",
    deadline: "Dec 31, 2026 (Sand Rover: Jan 5, 2027)",
    tracks: ["Laws of Motion (RC Plane)", "Sand Rover", "Robowars"],
    url: "https://ktj.in/",
    platform: "ktj.in",
    highlight: true,
    urgent: true,
  },
  {
    id: "jan-04",
    code: "2027.04",
    month: "jan",
    monthLabel: "January 2027",
    name: "FTC India Qualifiers",
    organizer: "Hyderabad & Bangalore",
    date: "HYD: Jan 16–17 | BLR: Jan 23–24, 2027",
    tracks: ["FIRST Tech Challenge", "Autonomous & TeleOp"],
    url: "https://firstrobotics.co.in/",
    platform: "firstrobotics.co.in",
  },
  {
    id: "jan-05",
    code: "2027.05",
    month: "jan",
    monthLabel: "January 2027",
    name: "ROBOTSAV 2027",
    organizer: "Jaipur",
    date: "Jan 20, 2027",
    tracks: ["Open-kit Robotics", "VEX Robotics"],
    url: "https://robotsav.org/",
    platform: "robotsav.org",
  },
  {
    id: "jan-06",
    code: "2027.06",
    month: "jan",
    monthLabel: "January 2027",
    name: "Techkriti 2027",
    organizer: "IIT Kanpur",
    date: "Jan 28–31, 2027",
    deadline: "Jan 3, 2027 (23:59 IST)",
    tracks: ["Robo Race", "IARC", "Drone Soccer", "Robowars"],
    url: "https://techkriti.org/",
    platform: "techkriti.org",
    highlight: true,
    urgent: true,
  },
  {
    id: "jan-07",
    code: "2027.07",
    month: "jan",
    monthLabel: "January 2027",
    name: "Mekathlon 3.0 Finals",
    organizer: "Bangalore",
    date: "Jan 31, 2027",
    tracks: ["Fastest Line Follower", "Autonomous Racer", "Robo Soccer", "Sumo"],
    url: "https://mekathlon.com/",
    platform: "mekathlon.com",
  },
  {
    id: "jan-08",
    code: "2027.08",
    month: "jan",
    monthLabel: "January 2027",
    name: "DD Robocon India 2027",
    organizer: "IIT Delhi (National Stage)",
    date: "Stage 1 Submissions",
    deadline: "Jan 31, 2027",
    tracks: ["Concept Note & Idea Solution", "ABU Robocon Qualifier"],
    url: "https://ddrobocon.iitd.ac.in/",
    platform: "iitd.ac.in",
    highlight: true,
  },

  // FEBRUARY 2027 (FEB 8–28)
  {
    id: "feb-01",
    code: "2027.09",
    month: "feb",
    monthLabel: "Feb 8–28, 2027",
    name: "Robotica 2027",
    organizer: "VIT Chennai",
    date: "Feb 12–13, 2027",
    deadline: "Jan 10, 2027 (Reg & Abstract)",
    tracks: ["Robo Race", "Line Following Robot (LFR)", "Robot Sumo", "Drone Race"],
    url: "https://robotica.org.in/",
    platform: "robotica.org.in",
    highlight: true,
    urgent: true,
  },
  {
    id: "feb-02",
    code: "2027.10",
    month: "feb",
    monthLabel: "Feb 8–28, 2027",
    name: "Champions Robotics League (CRL) 2027",
    organizer: "Coimbatore",
    date: "Feb 12–13, 2027",
    tracks: ["Autonomous Missions", "Drone Navigation", "Sumo", "Soccer"],
    url: "https://bigbodhiacademy.com/",
    platform: "bigbodhiacademy.com",
  },
  {
    id: "feb-03",
    code: "2027.11",
    month: "feb",
    monthLabel: "Feb 8–28, 2027",
    name: "India AI Fest 2027 — AI Robothon",
    organizer: "NMIT, Bengaluru",
    date: "Mid-Feb 2027",
    deadline: "Tasks: ~Feb 5, 2027",
    tracks: ["Autonomous Indoor Mobile Robots"],
    url: "https://nitte.edu.in/",
    platform: "nitte.edu.in",
  },
  {
    id: "feb-04",
    code: "2027.12",
    month: "feb",
    monthLabel: "Feb 8–28, 2027",
    name: "Robomania Season 4",
    organizer: "BVCOE, Navi Mumbai",
    date: "Feb 18, 2027",
    deadline: "Feb 15, 2027",
    tracks: ["Line Follower", "RC / Wireless Robo Race"],
    url: "https://unstop.com/",
    platform: "Unstop",
  },
  {
    id: "feb-05",
    code: "2027.13",
    month: "feb",
    monthLabel: "Feb 8–28, 2027",
    name: "Prometeo 7.0 — RoboWars",
    organizer: "IIT Jodhpur",
    date: "Feb 26–28, 2027",
    tracks: ["Combat Robotics (3 lb, 8 kg, 15 kg, 30 kg)"],
    url: "https://unstop.com/",
    platform: "Unstop",
    highlight: true,
  },
  {
    id: "feb-06",
    code: "2027.14",
    month: "feb",
    monthLabel: "Feb 8–28, 2027",
    name: "FTC India National Championship",
    organizer: "Pune",
    date: "Feb 2027",
    tracks: ["FIRST Tech Challenge Nationals"],
    url: "https://firstrobotics.co.in/",
    platform: "firstrobotics.co.in",
  },

  // MARCH 2027 (MAR 1–14)
  {
    id: "mar-01",
    code: "2027.15",
    month: "mar",
    monthLabel: "Mar 1–14, 2027",
    name: "TechRadiance 2027",
    organizer: "IIT Delhi",
    date: "Mar 13–14, 2027",
    tracks: [
      "Fastest LFR Championship",
      "Basic LFR",
      "Robo War",
      "Sumo",
      "Soccer",
    ],
    url: "https://techradiance.in/",
    platform: "techradiance.in",
    highlight: true,
  },
  {
    id: "mar-02",
    code: "2027.16",
    month: "mar",
    monthLabel: "Mar 1–14, 2027",
    name: "Robotics for Good Youth Challenge India",
    organizer: "New Delhi",
    date: "Mar 13, 2027",
    tracks: ["ITU National Robotics Challenge"],
    url: "https://www.itu.int/",
    platform: "itu.int",
  },
];

export default function RegisterPage() {
  const [activeMonth, setActiveMonth] = useState<"all" | "jan" | "feb" | "mar">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return UPCOMING_COMPETITIONS.filter((comp) => {
      const matchesMonth = activeMonth === "all" || comp.month === activeMonth;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        comp.name.toLowerCase().includes(q) ||
        comp.organizer.toLowerCase().includes(q) ||
        comp.tracks.some((t) => t.toLowerCase().includes(q));
      return matchesMonth && matchesSearch;
    }).sort((a, b) => Number(Boolean(b.urgent)) - Number(Boolean(a.urgent)));
  }, [activeMonth, searchQuery]);

  const counts = {
    all: UPCOMING_COMPETITIONS.length,
    jan: UPCOMING_COMPETITIONS.filter((c) => c.month === "jan").length,
    feb: UPCOMING_COMPETITIONS.filter((c) => c.month === "feb").length,
    mar: UPCOMING_COMPETITIONS.filter((c) => c.month === "mar").length,
  };

  return (
    <main className="w-full min-h-screen bg-transparent text-[#fff0c6] font-mono relative overflow-x-hidden">
      <Header />

      {/* Page Header */}
      <section className="pt-28 sm:pt-32 pb-8 sm:pb-12 px-4 sm:px-8 md:px-16 max-w-[1440px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 sm:pb-8 border-b border-[#8bd7d2]/20">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#ff8d51] animate-pulse" />
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-[#8bd7d2] uppercase font-bold">
                JAN — MAR 2027 // {UPCOMING_COMPETITIONS.length} SCHEDULED EVENTS
              </span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-6xl md:text-7xl text-white tracking-tight">
              Register for These
            </h1>
            <p className="font-mono text-xs sm:text-sm text-[#fff0c6]/70 mt-3 max-w-2xl">
              Upcoming national robotics competitions across India for January, February 8–28, and March 1–14, 2027. Direct registration links to official portals.
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="px-4 sm:px-8 md:px-16 pb-8 max-w-[1440px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div className="flex flex-wrap gap-2.5">
            {(
              [
                { key: "all", label: `ALL [${counts.all}]` },
                { key: "jan", label: `JAN 2027 [${counts.jan}]` },
                { key: "feb", label: `FEB 8–28 [${counts.feb}]` },
                { key: "mar", label: `MAR 1–14 [${counts.mar}]` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveMonth(tab.key)}
                className={`px-4 py-2 font-mono text-[11px] tracking-wider uppercase rounded-lg transition-all font-semibold ${
                  activeMonth === tab.key
                    ? "bg-[#ff8d51] text-[#0c1618] shadow-[0_2px_12px_rgba(255,141,81,0.35)]"
                    : "bg-[#0c1618] text-[#8bd7d2] hover:text-[#fff0c6] border border-[#8bd7d2]/20"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-3.5 h-3.5 text-[#8bd7d2]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search event, IIT, city, or track..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="clean-input w-full pl-10 pr-4 py-2.5 text-xs font-mono rounded-lg placeholder:text-[#fff0c6]/30"
            />
          </div>
        </div>
      </section>

      {/* Competition Cards */}
      <section className="px-4 sm:px-8 md:px-16 pb-24 sm:pb-32 max-w-[1440px] mx-auto relative z-10">
        {filtered.length === 0 ? (
          <div className="clean-card p-10 rounded-2xl text-center">
            <p className="text-sm text-[#fff0c6]/60">No competitions match your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((comp) => (
              <div
                key={comp.id}
                className={`clean-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between gap-5 hover:-translate-y-0.5 transition-all border ${
                  comp.urgent
                    ? "border-red-500/70 bg-red-950/20 shadow-[0_0_24px_rgba(239,68,68,0.12)]"
                    : "border-[#8bd7d2]/20"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
                    <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#8bd7d2] font-bold">
                      [{comp.code}] // {comp.monthLabel}
                    </span>
                    <div className="flex items-center gap-2">
                      {comp.urgent && (
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/40 font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                          DEADLINE SOON
                        </span>
                      )}
                      {comp.highlight && !comp.urgent && (
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#ff8d51]/15 text-[#ff8d51] border border-[#ff8d51]/30 font-bold">
                          FLAGSHIP
                        </span>
                      )}
                    </div>
                  </div>

                  <h2 className="font-heading font-bold text-xl sm:text-2xl text-white tracking-tight mb-2">
                    {comp.name}
                  </h2>

                  <div className="flex flex-col gap-1.5 text-xs text-[#fff0c6]/75 mb-4">
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#8bd7d2]" />
                      {comp.organizer}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#ff8d51]" />
                      {comp.date}
                    </span>
                    {comp.deadline && (
                      <span
                        className={`inline-flex items-center gap-2 font-bold ${
                          comp.urgent ? "text-red-400" : "text-[#ff8d51]"
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        Deadline: {comp.deadline}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {comp.tracks.map((track, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono px-2.5 py-1 rounded bg-[#0c1618] border border-[#8bd7d2]/15 text-[#fff0c6]/80"
                      >
                        {track}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#8bd7d2]/15 flex items-center justify-between gap-4">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8bd7d2]/80">
                    Portal: {comp.platform}
                  </span>
                  <a
                    href={comp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#ff8d51] text-[#0c1618] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#ffa06d] transition-colors"
                  >
                    Register
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
