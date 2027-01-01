"use client";

import React, { useState, useMemo } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ExternalLink, Calendar, MapPin, Clock, Search, CheckCircle2 } from "lucide-react";

interface UpcomingCompetition {
  id: string;
  code: string;
  month: "jan" | "feb" | "mar-apr";
  monthLabel: string;
  name: string;
  organizer: string;
  date: string;
  deadline: string;
  status: "urgent" | "open" | "stage1";
  requirements: string;
  tracks: string[];
  url: string;
  platform: string;
}

const UPCOMING_COMPETITIONS: UpcomingCompetition[] = [
  // URGENT / CLOSING SOON (PINNED FIRST)
  {
    id: "jan-06",
    code: "2027.01",
    month: "jan",
    monthLabel: "January 2027",
    name: "Techkriti 2027",
    organizer: "IIT Kanpur",
    date: "Jan 28–31, 2027",
    deadline: "Jan 3, 2027 (23:59 IST)",
    status: "urgent",
    requirements: "College/institute teams · Register online per event rulebook",
    tracks: ["Robo Race", "IARC", "Drone Soccer", "Robowars"],
    url: "https://techkriti.org/",
    platform: "techkriti.org",
  },
  {
    id: "jan-03",
    code: "2027.02",
    month: "jan",
    monthLabel: "January 2027",
    name: "Kshitij 2027 (Sand Rover)",
    organizer: "IIT Kharagpur",
    date: "Jan 15–17, 2027",
    deadline: "Jan 5, 2027 (Sand Rover)",
    status: "urgent",
    requirements: "Student teams · Follow event dimension & safety limits on ktj.in",
    tracks: ["Sand Rover", "Laws of Motion (RC Plane)", "Robowars"],
    url: "https://ktj.in/",
    platform: "ktj.in",
  },
  {
    id: "feb-01",
    code: "2027.03",
    month: "feb",
    monthLabel: "February 2027",
    name: "Robotica 2027",
    organizer: "VIT Chennai",
    date: "Feb 12–13, 2027",
    deadline: "Jan 10, 2027 (Reg & Abstract)",
    status: "urgent",
    requirements: "School & college teams · Abstract submission required before Jan 10",
    tracks: ["Robo Race", "LFR", "Robot Sumo", "Drone Race"],
    url: "https://robotica.org.in/",
    platform: "robotica.org.in",
  },

  // JANUARY 2027 (OPEN / UPCOMING)
  {
    id: "jan-04",
    code: "2027.04",
    month: "jan",
    monthLabel: "January 2027",
    name: "FTC India Qualifiers",
    organizer: "Hyderabad & Bangalore",
    date: "HYD: Jan 16–17 · BLR: Jan 23–24, 2027",
    deadline: "Check regional slots",
    status: "open",
    requirements: "FIRST Tech Challenge registered teams · Autonomous & TeleOp bot",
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
    deadline: "Open ahead of event",
    status: "open",
    requirements: "Open-kit & VEX robotics compliance · Student teams",
    tracks: ["Open-kit Robotics", "VEX Robotics"],
    url: "https://robotsav.org/",
    platform: "robotsav.org",
  },
  {
    id: "jan-07",
    code: "2027.06",
    month: "jan",
    monthLabel: "January 2027",
    name: "Mekathlon 3.0 Finals",
    organizer: "Bangalore",
    date: "Jan 31, 2027",
    deadline: "Open for qualified/final entries",
    status: "open",
    requirements: "Qualified student teams · Category-specific bot weight & size rules",
    tracks: ["Fastest LFR", "Autonomous Racer", "Robo Soccer", "Sumo"],
    url: "https://mekathlon.com/",
    platform: "mekathlon.com",
  },
  {
    id: "jan-08",
    code: "2027.07",
    month: "jan",
    monthLabel: "January 2027",
    name: "DD Robocon India 2027",
    organizer: "IIT Delhi (National Stage)",
    date: "Finals: Jul 1–4, 2027",
    deadline: "Concept Note: Jan 31, 2027",
    status: "stage1",
    requirements: "Pre-registered college teams + faculty advisor · Theme: Mustika Nusantara",
    tracks: ["Concept Note & Idea Solution", "ABU Robocon Qualifier"],
    url: "https://ddrobocon.iitd.ac.in/",
    platform: "iitd.ac.in",
  },

  // FEBRUARY 2027 (OPEN)
  {
    id: "feb-07",
    code: "2027.08",
    month: "feb",
    monthLabel: "February 2027",
    name: "AdaptBuildX (Hardware & AI Build)",
    organizer: "CampusCode / Adaption (Online)",
    date: "Rounds: Feb 5–12, 2027",
    deadline: "Feb 4, 2027",
    status: "open",
    requirements: "Free entry · Teams of 1–4 · Cross-college student teams allowed",
    tracks: ["Hardware/Software Integration", "AI Prototyping"],
    url: "https://unstop.com/",
    platform: "Unstop",
  },
  {
    id: "feb-02",
    code: "2027.09",
    month: "feb",
    monthLabel: "February 2027",
    name: "Champions Robotics League (CRL) 2027",
    organizer: "Coimbatore",
    date: "Feb 12–13, 2027",
    deadline: "Open ahead of event",
    status: "open",
    requirements: "Student teams · Track-specific drone/bot safety clearance",
    tracks: ["Autonomous Missions", "Drone Navigation", "Sumo", "Soccer"],
    url: "https://bigbodhiacademy.com/",
    platform: "bigbodhiacademy.com",
  },
  {
    id: "feb-03",
    code: "2027.10",
    month: "feb",
    monthLabel: "February 2027",
    name: "India AI Fest 2027: AI Robothon",
    organizer: "NMIT, Bengaluru",
    date: "Mid-Feb 2027",
    deadline: "Tasks release: ~Feb 5, 2027",
    status: "open",
    requirements: "College teams · Autonomous indoor mobile robot hardware",
    tracks: ["Autonomous Indoor Mobile Robots"],
    url: "https://nitte.edu.in/",
    platform: "nitte.edu.in",
  },
  {
    id: "feb-04",
    code: "2027.11",
    month: "feb",
    monthLabel: "February 2027",
    name: "Robomania Season 4",
    organizer: "BVCOE, Navi Mumbai",
    date: "Feb 18, 2027",
    deadline: "Feb 15, 2027 (Online Screening)",
    status: "open",
    requirements: "School/UG/PG students · Round 1 bot photo & video screening required",
    tracks: ["Line Follower", "RC / Wireless Robo Race"],
    url: "https://unstop.com/",
    platform: "Unstop",
  },
  {
    id: "feb-05",
    code: "2027.12",
    month: "feb",
    monthLabel: "February 2027",
    name: "Prometeo 7.0 RoboWars",
    organizer: "IIT Jodhpur",
    date: "Feb 26–28, 2027",
    deadline: "Open via Unstop",
    status: "open",
    requirements: "College/institute teams · Offline RC combat bot in weight bracket",
    tracks: ["3 lb", "8 kg", "15 kg", "30 kg Combat Robotics"],
    url: "https://unstop.com/",
    platform: "Unstop",
  },
  {
    id: "feb-06",
    code: "2027.13",
    month: "feb",
    monthLabel: "February 2027",
    name: "FTC India National Championship",
    organizer: "Pune",
    date: "Feb 2027",
    deadline: "Qualifiers-based entry",
    status: "open",
    requirements: "Qualified teams from Hyderabad / Bangalore FTC regionals",
    tracks: ["FIRST Tech Challenge Nationals"],
    url: "https://firstrobotics.co.in/",
    platform: "firstrobotics.co.in",
  },

  // MARCH – APRIL 2027 (OPEN)
  {
    id: "mar-03",
    code: "2027.14",
    month: "mar-apr",
    monthLabel: "Mar–Apr 2027",
    name: "Cognizance 2027",
    organizer: "IIT Roorkee",
    date: "Mar 12–14, 2027",
    deadline: "Open Jan–Feb 2027",
    status: "open",
    requirements: "College teams · Abstract/design submission for select tracks",
    tracks: ["Crawl-o-Tron", "Sky Maneuver (Drone)", "Autonomous Pathfinders"],
    url: "https://cognizance.org.in/",
    platform: "cognizance.org.in",
  },
  {
    id: "mar-01",
    code: "2027.15",
    month: "mar-apr",
    monthLabel: "Mar–Apr 2027",
    name: "TechRadiance 2027 (National & World Cup)",
    organizer: "E-Cell, IIT Delhi",
    date: "Nationals: Mar 13–14 · Int'l: Apr 24, 2027",
    deadline: "Open ahead of finals",
    status: "open",
    requirements: "Student teams · Zonal/direct slots per category rulebook",
    tracks: ["Fastest LFR", "Basic LFR", "Robo War", "Sumo", "Soccer"],
    url: "https://techradiance.in/",
    platform: "techradiance.in",
  },
  {
    id: "mar-02",
    code: "2027.16",
    month: "mar-apr",
    monthLabel: "Mar–Apr 2027",
    name: "Robotics for Good Youth Challenge India",
    organizer: "New Delhi (ITU & IIT Delhi / IHFC)",
    date: "Mar 13, 2027",
    deadline: "Open via ITU portal",
    status: "open",
    requirements: "Youth student teams · Humanitarian / health emergency robot theme",
    tracks: ["ITU National Robotics Challenge"],
    url: "https://www.itu.int/",
    platform: "itu.int",
  },
];

