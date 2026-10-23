"use client";

import React, { useState } from "react";
import { Link } from "next-view-transitions";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion, AnimatePresence } from "framer-motion";
import VectorSchematic from "@/components/arsenal/VectorSchematic";

interface VesselDetail {
  id: string;
  tag: string;
  category: string;
  title: string;
  codename: string;
  headline: string;
  image: string;
  dimensions: string;
  powertrain: string;
  avionics: string;
  weightClass: string;
  maxVelocity: string;
  performanceClass: string;
  notes: string;
  specs: { label: string; value: string; detail: string }[];
}

const FLEET_DOSSIERS: VesselDetail[] = [
  {
    id: "01",
    tag: "AICTE IDEA LAB • 3D PROTOTYPE",
    category: "ROBOTIC ARM • COMPETITION PLATFORM",
    title: "4-DOF Robotic Arm & Gripper Platform",
    codename: "ARM-4DOF",
    headline: "Custom 3D-Printed 4-DOF Robotic Arm Engineered for IIT Bombay Techfest Zonals",
    image: "/assets/combat_robot.jpg",
    dimensions: "450mm Reach • 4 Degrees of Freedom",
    powertrain: "MG996R & MG90S High-Torque Servos • PWM Duty Control",
    avionics: "Arduino Mega 2560 / Uno • Custom Sensor Shield",
    weightClass: "1.85 kg Tare Weight",
    maxVelocity: "60°/s Joint Velocity",
    performanceClass: "ZONALS QUALIFIED",
    notes: "Fabricated in the AICTE IDEA Lab facility under Project Proposal approved by Principal Dr. B. Chennakesavarao and HoD Dr. M. Harikrishna. Features custom 3D-printed link-and-gripper kinematics mounted on an omnidirectional mobile base, developed by Student Coordinator M. Aishwarya and team for IIT Bombay Techfest Zonals.",
    specs: [
      { label: "DEGREES OF FREEDOM", value: "4-DOF + Gripper", detail: "Base yaw, shoulder pitch, elbow pitch, wrist roll" },
      { label: "FABRICATION", value: "AICTE IDEA Lab", detail: "PLA/PETG precision 3D printed mechanical linkages" },
      { label: "PAYLOAD CAPACITY", value: "450 grams", detail: "High-torque metal gear servos with counter-balancing" },
      { label: "TOURNAMENT", value: "IIT Bombay Zonals", detail: "Designed for competitive zonal pick-and-place trials" },
    ],
  },
  {
    id: "02",
    tag: "HIGH-SPEED OPTICAL TRACKING",
    category: "PRECISION RACING DIVISION",
    title: "Discrete 400Hz Optical Line Follower",
    codename: "LFR-SPEC",
    headline: "Championship-Winning Line Follower with Discrete PID and 8-Channel Reflectance Array",
    image: "/assets/lfr_tracker.jpg",
    dimensions: "185mm Length • 125mm Track Width",
    powertrain: "Dual High-RPM Micro Metal Gear Motors (1000 RPM)",
    avionics: "ATmega328P / Arduino Nano • QTR-8RC Optical Array",
    weightClass: "195 grams Racing Tare",
    maxVelocity: "3.4 m/s Track Speed",
    performanceClass: "1ST PLACE CHAMPION",
    notes: "Winner of 1st Place at Robotec 2025 (MLRIT) and 2nd Place at Infinitus 2026 (SRM AP). Powered by an 8-channel infrared reflectance array running a discrete proportional-integral-derivative (PID) control algorithm in C/C++ to eliminate track departure on complex turns and high-speed chicanes.",
    specs: [
      { label: "CHAMPIONSHIP RECORD", value: "1st Place MLRIT", detail: "Robotec 2025 fastest lap & podium champion" },
      { label: "NATIONAL PODIUM", value: "2nd Place SRM AP", detail: "Infinitus 2026 National Runner-Up" },
      { label: "SENSOR ARRAY", value: "8-Channel QTR-8RC", detail: "Sub-millisecond multiplexed ground reflectance sensing" },
      { label: "CONTROL ALGORITHM", value: "Discrete PID", detail: "Optimized gain tuning for zero overshoot on sharp curves" },
    ],
  },
  {
    id: "03",
    tag: "OBSTACLE SPRINT & ALL-TERRAIN",
    category: "ALL-TERRAIN RACING DIVISION",
    title: "All-Terrain Obstacle Sprint Robo Racer",
    codename: "RACE-01",
    headline: "High-Torque Dual-Drive Sprint Chassis Engineered for Extreme Arena Obstacles",
    image: "/assets/aerospace_drone.jpg",
    dimensions: "320mm × 260mm × 140mm",
    powertrain: "High-Torque Planetary Gear DC Motors • High-Grip Knobby Tires",
    avionics: "TB6612FNG Dual H-Bridge ESC • 2.4GHz Spread Spectrum RF",
    weightClass: "2.4 kg Sprint Tare",
    maxVelocity: "24 km/h All-Terrain Sprint",
    performanceClass: "2ND PLACE PODIUM",
    notes: "Achieved 2nd Place at Infinitus 2026 (SRM AP) in the Robo Race Championship. Engineered to negotiate extreme collegiate obstacle courses including sand pits, ramps, speed breakers, and bridge hazards with maximum center-of-gravity stability.",
    specs: [
      { label: "TOURNAMENT ACCLAIM", value: "2nd Place SRM AP", detail: "Infinitus 2026 National Robo Race Runner-Up" },
      { label: "CHASSIS ALLOY", value: "Aircraft Aluminum", detail: "Reinforced underbody plate with shock absorbing hubs" },
      { label: "POWER RESERVE", value: "3S 2200mAh 45C", detail: "High-discharge LiPo battery for instantaneous stall torque" },
      { label: "TURNING RADIUS", value: "Zero-Turn (Skid)", detail: "Independent dual-side differential drive steering" },
    ],
  },
  {
    id: "04",
    tag: "LABYRINTH PATHFINDING & SLAM",
    category: "AUTONOMOUS GROUND EXPLORER",
    title: "Autonomous Maze Solver Robot",
    codename: "MAZE-01",
    headline: "Autonomous Labyrinth Grid Explorer with Dead-Reckoning & Dynamic Wall Following",
    image: "/assets/research_chassis.jpg",
    dimensions: "210mm × 190mm × 110mm",
    powertrain: "Dual Micro Gearmotors with Optical Quadrature Encoders",
    avionics: "Arduino Mega / Nano • Tri-Axis Ultrasonic + Sharp IR Array",
    weightClass: "320 grams Compact Tare",
    maxVelocity: "1.8 m/s Labyrinth Traverse",
    performanceClass: "NATIONAL FINALIST",
    notes: "4th Place at Elan & nVision (IIT Hyderabad) and 5th Place at Connaissance 2025 (JNTUH). Utilizes a tri-directional ultrasonic distance array and infrared proximity sensors with flood-fill maze mapping and left/right wall-following heuristics to resolve uncharted labyrinths.",
    specs: [
      { label: "IIT HYDERABAD", value: "4th Place Finalist", detail: "Elan & nVision 2025 Autonomous Maze Solver" },
      { label: "JNTUH CONNAISSANCE", value: "5th Place Podium", detail: "Connaissance 2025 Maze Solving Robot Challenge" },
      { label: "DISTANCE SENSORS", value: "3x HC-SR04 + IR", detail: "Front, left, and right real-time wall clearance mapping" },
      { label: "ALGORITHM", value: "Flood-Fill & Wall-Follow", detail: "Optimized path memory with dead-end elimination" },
    ],
  },
];

