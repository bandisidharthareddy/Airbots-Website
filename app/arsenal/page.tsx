"use client";

import React, { useState } from "react";
import Link from "next/link";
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
    tag: "AEROSPACE • FIXED-WING",
    category: "SURVEY & RECONNAISSANCE UAV",
    title: "116cm Fixed-Wing Autonomous UAV",
    codename: "AERO-116",
    headline: "Long-Endurance Autonomous Perimeter Reconnaissance Fixed-Wing",
    image: "/assets/aerospace_drone.jpg",
    dimensions: "1160mm Wingspan • 840mm Fuselage",
    powertrain: "A2212 1400KV Brushless • 30A SimonK ESC",
    avionics: "ArduPilot / Matek F405-WTE • RTK GNSS",
    weightClass: "1.45 kg AUW",
    maxVelocity: "88 km/h Sprint • 36 km/h Cruise",
    performanceClass: "TIER-1 AUTONOMOUS",
    notes: "Fabricated in Hardware Foundry B-321 with balsa-carbon fiber composite architecture. The Aero-116 features high-efficiency airfoils engineered for stable automated loiter orbits, payload delivery, and long-range video telemetry.",
    specs: [
      { label: "ASPECT RATIO", value: "7.8 AR", detail: "Optimized for high-lift low Reynolds drag profiles" },
      { label: "FLIGHT CEILING", value: "350 m AGL", detail: "Automated geofence telemetry with failsafe RTH" },
      { label: "TELEMETRY LINK", value: "915 MHz ELRS", detail: "25km packet-synchronized RF control link" },
      { label: "PAYLOAD GIMBAL", value: "4K 3-Axis", detail: "Stabilized optical surveillance with target lock" },
    ],
  },
  {
    id: "02",
    tag: "KINETIC • COMBAT PLATFORM",
    category: "HEAVYWEIGHT TOURNAMENT DIVISION",
    title: "Hardox 500 Drum Spinner",
    codename: "TITAN-60",
    headline: "Heavy-Impact Drum Spinner Battlebot Engineered for Full Combat",
    image: "/assets/combat_robot.jpg",
    dimensions: "440mm × 380mm × 165mm Wedge",
    powertrain: "Twin 5065 270KV Brushless + 6374 Weapon Motor",
    avionics: "VESC 6.70 Dual Drive • 2.4GHz Spread Spectrum",
    weightClass: "15.0 kg Heavyweight Class",
    maxVelocity: "28 km/h Drift-Drive",
    performanceClass: "COMBAT CERTIFIED",
    notes: "Featuring monolithic laser-cut 4.0mm Hardox AR500 armor and a 6500 RPM counter-balanced tungsten drum spinner. Dissipates explosive impacts while delivering 3.2 kilojoules of kinetic energy per strike in national collegiate arenas.",
    specs: [
      { label: "WEAPON RPM", value: "6500 RPM", detail: "Single-tooth Hardox tungsten striking bar" },
      { label: "ARMOR MATERIAL", value: "Hardox AR500", detail: "High yield strength anti-penetration alloy" },
      { label: "POWER RESERVE", value: "6S 3300mAh 100C", detail: "Instantaneous 200A peak current discharge" },
      { label: "DRIVE TORQUE", value: "18.4 Nm", detail: "Planetary gearboxes with billet knurled wheels" },
    ],
  },
  {
    id: "03",
    tag: "AUTONOMOUS • HIGH-SPEED TRACKER",
    category: "PRECISION RACING DIVISION",
    title: "Discrete 400Hz Optical Line Solver",
    codename: "APEX-3T",
    headline: "Sub-Millisecond Discrete PID Line Solver with Active Downforce",
    image: "/assets/lfr_tracker.jpg",
    dimensions: "190mm Length • 120mm Track Width",
    powertrain: "Dual Coreless Micro DC Motors • 20:1 High Speed",
    avionics: "ATmega328P 16MHz • QTR-8RC Optical Array",
    weightClass: "185 grams Racing Tare",
    maxVelocity: "3.8 m/s Track Sprint",
    performanceClass: "RECORD HOLDER",
    notes: "Equipped with an 8-channel infrared reflectance array. The discrete PID solver operates on a bare-metal 400Hz Timer1 interrupt kernel to calculate track position and motor PWM with zero floating-point latency.",
    specs: [
      { label: "LOOP FREQUENCY", value: "400.0 Hz", detail: "Bare-metal AVR-GCC Timer1 CTC interrupt" },
      { label: "SENSOR POLLING", value: "8 Channels", detail: "Sub-millisecond multiplexed ADC reflection readings" },
      { label: "DOWNFORCE", value: "Neodymium N52", detail: "Active magnetic suction against galvanized tracks" },
      { label: "PID GAINS", value: "Kp 0.95 • Kd 0.71", detail: "Q8.8 fixed-point arithmetic, zero float latency" },
    ],
  },
  {
    id: "04",
    tag: "RESEARCH • 3D SLAM TESTBED",
    category: "AUTONOMOUS GROUND EXPLORER",
    title: "6-Wheel Rocker-Bogie SLAM Rover",
    codename: "VANGUARD-6",
    headline: "Autonomous 6-Wheel Rocker-Bogie Explorer with 360° LiDAR Dome",
    image: "/assets/research_chassis.jpg",
    dimensions: "580mm × 440mm × 390mm",
    powertrain: "6x Brushless High-Torque Hub Motors with Encoders",
    avionics: "NVIDIA Jetson Orin Nano • ROS2 Humble • RPLiDAR",
    weightClass: "9.2 kg Autonomous Tare",
    maxVelocity: "14 km/h All-Terrain Traverse",
    performanceClass: "RESEARCH GRADE",
    notes: "Flagship autonomous robotics testbed of Room B-321. Utilizing a rocker-bogie passive suspension and a top-mounted 360-degree LiDAR optical dome, Vanguard-6 executes real-time 3D SLAM, obstacle avoidance, and autonomous navigation.",
    specs: [
      { label: "COMPUTE PLATFORM", value: "Jetson Orin Nano", detail: "40 TOPS AI acceleration for real-time neural SLAM" },
      { label: "LIDAR SCANNING", value: "12m Range / 10Hz", detail: "360-degree laser rangefinder with obstacle costmaps" },
      { label: "SUSPENSION", value: "Rocker-Bogie", detail: "Overcomes obstacles 2x diameter of driving wheels" },
      { label: "AUTONOMOUS STACK", value: "Nav2 / ROS2", detail: "Full trajectory generation with dynamic avoidance" },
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
              <button
                key={vessel.id}
                onClick={() => setSelectedId(vessel.id)}
                className={`p-4 sm:p-5 flex flex-col justify-between text-left transition-all border rounded-xl relative ${
                  isSelected
                    ? "bg-[#181c20] border-[#e05638] shadow-[0_4px_20px_rgba(224,86,56,0.15)]"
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
                <h3 className="font-heading font-bold text-base sm:text-lg text-[#f0f2f5] tracking-tight leading-snug">
                  {vessel.title}
                </h3>
                <span className="text-xs text-[#9ca3af] tracking-wide mt-2">
                  {vessel.category}
                </span>
              </button>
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
