"use client";

import React from "react";
import Link from "next/link";
import { TiltCard } from "@/components/unlumen-ui/tilt-card";

export default function PortalHub() {
  return (
    <section id="portals" className="w-full relative z-30 bg-transparent py-16 sm:py-24 px-4 sm:px-8 md:px-12 border-b border-[#8bd7d2]/15">
      <div className="max-w-[1440px] mx-auto">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 border-b border-[#8bd7d2]/15 pb-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#ff8d51]" />
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#8bd7d2] uppercase font-semibold">
                LAB DIRECTORY • THREE DISCIPLINES
              </span>
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl md:text-6xl text-white tracking-tight">
              Explore Our Work
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-[#fff0c6]/75 max-w-md leading-relaxed tracking-wide">
            Direct access to our physical robot platforms, discrete PID firmware telemetry, and collegiate national tournament records.
          </p>
        </div>

        {/* ASYMMETRIC STAGGERED LAYOUT */}
        <div className="flex flex-col gap-8">
          
          {/* ROW 1: ASYMMETRIC SPLIT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* SECTOR 01: OUR ROBOTS (DOMINANT 65% / 8 COLS) */}
            <div className="lg:col-span-8 clean-card p-6 sm:p-8 md:p-10 flex flex-col justify-between min-h-[500px]">
              <div>
                {/* Sector Header Tag */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#8bd7d2]/15">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#ff8d51] font-bold">SECTOR 01</span>
                    <span className="text-[#8bd7d2]/30 font-mono text-xs">/</span>
                    <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-[#8bd7d2] uppercase font-medium">
                      FLEET SPECIFICATIONS & CAD
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#32a0a1]/15 border border-[#32a0a1]/30 font-mono text-[10px] text-[#8bd7d2]">
                    HARDWARE
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  {/* Left: Dynamic Imagery */}
                  <div className="md:col-span-5 relative h-56 sm:h-64 rounded-lg border border-[#8bd7d2]/20 overflow-hidden bg-[#0c1618]">
                    <img
                      src="/assets/combat_robot.jpg"
                      alt="Combat Bot Fleet"
                      className="w-full h-full object-cover filter contrast-110 brightness-95 hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2 px-2.5 py-1 bg-[#0c1618]/90 text-[10px] font-mono text-[#fff0c6] border border-[#8bd7d2]/30 rounded uppercase font-semibold">
                      HARDOX 500 • 60KG
                    </div>
                  </div>

                  {/* Right: Technical Specifications */}
                  <div className="md:col-span-7 flex flex-col justify-center">
                    <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-2 tracking-tight">
                      Our Robots
                    </h3>
                    <p className="font-mono text-xs text-[#fff0c6]/75 leading-relaxed mb-6">
                      Engineering specifications for our 4 varsity platforms: 60kg Hardox combat bot, fixed-wing aerospace drone, 3.2m/s line tracer, and planetary rover.
                    </p>

                    <div className="grid grid-cols-2 gap-2.5 text-[11px] font-mono">
                      <div className="p-3 rounded bg-[#0c1618] border border-[#8bd7d2]/15">
                        <span className="text-[#8bd7d2]/70 block text-[9px] uppercase tracking-wider">ROTOR SPEED</span>
                        <span className="text-[#fff0c6] font-bold text-sm">6,000 RPM</span>
                      </div>
                      <div className="p-3 rounded bg-[#0c1618] border border-[#8bd7d2]/15">
                        <span className="text-[#8bd7d2]/70 block text-[9px] uppercase tracking-wider">UAV WINGSPAN</span>
                        <span className="text-[#fff0c6] font-bold text-sm">116 CM</span>
                      </div>
                      <div className="p-3 rounded bg-[#0c1618] border border-[#8bd7d2]/15">
                        <span className="text-[#8bd7d2]/70 block text-[9px] uppercase tracking-wider">TRACK SPEED</span>
                        <span className="text-[#fff0c6] font-bold text-sm">3.2 M/S</span>
                      </div>
                      <div className="p-3 rounded bg-[#0c1618] border border-[#8bd7d2]/15">
                        <span className="text-[#8bd7d2]/70 block text-[9px] uppercase tracking-wider">PAYLOAD</span>
                        <span className="text-[#fff0c6] font-bold text-sm">6.8 KG</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8 mt-8 border-t border-[#8bd7d2]/15 flex justify-end">
                <Link
                  href="/arsenal"
                  className="clean-btn-secondary px-6 py-3 font-mono text-xs tracking-[0.16em] uppercase font-bold rounded-lg"
                >
                  VIEW FULL FLEET SPECS →
                </Link>
              </div>
            </div>

            {/* SECTOR 02: LIVE TELEMETRY (OFFSET 35% / 4 COLS) */}
            <div className="lg:col-span-4 clean-card p-6 sm:p-8 flex flex-col justify-between min-h-[500px]">
              <div>
                {/* Sector Header Tag */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#8bd7d2]/15">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#ff8d51] font-bold">SECTOR 02</span>
                    <span className="text-[#8bd7d2]/30 font-mono text-xs">/</span>
                    <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-[#8bd7d2] uppercase font-medium">
                      CONTROL LOOPS
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#ff8d51]/15 border border-[#ff8d51]/30 font-mono text-[10px] text-[#ff8d51]">
                    REAL-TIME
                  </span>
                </div>

                <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-2 tracking-tight">
                  Live Telemetry
                </h3>
                <p className="font-mono text-xs text-[#fff0c6]/75 leading-relaxed mb-6">
                  Interactive 400Hz discrete control loop simulator. Adjust real-time Kp, Ki, and Kd PID gains to monitor motor settling times and UART sensor response.
                </p>

                {/* Simulation Info Box */}
                <div className="p-4 rounded-lg bg-[#0c1618] border border-[#8bd7d2]/15 mb-6 font-mono text-xs flex flex-col gap-2.5">
                  <div className="flex items-center justify-between text-[10px] text-[#8bd7d2]/80 tracking-wider">
                    <span>ISR FREQUENCY</span>
                    <span className="text-[#ff8d51] font-bold">400 HZ DMA</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-[#8bd7d2]/80 tracking-wider">
                    <span>ADC RESOLUTION</span>
                    <span className="text-[#fff0c6]">10-BIT / 1024 TICKS</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-[#8bd7d2]/80 tracking-wider">
                    <span>RESPONSE TIME</span>
                    <span className="text-[#fff0c6]">&lt; 12 MS</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-[#8bd7d2]/80 tracking-wider">
                    <span>DEFAULT GAINS</span>
                    <span className="text-[#8bd7d2]">P:1.82 I:0.04 D:0.42</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 border-t border-[#8bd7d2]/15 flex justify-end">
                <Link
                  href="/telemetry"
                  className="w-full clean-btn-secondary py-3 text-center font-mono text-xs tracking-[0.16em] uppercase font-bold rounded-lg"
                >
                  LAUNCH PID SIMULATOR →
                </Link>
              </div>
            </div>

          </div>

          {/* INTERACTIVE 3D TILT FLEET SHOWCASE */}
          <div className="flex flex-col gap-5 pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#8bd7d2]/15 gap-2">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#ff8d51]" />
                <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-[#8bd7d2] uppercase font-bold">
                  FOUNDRY HARDWARE FLEET
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <TiltCard
                title="Titan-60 Drum Spinner"
                description="60kg Heavyweight battlebot with 6,500 RPM tungsten weapon drum and Hardox 500 armor."
                price="60 KG"
                badgeLabel="COMBAT"
                badgeVariant="warning"
                imageSrc="/assets/combat_robot.jpg"
                imageAlt="Titan-60 Combat Battlebot"
                href="/arsenal"
                className="h-64 sm:h-72"
              >
                <div className="flex items-center gap-2 text-[10px] text-[#8bd7d2] mt-3">
                  <span className="font-semibold text-white">6,500 RPM</span>
                  <span>•</span>
                  <span>HARDOX 500</span>
                </div>
              </TiltCard>

              <TiltCard
                title="Aero-116 Fixed-Wing"
                description="Autonomous aerial reconnaissance aircraft with ArduPilot RTK telemetry & 25km radio link."
                price="116 CM"
                badgeLabel="UAV"
                badgeVariant="success"
                imageSrc="/assets/aerospace_drone.jpg"
                imageAlt="Aero-116 Fixed-Wing Drone"
                href="/arsenal"
                className="h-64 sm:h-72"
              >
                <div className="flex items-center gap-2 text-[10px] text-[#8bd7d2] mt-3">
                  <span className="font-semibold text-white">88 KM/H SPRINT</span>
                  <span>•</span>
                  <span>915MHZ ELRS</span>
                </div>
              </TiltCard>

              <TiltCard
                title="Apex-Line Fast Tracer"
                description="Precision optical sprint robot with discrete 400Hz PID correction and downforce magnets."
                price="3.2 M/S"
                badgeLabel="PID TRACK"
                badgeVariant="warning"
                imageSrc="/assets/lfr_tracker.jpg"
                imageAlt="Apex-Line Optical Tracer"
                href="/arsenal"
                className="h-64 sm:h-72"
              >
                <div className="flex items-center gap-2 text-[10px] text-[#8bd7d2] mt-3">
                  <span className="font-semibold text-white">400HZ ISR</span>
                  <span>•</span>
                  <span>DISCRETE PID</span>
                </div>
              </TiltCard>

              <TiltCard
                title="Vanguard-6 SLAM Rover"
                description="Autonomous 6-wheel rocker-bogie explorer equipped with NVIDIA Jetson & 360° LiDAR."
                price="AI SLAM"
                badgeLabel="AUTONOMY"
                badgeVariant="success"
                imageSrc="/assets/research_chassis.jpg"
                imageAlt="Vanguard-6 SLAM Rover"
                href="/arsenal"
                className="h-64 sm:h-72"
              >
                <div className="flex items-center gap-2 text-[10px] text-[#8bd7d2] mt-3">
                  <span className="font-semibold text-white">JETSON ORIN</span>
                  <span>•</span>
                  <span>360° LIDAR</span>
                </div>
              </TiltCard>
            </div>
          </div>

          {/* ROW 2: FULL-WIDTH SPANNING SECTOR 03 (TOURNAMENTS & CHAMPIONSHIPS) */}
          <div className="clean-card p-6 sm:p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-8 border-b border-[#8bd7d2]/15 gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs text-[#ff8d51] font-bold">SECTOR 03</span>
                  <span className="text-[#8bd7d2]/30 font-mono text-xs">/</span>
                  <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-[#8bd7d2] uppercase font-medium">
                    COLLEGIATE CHAMPIONSHIP RECORDS
                  </span>
                </div>
                <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight">
                  Tournaments & Track Blueprints
                </h3>
              </div>
              <span className="px-3 py-1.5 rounded-full bg-[#132225] border border-[#ff8d51]/40 font-mono text-xs text-[#ff8d51] font-bold">
                27 PODIUM FINISHES
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <TiltCard
                title="IIT Bombay RoboWars"
                description="1st Place National Heavyweight Category with custom 60kg titanium spinner platform."
                price="1ST PLACE"
                badgeLabel="CHAMPIONS"
                badgeVariant="warning"
                imageSrc="/assets/combat_robot.jpg"
                imageAlt="IIT Bombay RoboWars Combat Battlebot"
                href="/arena"
                className="h-64 sm:h-72"
              >
                <div className="flex items-center gap-2 text-[10px] text-[#8bd7d2] font-mono mt-2">
                  <span>RECORD: 2024 CHAMPIONS</span>
                  <span>•</span>
                  <span>60KG CLASS</span>
                </div>
              </TiltCard>

              <TiltCard
                title="BITS Pilani APOGEE"
                description="Winner in Autonomous Survey category utilizing 116cm custom telemetry trainer fixed-wing."
                price="GOLD RECORD"
                badgeLabel="UAV SURVEY"
                badgeVariant="success"
                imageSrc="/assets/aerospace_drone.jpg"
                imageAlt="BITS Pilani APOGEE Fixed-Wing UAV"
                href="/arena"
                className="h-64 sm:h-72"
              >
                <div className="flex items-center gap-2 text-[10px] text-[#8bd7d2] font-mono mt-2">
                  <span>RECORD: 2025 GOLD</span>
                  <span>•</span>
                  <span>116CM WINGSPAN</span>
                </div>
              </TiltCard>

              <TiltCard
                title="Robo Arena 2.0 Host"
                description="Host & designer of 4 national obstacle course schematics with integrated telemetry tracking."
                price="4 TRACKS"
                badgeLabel="HOST LAB"
                badgeVariant="success"
                imageSrc="/assets/lfr_tracker.jpg"
                imageAlt="Robo Arena 2.0 Track Host"
                href="/arena"
                className="h-64 sm:h-72"
              >
                <div className="flex items-center gap-2 text-[10px] text-[#8bd7d2] font-mono mt-2">
                  <span>RECORD: 4 TRACK BLUEPRINTS</span>
                  <span>•</span>
                  <span>FOUNDRY B-321</span>
                </div>
              </TiltCard>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#8bd7d2]/15">
              <span className="font-mono text-xs text-[#8bd7d2] tracking-wider">
                TOTAL CAMPAIGNS: 27 NATIONAL VICTORIES (2023 - 2026)
              </span>
              <Link
                href="/arena"
                className="clean-btn-secondary px-6 py-3 font-mono text-xs tracking-[0.16em] uppercase font-bold rounded-lg"
              >
                EXPLORE ALL 27 TOURNAMENTS & TRACKS →
              </Link>
            </div>
          </div>

          {/* RECRUITMENT CALLOUT BANNER */}
          <div className="p-6 sm:p-8 rounded-xl bg-[#132225] border border-[#32a0a1]/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#32a0a1]/20 border border-[#32a0a1]/40 flex items-center justify-center flex-shrink-0 text-[#8bd7d2]">
                <svg className="w-5 h-5 text-[#8bd7d2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h4 className="font-sans font-bold text-xl sm:text-2xl text-white tracking-tight">
                  Team Recruitment Intake Active
                </h4>
                <p className="font-mono text-xs text-[#fff0c6]/75 mt-1">
                  Applications are reviewed on a rolling basis. Open to VNRVJIET students with hardware, CAD, firmware, or piloting experience.
                </p>
              </div>
            </div>

            <Link
              href="/cadre-intake"
              className="clean-btn-primary px-7 py-3.5 font-mono text-xs font-bold tracking-[0.18em] uppercase whitespace-nowrap rounded-lg shadow-[0_4px_20px_rgba(255,141,81,0.3)]"
            >
              SUBMIT APPLICATION →
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