export default function ArsenalPage() {
  const [selectedId, setSelectedId] = useState("01");
  const [viewMode, setViewMode] = useState<"render" | "schematic">("render");

  const currentVessel = FLEET_DOSSIERS.find((v) => v.id === selectedId) || FLEET_DOSSIERS[0];

  return (
    <main className="w-full min-h-screen bg-[#0b0d0e] text-[#f0f2f5] font-sans relative overflow-x-hidden select-none">
      <Header />

      {/* Top Banner & Page Header */}
      <section className="pt-28 sm:pt-32 pb-8 sm:pb-12 px-4 sm:px-8 md:px-16 max-w-[1440px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 sm:pb-8 border-b border-[#22262a]">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#e05638]" />
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-[#8bd7d2] uppercase font-semibold">
                FOUNDRY B-321 • FLEET DIRECTORY
              </span>
            </div>
            <h1 className="font-heading font-black text-4xl sm:text-6xl md:text-7xl text-[#f0f2f5] tracking-tight">
              Our Robots
            </h1>
          </div>

          {/* Toggle Control: Photograph vs Vector CAD Schematic */}
          <div className="flex items-center bg-[#0d1114] p-1 rounded-lg border border-[#22262a]">
            <button
              type="button"
              onClick={() => setViewMode("render")}
              className={`px-3.5 py-2 text-xs font-mono tracking-wider uppercase transition-colors rounded-md flex items-center gap-2 ${
                viewMode === "render"
                  ? "bg-[#181c20] text-[#f0f2f5] font-semibold border border-[#22262a]"
                  : "text-[#9ca3af] hover:text-[#f0f2f5]"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${viewMode === "render" ? "bg-[#8bd7d2]" : "bg-[#3b424a]"}`} />
              <span>PHOTOGRAPH</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("schematic")}
              className={`px-3.5 py-2 text-xs font-mono tracking-wider uppercase transition-colors rounded-md flex items-center gap-2 ${
                viewMode === "schematic"
                  ? "bg-[#181c20] text-[#8bd7d2] font-semibold border border-[#22262a]"
                  : "text-[#9ca3af] hover:text-[#8bd7d2]"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${viewMode === "schematic" ? "bg-[#e05638]" : "bg-[#3b424a]"}`} />
              <span>CAD ORTHOGRAPHIC</span>
            </button>
          </div>
        </div>

        {/* Fleet Navigation Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8">
          {FLEET_DOSSIERS.map((vessel) => {
            const isSelected = selectedId === vessel.id;
            return (
              <motion.button
                key={vessel.id}
                layoutId={`vessel-card-${vessel.id}`}
                onClick={() => setSelectedId(vessel.id)}
                className={`p-4 sm:p-5 flex flex-col justify-between text-left transition-all border rounded-xl relative cursor-pointer ${
                  isSelected
                    ? "bg-[#181c20] border-[#e05638] shadow-[0_4px_20px_rgba(224,86,56,0.15)] ring-1 ring-[#e05638]"
                    : "bg-[#131619] border-[#22262a] hover:border-[#3b424a]"
                }`}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className={`font-mono text-xs font-bold ${isSelected ? "text-[#e05638]" : "text-[#9ca3af]"}`}>
                    {vessel.id} • {vessel.codename}
                  </span>
                  <span className="font-mono text-[10px] text-[#8bd7d2] tracking-wider uppercase">
                    {vessel.performanceClass}
                  </span>
                </div>
                <motion.h3
                  layoutId={`vessel-title-${vessel.id}`}
                  className="font-heading font-bold text-base sm:text-lg text-[#f0f2f5] tracking-tight leading-snug"
                >
                  {vessel.title}
                </motion.h3>
                <span className="text-xs text-[#9ca3af] tracking-wide mt-2">
                  {vessel.category}
                </span>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Main Interactive Fleet Showcase */}
      <section className="px-4 sm:px-8 md:px-16 pb-20 sm:pb-32 max-w-[1440px] mx-auto relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentVessel.id + viewMode}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left 7 Columns: Media Stage */}
            <div className="lg:col-span-7 clean-panel p-4 md:p-6 rounded-2xl border border-[#22262a] bg-[#131619] overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#22262a] bg-[#0d1114]">
                {viewMode === "schematic" ? (
                  <VectorSchematic vesselId={currentVessel.id} />
                ) : (
                  <div
                    className="w-full h-full bg-cover bg-center filter contrast-105 brightness-95"
                    style={{ backgroundImage: `url(${currentVessel.image})` }}
                  />
                )}

                {/* Top Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#0d1114]/90 backdrop-blur-md rounded-md px-3 py-1 border border-[#22262a]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e05638]" />
                  <span className="font-mono text-[10px] tracking-wider text-[#f0f2f5] uppercase font-semibold">
                    {viewMode === "schematic" ? "CAD VECTOR ORTHOGRAPHIC" : currentVessel.category}
                  </span>
                </div>

                {/* Bottom Spec Strip (Photo Mode) */}
                {viewMode === "render" && (
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-[#0d1114]/90 backdrop-blur-md rounded-lg px-4 py-2 font-mono text-[11px] border border-[#22262a]">
                    <span className="text-[#8bd7d2]">{currentVessel.dimensions}</span>
                    <span className="text-[#e05638] font-bold">{currentVessel.weightClass}</span>
                  </div>
                )}
              </div>

              {/* Engineering Notes */}
              <div className="mt-5 p-5 rounded-xl bg-[#0d1114] border border-[#22262a]">
                <span className="font-mono text-[10px] text-[#e05638] tracking-[0.2em] uppercase block mb-2 font-semibold">
                  ENGINEERING NOTES • ROOM B-321
                </span>
                <p className="font-sans text-sm text-[#9ca3af] leading-relaxed">
                  {currentVessel.notes}
                </p>
              </div>
            </div>

            {/* Right 5 Columns: Specs Dossier */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Header Box */}
              <div className="clean-panel p-6 sm:p-7 rounded-2xl border border-[#22262a] bg-[#131619]">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#8bd7d2] uppercase font-semibold">
                    {currentVessel.tag}
                  </span>
                  <span className="font-mono text-[10px] px-2.5 py-1 bg-[#181c20] border border-[#22262a] text-[#e05638] font-semibold rounded">
                    {currentVessel.performanceClass}
                  </span>
                </div>

                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#f0f2f5] tracking-tight mb-2">
                  {currentVessel.title}
                </h2>
                <p className="font-sans text-sm text-[#9ca3af] mb-5">
                  {currentVessel.headline}
                </p>

                {/* Core Powertrain & Avionics in Clean Tabular Typography */}
                <div className="space-y-3 pt-4 border-t border-[#22262a]">
                  <div>
                    <span className="font-mono text-[#9ca3af] text-[10px] uppercase block">POWERTRAIN • MOTORS</span>
                    <span className="font-mono text-xs sm:text-sm text-[#f0f2f5] font-semibold">{currentVessel.powertrain}</span>
                  </div>
                  <div>
                    <span className="font-mono text-[#9ca3af] text-[10px] uppercase block">AVIONICS • CONTROL</span>
                    <span className="font-mono text-xs sm:text-sm text-[#f0f2f5] font-semibold">{currentVessel.avionics}</span>
                  </div>
                  <div>
                    <span className="font-mono text-[#9ca3af] text-[10px] uppercase block">PEAK VELOCITY</span>
                    <span className="font-mono text-xs sm:text-sm text-[#e05638] font-bold">{currentVessel.maxVelocity}</span>
                  </div>
                </div>
              </div>

              {/* 4 Discrete Specs Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentVessel.specs.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#131619] border border-[#22262a] hover:border-[#3b424a] transition-all">
                    <span className="font-mono text-[9px] text-[#9ca3af] tracking-widest uppercase block mb-1">
                      {item.label}
                    </span>
                    <span className="font-mono text-base font-bold text-[#f0f2f5] block mb-1">
                      {item.value}
                    </span>
                    <p className="font-sans text-xs text-[#9ca3af] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Link
                href="/cadre-intake"
                className="clean-btn-primary w-full py-4 font-mono text-xs font-bold tracking-[0.2em] uppercase text-center rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_24px_rgba(224,86,56,0.25)]"
              >
                <span>JOIN THE ENGINEERING SQUAD FOR THIS ROBOT</span>
                <span>→</span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      <Footer />
    </main>
  );
}
