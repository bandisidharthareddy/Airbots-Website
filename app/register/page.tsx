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
  urgent?: boolean;
}

const UPCOMING_COMPETITIONS: UpcomingCompetition[] = [
  {
    id: "jan-01",
    code: "2027.01",
    month: "jan",
    monthLabel: "January 2027",
    name: "Shaastra 2027",
    organizer: "IIT Madras, Chennai",
    date: "Jan 2–6, 2027",
    deadline: "RoboRun closed Dec 1, 2026 (Video: Dec 15)",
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
    urgent: true,
  },
  {
    id: "jan-04",
    code: "2027.04",
    month: "jan",
    monthLabel: "January 2027",
    name: "FTC India Qualifiers",
    organizer: "Hyderabad & Bangalore",
    date: "HYD: Jan 16–17 · BLR: Jan 23–24, 2027",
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
  },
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
    name: "India AI Fest 2027: AI Robothon",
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
    name: "Prometeo 7.0 RoboWars",
    organizer: "IIT Jodhpur",
    date: "Feb 26–28, 2027",
    tracks: ["Combat Robotics (3 lb, 8 kg, 15 kg, 30 kg)"],
    url: "https://unstop.com/",
    platform: "Unstop",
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
  {
    id: "mar-01",
    code: "2027.15",
    month: "mar",
    monthLabel: "Mar 1–14, 2027",
    name: "TechRadiance 2027",
    organizer: "IIT Delhi",
    date: "Mar 13–14, 2027",
    tracks: ["Fastest LFR Championship", "Basic LFR", "Robo War", "Sumo", "Soccer"],
    url: "https://techradiance.in/",
    platform: "techradiance.in",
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
    const q = searchQuery.toLowerCase();
    return UPCOMING_COMPETITIONS.filter((comp) => {
      const matchesMonth = activeMonth === "all" || comp.month === activeMonth;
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
    <main className="w-full min-h-screen bg-[#EAE8E1] text-[#050401] relative overflow-x-hidden">
      <Header />

      {/* Header */}
      <section className="pt-28 sm:pt-32 pb-10 px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1440px] mx-auto">
        <div className="pb-8 border-b border-[#050401]/15">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FC5130]" aria-hidden="true" />
            <span className="font-mono text-xs text-[#303036] tabular-nums">
              Jan to Mar 2027 · {UPCOMING_COMPETITIONS.length} events
            </span>
          </div>
          <h1 className="font-heading font-semibold text-4xl sm:text-6xl text-[#050401] tracking-tight">
            Register for these
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#303036] mt-3 max-w-2xl leading-relaxed">
            Scheduled national robotics competitions across India for January, February 8 to 28, and March 1 to 14, 2027. Events nearing deadline are pinned first in red.
          </p>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="px-5 sm:px-8 md:px-12 lg:px-16 pb-8 max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: "all", label: `All (${counts.all})` },
                { key: "jan", label: `Jan 2027 (${counts.jan})` },
                { key: "feb", label: `Feb 8–28 (${counts.feb})` },
                { key: "mar", label: `Mar 1–14 (${counts.mar})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveMonth(tab.key)}
                className={`px-3.5 py-1.5 font-sans text-xs font-medium rounded-lg transition-colors tabular-nums ${
                  activeMonth === tab.key
                    ? "bg-[#FC5130] text-[#EAE8E1]"
                    : "bg-[#EAE8E1] text-[#303036] hover:text-[#050401] border border-[#050401]/20"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="register-search" className="sr-only">
              Search competitions
            </label>
            <Search className="w-4 h-4 text-[#303036] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} aria-hidden="true" />
            <input
              id="register-search"
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#E0DDD4] border border-[#050401]/20 focus:border-[#FC5130] rounded-lg pl-9 pr-3 py-2 text-sm text-[#050401] placeholder-[#6b7280] outline-none transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Open-canvas hairline rows (red top accent for urgent deadlines) */}
      <section className="px-5 sm:px-8 md:px-12 lg:px-16 pb-24 max-w-[1440px] mx-auto">
        {filtered.length === 0 ? (
          <div className="py-12 border-t border-[#050401]/15 text-center font-sans text-sm text-[#303036]">
            No competitions match your search.
          </div>
        ) : (
          <div className="divide-y divide-[#050401]/15 border-t border-b border-[#050401]/15">
            {filtered.map((comp) => (
              <div
                key={comp.id}
                className={`py-7 flex flex-col lg:flex-row lg:items-start justify-between gap-6 ${
                  comp.urgent ? "border-l-2 border-l-[#ef4444] pl-5 -ml-5" : ""
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="font-mono text-xs text-[#303036] tabular-nums">
                      {comp.code} · {comp.monthLabel}
                    </span>
                    {comp.urgent && (
                      <span className="font-sans text-xs font-medium text-[#ef4444]">
                        Deadline soon
                      </span>
                    )}
                  </div>

                  <h2 className="font-heading font-semibold text-xl sm:text-2xl text-[#050401] tracking-tight mb-2">
                    {comp.name}
                  </h2>

                  <div className="flex flex-wrap gap-x-6 gap-y-1.5 font-sans text-xs sm:text-sm text-[#303036] mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#303036]" strokeWidth={1.5} aria-hidden="true" />
                      {comp.organizer}
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-[#303036]" strokeWidth={1.5} aria-hidden="true" />
                      {comp.date}
                    </span>
                    {comp.deadline && (
                      <span
                        className={`inline-flex items-center gap-1.5 tabular-nums ${
                          comp.urgent ? "text-[#ef4444] font-medium" : "text-[#FC5130]"
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        Deadline: {comp.deadline}
                      </span>
                    )}
                  </div>

                  <p className="font-sans text-xs text-[#303036] leading-relaxed">
                    {comp.tracks.join(" · ")}
                  </p>
                </div>

                <div className="flex items-center lg:flex-col lg:items-end justify-between gap-2 flex-shrink-0">
                  <a
                    href={comp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-sans text-xs font-medium transition-colors ${
                      comp.urgent
                        ? "bg-[#ef4444] hover:bg-[#dc2626] text-[#050401]"
                        : "bg-[#FC5130] hover:bg-[#e04224] text-[#EAE8E1]"
                    }`}
                  >
                    Register on {comp.platform}
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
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