export default function RegisterPage() {
  const [activeFilter, setActiveFilter] = useState<"all" | "urgent" | "jan" | "feb" | "mar-apr">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return UPCOMING_COMPETITIONS.filter((comp) => {
      const matchesTab =
        activeFilter === "all" ||
        (activeFilter === "urgent" ? comp.status === "urgent" : comp.month === activeFilter);
      const matchesSearch =
        !q ||
        comp.name.toLowerCase().includes(q) ||
        comp.organizer.toLowerCase().includes(q) ||
        comp.requirements.toLowerCase().includes(q) ||
        comp.tracks.some((t) => t.toLowerCase().includes(q));
      return matchesTab && matchesSearch;
    }).sort((a, b) => Number(b.status === "urgent") - Number(a.status === "urgent"));
  }, [activeFilter, searchQuery]);

  const counts = {
    all: UPCOMING_COMPETITIONS.length,
    urgent: UPCOMING_COMPETITIONS.filter((c) => c.status === "urgent").length,
    jan: UPCOMING_COMPETITIONS.filter((c) => c.month === "jan").length,
    feb: UPCOMING_COMPETITIONS.filter((c) => c.month === "feb").length,
    "mar-apr": UPCOMING_COMPETITIONS.filter((c) => c.month === "mar-apr").length,
  };

  return (
    <main className="w-full min-h-screen concrete-surface text-[#050401] relative overflow-x-hidden">
      <Header />

      {/* Page Header */}
      <section className="pt-32 sm:pt-36 pb-12 px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1440px] mx-auto">
        <div className="pb-8 border-b-2 border-[#050401]">
          <div className="inline-flex items-center gap-2 mb-4 bg-[#FC5130] text-[#EAE8E1] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] tabular-nums">
            {counts.all} OPEN &amp; UPCOMING · JAN–APR 2027
          </div>
          <h1 className="font-heading font-bold text-4xl sm:text-6xl text-[#050401] tracking-[-0.035em]">
            Register for competitions
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#303036] mt-3 max-w-2xl leading-relaxed">
            Upcoming national robotics competitions currently open for registration with key requirements and deadlines. Deadlines closing soon are pinned first in tomato red.
          </p>
        </div>
      </section>

      {/* Filters & Search (distinct band) */}
      <section className="w-full bg-[#E0DDD4]/75 border-b-2 border-[#050401] py-6">
        <div className="px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
          <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto gap-2 pb-1 -mx-5 px-5 sm:mx-0 sm:px-0">
            {(
              [
                { key: "all", label: `All (${counts.all})` },
                { key: "urgent", label: `Closing soon (${counts.urgent})` },
                { key: "jan", label: `Jan (${counts.jan})` },
                { key: "feb", label: `Feb (${counts.feb})` },
                { key: "mar-apr", label: `Mar–Apr (${counts["mar-apr"]})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={`flex-shrink-0 whitespace-nowrap min-h-[44px] sm:min-h-0 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider border transition-colors tabular-nums ${
                  activeFilter === tab.key
                    ? tab.key === "urgent"
                      ? "bg-[#FC5130] border-[#050401] text-[#EAE8E1]"
                      : "bg-[#050401] border-[#050401] text-[#EAE8E1]"
                    : "bg-[#E0DDD4] border-[#050401]/25 text-[#050401] hover:border-[#050401]"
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
            <Search className="w-4 h-4 text-[#303036] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.75} aria-hidden="true" />
            <input
              id="register-search"
              type="text"
              placeholder="Search event, city, or track"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="clean-input w-full pl-9 pr-3 py-2 text-sm"
            />
          </div>
        </div>
        </div>
      </section>

      {/* Competition List */}
      <section className="px-5 sm:px-8 md:px-12 lg:px-16 py-12 sm:py-16 max-w-[1440px] mx-auto">
        {filtered.length === 0 ? (
          <div className="py-12 border-t border-[#050401]/20 text-center font-sans text-sm text-[#303036]">
            No competitions match your search.
          </div>
        ) : (
          <div className="divide-y divide-[#050401]/15 border-t-2 border-b-2 border-[#050401]">
            {filtered.map((comp) => (
              <div
                key={comp.id}
                className={`py-7 px-4 sm:px-6 flex flex-col lg:flex-row lg:items-start justify-between gap-6 transition-colors ${
                  comp.status === "urgent"
                    ? "liquid-tomato border-l-4 border-l-[#FC5130]"
                    : "bg-[#EAE8E1]/75 hover:bg-[#E0DDD4]/90"
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="font-mono text-xs text-[#303036] tabular-nums">
                      {comp.code} · {comp.monthLabel}
                    </span>
                    {comp.status === "urgent" && (
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-[#FC5130] text-[#EAE8E1]">
                        Deadline soon
                      </span>
                    )}
                    {comp.status === "stage1" && (
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-[#30BCED] text-[#050401]">
                        Stage 1 open
                      </span>
                    )}
                  </div>

                  <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#050401] tracking-[-0.02em] mb-2">
                    {comp.name}
                  </h2>

                  <div className="flex flex-wrap gap-x-6 gap-y-1.5 font-sans text-xs sm:text-sm text-[#303036] mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#050401]" strokeWidth={1.75} aria-hidden="true" />
                      {comp.organizer}
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-[#050401]" strokeWidth={1.75} aria-hidden="true" />
                      {comp.date}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-medium tabular-nums ${
                        comp.status === "urgent" ? "text-[#b91c1c] font-bold" : "text-[#050401]"
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                      Deadline: {comp.deadline}
                    </span>
                  </div>

                  <p className="inline-flex items-start gap-1.5 font-sans text-xs sm:text-sm text-[#050401] mb-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#303036] mt-0.5 flex-shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>
                      <strong className="font-semibold">Requirements:</strong> {comp.requirements}
                    </span>
                  </p>

                  <p className="font-mono text-[11px] text-[#303036] leading-relaxed">
                    {comp.tracks.join(" · ")}
                  </p>
                </div>

                <div className="flex items-center lg:flex-col lg:items-end justify-between gap-2 flex-shrink-0 w-full lg:w-auto">
                  <a
                    href={comp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full lg:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider border-2 border-[#050401] transition-colors ${
                      comp.status === "urgent"
                        ? "bg-[#FC5130] hover:bg-[#050401] text-[#EAE8E1]"
                        : "bg-[#050401] hover:bg-[#30BCED] hover:text-[#050401] text-[#EAE8E1]"
                    }`}
                  >
                    Register ({comp.platform})
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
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
