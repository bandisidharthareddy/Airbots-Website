"use client";

import React from "react";
import Link from "next/link";

export default function PortalHub() {
  return (
    <section id="portals" className="w-full relative z-30 bg-[#0b0d0e] py-20 sm:py-28 px-4 sm:px-8 md:px-12 border-b border-[#22262a]">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-16 sm:gap-24">
        
        {/* a) SECTION HEADER & EYEBROW */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#22262a]">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e05638]" />
              <span className="font-mono text-xs tracking-[0.2em] text-[#9ca3af] uppercase font-semibold">
                01 · ENGINEERING DISCIPLINES & FLEET
              </span>
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl md:text-6xl text-[#f0f2f5] tracking-tight">
              The Robotics Laboratory
            </h2>
          </div>
          <p className="font-sans text-sm text-[#9ca3af] max-w-md leading-relaxed">
            Direct access to our physical robot platforms, discrete 400Hz telemetry loops, and collegiate championship records engineered at VNRVJIET.
          </p>
        </div>

        {/* b) FEATURED PLATFORM EDITORIAL SPREAD (Asymmetric 7/5 grid) */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#22262a]">
            <span className="font-mono text-xs text-[#9ca3af] uppercase tracking-wider">
              FEATURED PLATFORM · COMBAT ARCHITECTURE
            </span>
            <span className="font-mono text-xs text-[#e05638] uppercase tracking-wider font-semibold">
              NATIONAL HEAVYWEIGHT
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Full-bleed image presentation with subtle technical overlay tags (7 cols) */}
            <div className="lg:col-span-7 bg-[#131619] border border-[#22262a] rounded-xl overflow-hidden relative min-h-[380px] sm:min-h-[460px] flex items-center justify-center">
              <img
                src="/assets/combat_robot.jpg"
                alt="Titan-60 Combat Battlebot"
                className="w-full h-full object-cover filter contrast-[1.05] brightness-[0.95]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d0e]/80 via-transparent to-transparent pointer-events-none" />
              
              {/* Subtle technical overlay tags */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#131619]/90 backdrop-blur-md border border-[#22262a] rounded text-[11px] font-mono text-[#f0f2f5] tracking-wider uppercase font-semibold">
                  HARDOX 500 TITANIUM CHASSIS
                </span>
                <span className="px-3 py-1 bg-[#131619]/90 backdrop-blur-md border border-[#22262a] rounded text-[11px] font-mono text-[#e05638] tracking-wider uppercase font-semibold">
                  60.0 KG COMBAT WEIGHT
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-[#9ca3af]">
                <span>HEAVYWEIGHT CLASS B-60</span>
                <span>CHASSIS REV 4.2</span>
              </div>
            </div>

            {/* Right: Unboxed tabular specification index (5 cols) */}
            <div className="lg:col-span-5 bg-[#131619] border border-[#22262a] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="mb-6">
                  <div className="font-mono text-xs text-[#9ca3af] uppercase tracking-wider mb-2">
                    DRUM SPINNER // SPEC INDEX
                  </div>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#f0f2f5] tracking-tight">
                    Titan-60 Drum Spinner
                  </h3>
                  <p className="font-sans text-sm text-[#9ca3af] leading-relaxed mt-2">
                    Engineered for maximum kinetic impact in national collegiate heavyweight combat. Built around a solid CNC-milled Hardox 500 armor shell with inverted brushless drive modules.
                  </p>
                </div>

                {/* Unboxed tabular specification index */}
                <div className="border-t border-[#22262a] divide-y divide-[#22262a]">
                  <div className="py-3 flex items-center justify-between">
                    <span className="font-sans text-xs sm:text-sm text-[#9ca3af]">Weapon Speed</span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">6,500 RPM</span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="font-sans text-xs sm:text-sm text-[#9ca3af]">Kinetic Energy</span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">14.8 kJ</span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="font-sans text-xs sm:text-sm text-[#9ca3af]">Armor Alloy</span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">Hardox 500</span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="font-sans text-xs sm:text-sm text-[#9ca3af]">Drive Inverters</span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">Dual 24V 120A ESC</span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="font-sans text-xs sm:text-sm text-[#9ca3af]">Telemetry</span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">915 MHz ExpressLRS</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#22262a]">
                <Link
                  href="/arsenal"
                  className="clean-btn-secondary w-full py-3.5 px-6 font-sans text-xs font-semibold tracking-wider uppercase text-center"
                >
                  EXPLORE FLEET ARCHITECTURE →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* c) SECONDARY ASYMMETRIC SPREAD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Autonomous Avionics Platform (Aero-116 Fixed-Wing) (7 cols) */}
          <div className="lg:col-span-7 bg-[#131619] border border-[#22262a] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#22262a] mb-6">
                <span className="font-mono text-xs text-[#9ca3af] uppercase tracking-wider">
                  02 · AUTONOMOUS AVIONICS
                </span>
                <span className="font-mono text-xs text-[#e05638] uppercase tracking-wider font-semibold">
                  SURVEY UAV
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center mb-6">
                <div className="sm:col-span-5 relative h-48 sm:h-52 rounded-lg border border-[#22262a] overflow-hidden bg-[#0b0d0e]">
                  <img
                    src="/assets/aerospace_drone.jpg"
                    alt="Aero-116 Fixed-Wing Drone"
                    className="w-full h-full object-cover filter contrast-[1.05] brightness-[0.95]"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 bg-[#131619]/90 border border-[#22262a] rounded text-[10px] font-mono text-[#f0f2f5]">
                    RTK GPS
                  </div>
                </div>

                <div className="sm:col-span-7 flex flex-col justify-center">
                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#f0f2f5] tracking-tight">
                    Aero-116 Fixed-Wing UAV
                  </h3>
                  <p className="font-sans text-sm text-[#9ca3af] leading-relaxed mt-2">
                    Autonomous aerial reconnaissance and survey platform equipped with ArduPilot RTK navigation, carbon spar reinforcement, and mission waypoint autopilot.
                  </p>
                </div>
              </div>

              {/* Unboxed spec table */}
              <div className="border-t border-[#22262a] divide-y divide-[#22262a]">
                <div className="py-2.5 flex items-center justify-between">
                  <span className="font-sans text-xs text-[#9ca3af]">Wingspan</span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">116 cm</span>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <span className="font-sans text-xs text-[#9ca3af]">Sprint Velocity</span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">88 km/h</span>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <span className="font-sans text-xs text-[#9ca3af]">Telemetry Range</span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">25 km</span>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <span className="font-sans text-xs text-[#9ca3af]">Flight Controller</span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">Pixhawk 6C / ArduPlane</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#22262a] flex justify-end">
              <Link
                href="/arsenal"
                className="clean-btn-secondary w-full sm:w-auto py-3 px-6 font-sans text-xs font-semibold tracking-wider uppercase text-center"
              >
                VIEW AVIONICS SPECS →
              </Link>
            </div>
          </div>

          {/* Telemetry & Control Systems block with 400Hz DMA PID simulator link (5 cols) */}
          <div className="lg:col-span-5 bg-[#131619] border border-[#22262a] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#22262a] mb-6">
                <span className="font-mono text-xs text-[#9ca3af] uppercase tracking-wider">
                  03 · CONTROL LOOPS
                </span>
                <span className="font-mono text-xs text-[#e05638] uppercase tracking-wider font-semibold">
                  DISCRETE PID
                </span>
              </div>

              <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#f0f2f5] tracking-tight">
                Telemetry & Control Systems
              </h3>
              <p className="font-sans text-sm text-[#9ca3af] leading-relaxed mt-2 mb-6">
                400Hz discrete PID state estimation running on high-speed DMA channels. Interactive simulator for tuning proportional, integral, and derivative coefficients in real time.
              </p>

              {/* Unboxed spec table for control systems */}
              <div className="border-t border-[#22262a] divide-y divide-[#22262a]">
                <div className="py-2.5 flex items-center justify-between">
                  <span className="font-sans text-xs text-[#9ca3af]">Sampling Rate</span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">400 Hz DMA</span>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <span className="font-sans text-xs text-[#9ca3af]">ADC Resolution</span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">10-Bit / 1024 Ticks</span>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <span className="font-sans text-xs text-[#9ca3af]">Latency</span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">&lt; 12 ms</span>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <span className="font-sans text-xs text-[#9ca3af]">PID Presets</span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">Kp: 1.82 · Ki: 0.04 · Kd: 0.42</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#22262a]">
              <Link
                href="/telemetry"
                className="clean-btn-secondary w-full py-3.5 px-6 font-sans text-xs font-semibold tracking-wider uppercase text-center"
              >
                LAUNCH PID SIMULATOR →
              </Link>
            </div>
          </div>
        </div>

        {/* d) COLLEGIATE CHAMPIONSHIP RECORDS LOG */}
        <div className="bg-[#131619] border border-[#22262a] rounded-xl p-6 sm:p-8 md:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-[#22262a] gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e05638]" />
                <span className="font-mono text-xs text-[#9ca3af] uppercase tracking-wider font-semibold">
                  04 · TOURNAMENT RECORDS
                </span>
              </div>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#f0f2f5] tracking-tight">
                Collegiate Championship Log
              </h3>
            </div>
            <span className="px-3 py-1.5 rounded bg-[#1c2024] border border-[#22262a] font-mono text-xs text-[#f0f2f5] font-semibold self-start sm:self-auto">
              27 NATIONAL PODIUMS
            </span>
          </div>

          <p className="font-sans text-sm text-[#9ca3af] max-w-2xl leading-relaxed mb-6">
            Official campaign standing and arena records achieved by the AIRBOTS engineering team across premier collegiate robotics competitions.
          </p>

          {/* Authoritative Scandinavian tabular log */}
          <div className="border-t border-[#22262a] divide-y divide-[#22262a]">
            {/* Record 1 */}
            <div className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-center">
              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af]">
                2024 · TECHFEST
              </div>
              <div className="md:col-span-5">
                <div className="font-heading font-semibold text-base text-[#f0f2f5]">
                  IIT Bombay Techfest RoboWars
                </div>
                <div className="font-sans text-xs text-[#9ca3af] mt-0.5">
                  National heavyweight division · Double elimination bracket
                </div>
              </div>
              <div className="md:col-span-3 font-mono text-xs sm:text-sm font-semibold text-[#e05638]">
                1st Place National Heavyweight
              </div>
              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af] md:text-right">
                60kg Class
              </div>
            </div>

            {/* Record 2 */}
            <div className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-center">
              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af]">
                2025 · APOGEE
              </div>
              <div className="md:col-span-5">
                <div className="font-heading font-semibold text-base text-[#f0f2f5]">
                  BITS Pilani APOGEE Autonomous Survey
                </div>
                <div className="font-sans text-xs text-[#9ca3af] mt-0.5">
                  Autonomous waypoint tracking & target photogrammetry
                </div>
              </div>
              <div className="md:col-span-3 font-mono text-xs sm:text-sm font-semibold text-[#e05638]">
                Gold Medal
              </div>
              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af] md:text-right">
                116cm Wingspan UAV
              </div>
            </div>

            {/* Record 3 */}
            <div className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-center">
              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af]">
                2025 · ROBO ARENA
              </div>
              <div className="md:col-span-5">
                <div className="font-heading font-semibold text-base text-[#f0f2f5]">
                  Robo Arena 2.0 National Host
                </div>
                <div className="font-sans text-xs text-[#9ca3af] mt-0.5">
                  Designed & manufactured 4 national tournament obstacle courses
                </div>
              </div>
              <div className="md:col-span-3 font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">
                Host Lab & Track Engineering
              </div>
              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af] md:text-right">
                4 Courses Engineered
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-[#22262a] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-mono text-xs text-[#9ca3af]">
              CAMPAIGNS: 27 NATIONAL PODIUM FINISHES (2023 – 2026)
            </span>
            <Link
              href="/arena"
              className="clean-btn-secondary w-full sm:w-auto px-6 py-3 font-sans text-xs font-semibold tracking-wider uppercase text-center"
            >
              BROWSE ALL 27 CHAMPIONSHIPS →
            </Link>
          </div>
        </div>

        {/* e) RECRUITMENT CALLOUT */}
        <div className="bg-[#131619] border border-[#22262a] rounded-xl p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-lg bg-[#1c2024] border border-[#22262a] flex items-center justify-center flex-shrink-0 text-[#e05638]">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h4 className="font-heading font-bold text-xl sm:text-2xl text-[#f0f2f5] tracking-tight">
                Team Recruitment Intake Active
              </h4>
              <p className="font-sans text-sm text-[#9ca3af] mt-1 max-w-xl leading-relaxed">
                Applications are reviewed on a rolling basis. Open to VNRVJIET students with hardware mechanics, CAD, firmware, or competition piloting experience.
              </p>
            </div>
          </div>

          <Link
            href="/cadre-intake"
            className="clean-btn-primary px-8 py-3.5 font-sans text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
          >
            JOIN THE TEAM →
          </Link>
        </div>

      </div>
    </section>
  );
}
