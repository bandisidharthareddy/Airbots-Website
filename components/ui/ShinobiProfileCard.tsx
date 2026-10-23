"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SafeUser } from "@/lib/db";

export type DivisionType =
  | "Aerospace"
  | "Autonomy"
  | "Firmware"
  | "Combat"
  | "Power";

// Support legacy village type mapping
export type VillageType = DivisionType;

export interface DivisionTheme {
  id: DivisionType;
  name: string;
  discipline: string;
  icon: string;
  primaryColor: string;
  accentColor: string;
  borderColor: string;
  glowColor: string;
  tagline: string;
}

export const DIVISION_THEMES: Record<DivisionType, DivisionTheme> = {
  Aerospace: {
    id: "Aerospace",
    name: "Aerospace & UAV",
    discipline: "Fixed-Wing Flight & Telemetry",
    icon: "🛩️",
    primaryColor: "#8bd7d2",
    accentColor: "#32a0a1",
    borderColor: "rgba(139, 215, 210, 0.4)",
    glowColor: "rgba(139, 215, 210, 0.25)",
    tagline: "LONG-ENDURANCE AIRFOILS & FLIGHT TELEMETRY",
  },
  Autonomy: {
    id: "Autonomy",
    name: "AI & Autonomy",
    discipline: "Perception, SLAM & ROS2",
    icon: "🤖",
    primaryColor: "#32a0a1",
    accentColor: "#8bd7d2",
    borderColor: "rgba(50, 160, 161, 0.5)",
    glowColor: "rgba(50, 160, 161, 0.3)",
    tagline: "REAL-TIME LIDAR SLAM & JETSON NEURAL COMPUTE",
  },
  Firmware: {
    id: "Firmware",
    name: "Embedded Firmware",
    discipline: "Microcontrollers & Discrete PID",
    icon: "💻",
    primaryColor: "#fff0c6",
    accentColor: "#ff8d51",
    borderColor: "rgba(255, 240, 198, 0.4)",
    glowColor: "rgba(255, 240, 198, 0.25)",
    tagline: "400HZ DISCRETE PID CONTROL & BARE-METAL C",
  },
  Combat: {
    id: "Combat",
    name: "Combat Robotics",
    discipline: "Hardox AR500 & Kinetic Rotors",
    icon: "⚔️",
    primaryColor: "#ff8d51",
    accentColor: "#fff0c6",
    borderColor: "rgba(255, 141, 81, 0.5)",
    glowColor: "rgba(255, 141, 81, 0.3)",
    tagline: "HARDOX 500 CHASSIS & 6500 RPM DRUM IMPACT",
  },
  Power: {
    id: "Power",
    name: "Power Systems",
    discipline: "High-Current ESC & Battery Architecture",
    icon: "⚡",
    primaryColor: "#8bd7d2",
    accentColor: "#ff8d51",
    borderColor: "rgba(139, 215, 210, 0.4)",
    glowColor: "rgba(255, 141, 81, 0.25)",
    tagline: "24.8V SOLID-STATE POWER BUSES & LIPO SAFETY",
  },
};

// Backward compatibility map
export const VILLAGE_THEMES = DIVISION_THEMES;

interface ShinobiProfileCardProps {
  user: SafeUser;
  onLogout?: () => void;
  allowVillageSwitching?: boolean;
  onVillageChange?: (village: DivisionType) => void;
}

export default function ShinobiProfileCard({
  user,
  onLogout,
  allowVillageSwitching = true,
  onVillageChange,
}: ShinobiProfileCardProps) {
  // Map any legacy village name to clean division
  const initialDiv: DivisionType =
    user.village_affiliation === "Konohagakure"
      ? "Combat"
      : user.village_affiliation === "Sunagakure"
      ? "Aerospace"
      : user.village_affiliation === "Kirigakure"
      ? "Autonomy"
      : user.village_affiliation === "Kumogakure"
      ? "Power"
      : user.village_affiliation === "Iwagakure"
      ? "Firmware"
      : (user.village_affiliation as DivisionType) in DIVISION_THEMES
      ? (user.village_affiliation as DivisionType)
      : "Combat";

  const [selectedDiv, setSelectedDiv] = useState<DivisionType>(initialDiv);
  const [activeTab, setActiveTab] = useState<"dossier" | "projects">("dossier");

  const theme = DIVISION_THEMES[selectedDiv] || DIVISION_THEMES["Combat"];

  // Parse user projects
  let projectBadges: string[] = [];
  try {
    projectBadges = JSON.parse(user.club_projects || "[]");
  } catch {
    projectBadges = [
      "Robo Arena 2.0 Hardox Chassis",
      "ATmega328P Discrete PID Loop",
      "Fixed-Wing Autonomous Drone v2",
    ];
  }
  if (!projectBadges.length) {
    projectBadges = [
      "Robo Arena 2.0 Hardox Chassis",
      "ATmega328P Discrete PID Loop",
      "Fixed-Wing Autonomous Drone v2",
    ];
  }

  const handleSelectDiv = (d: DivisionType) => {
    setSelectedDiv(d);
    if (onVillageChange) {
      onVillageChange(d);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      {/* DIVISION SELECTOR BAR */}
      {allowVillageSwitching && (
        <div className="w-full mb-6 flex flex-wrap items-center justify-center gap-2 p-1.5 bg-[#132225] border border-[#8bd7d2]/20 rounded-xl">
          {(Object.keys(DIVISION_THEMES) as DivisionType[]).map((dKey) => {
            const d = DIVISION_THEMES[dKey];
            const isSelected = selectedDiv === dKey;
            return (
              <button
                key={dKey}
                onClick={() => handleSelectDiv(dKey)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? "font-bold text-[#0c1618] shadow-md scale-105"
                    : "text-[#fff0c6]/60 hover:text-white hover:bg-white/5"
                }`}
                style={{
                  backgroundColor: isSelected ? d.primaryColor : "transparent",
                  borderWidth: 1,
                  borderColor: isSelected ? d.primaryColor : "transparent",
                }}
              >
                <span>{d.icon}</span>
                <span>{d.name}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* THE OFFICIAL ENGINEERING MEMBER CARD */}
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full rounded-2xl overflow-hidden border transition-all duration-500 select-none bg-[#132225]"
        style={{
          borderColor: theme.borderColor,
          boxShadow: `0 8px 32px ${theme.glowColor}, 0 0 1px ${theme.borderColor}`,
        }}
      >
        {/* CARD TOP BANNER */}
        <div
          className="px-6 py-4 border-b flex flex-wrap justify-between items-center gap-3"
          style={{
            borderColor: theme.borderColor,
            backgroundColor: `${theme.primaryColor}15`,
          }}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">{theme.icon}</span>
            <div>
              <p
                className="font-mono text-[10px] tracking-[0.25em] uppercase font-bold"
                style={{ color: theme.primaryColor }}
              >
                VNRVJIET ROBOTICS FOUNDRY // ROOM B-321
              </p>
              <h4 className="font-sans font-bold text-sm tracking-wide text-white flex items-center gap-2">
                <span>{theme.name}</span>
                <span className="text-[#fff0c6]/50 text-xs">({theme.discipline})</span>
              </h4>
            </div>
          </div>

          <div className="border border-[#8bd7d2]/20 px-3 py-1 bg-[#0c1618] rounded font-mono text-[10px] text-[#fff0c6] tracking-wider uppercase font-semibold">
            ID: #{user.id.slice(0, 8).toUpperCase()}
          </div>
        </div>

        {/* CARD BODY */}
        <div className="p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-center md:items-start">
          {/* LEFT: AVATAR & IDENTITY BADGE */}
          <div className="flex flex-col items-center text-center">
            <div
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl p-1 border flex items-center justify-center relative overflow-hidden bg-[#0c1618]"
              style={{
                borderColor: theme.primaryColor,
              }}
            >
              <div className="w-full h-full rounded-xl flex flex-col items-center justify-center border border-white/5">
                <span className="text-4xl mb-1">{theme.icon}</span>
                <span
                  className="font-mono text-xs font-bold tracking-wider uppercase"
                  style={{ color: theme.primaryColor }}
                >
                  {user.username.slice(0, 10)}
                </span>
              </div>
            </div>

            {/* Rank Pill */}
            <div
              className="mt-3 px-3 py-1 rounded-full border text-[10px] font-mono tracking-wider font-semibold"
              style={{
                borderColor: theme.borderColor,
                color: theme.primaryColor,
                backgroundColor: `${theme.primaryColor}15`,
              }}
            >
              RANK: {user.ninja_rank ? user.ninja_rank.toUpperCase() : "MEMBER"}
            </div>

            {/* Role indicator */}
            <p className="mt-1 font-mono text-[10px] text-[#8bd7d2]/70 tracking-wider uppercase">
              {user.role}
            </p>
          </div>

          {/* RIGHT: REGISTRATION STATS & PROJECT LEDGER */}
          <div className="flex-1 w-full flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-[#8bd7d2]/70 uppercase">
                    ENGINEER NAME
                  </p>
                  <h3 className="font-sans font-bold text-2xl sm:text-3xl text-white tracking-tight uppercase mt-0.5">
                    {user.username}
                  </h3>
                </div>

                <div className="text-right">
                  <p className="font-mono text-[10px] tracking-wider text-[#8bd7d2]/70 uppercase">
                    LAB CLEARANCE
                  </p>
                  <p
                    className="font-mono text-xs font-bold tracking-wider"
                    style={{ color: theme.primaryColor }}
                  >
                    LEVEL 4 // ACTIVE
                  </p>
                </div>
              </div>

              {/* Tagline */}
              <p
                className="font-mono text-xs text-[#fff0c6]/80 mt-2 border-l-2 pl-3 py-0.5"
                style={{ borderColor: theme.primaryColor }}
              >
                {theme.tagline}
              </p>

              {/* TAB NAVIGATION */}
              <div className="mt-5 flex gap-4 border-b border-[#8bd7d2]/15 pb-2">
                <button
                  onClick={() => setActiveTab("dossier")}
                  className={`font-mono text-xs tracking-wider uppercase transition-colors cursor-pointer font-semibold ${
                    activeTab === "dossier"
                      ? "text-white border-b-2"
                      : "text-[#fff0c6]/40 hover:text-white"
                  }`}
                  style={{ borderColor: activeTab === "dossier" ? theme.primaryColor : "transparent" }}
                >
                  [ 01 // OVERVIEW ]
                </button>
                <button
                  onClick={() => setActiveTab("projects")}
                  className={`font-mono text-xs tracking-wider uppercase transition-colors cursor-pointer font-semibold ${
                    activeTab === "projects"
                      ? "text-white border-b-2"
                      : "text-[#fff0c6]/40 hover:text-white"
                  }`}
                  style={{ borderColor: activeTab === "projects" ? theme.primaryColor : "transparent" }}
                >
                  [ 02 // HARDWARE PROJECTS ]
                </button>
              </div>

              {/* TAB CONTENT */}
              <div className="mt-4 min-h-[110px]">
                <AnimatePresence mode="wait">
                  {activeTab === "dossier" && (
                    <motion.div
                      key="dossier"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-2 sm:grid-cols-3 gap-3"
                    >
                      <div className="p-3 bg-[#0c1618] border border-[#8bd7d2]/15 rounded-lg">
                        <p className="font-mono text-[9px] text-[#8bd7d2]/70 uppercase">PROJECTS</p>
                        <p className="font-mono text-base font-bold text-white mt-0.5">
                          {user.missions_completed} <span className="text-[10px] text-[#fff0c6]/50 font-normal">COMPLETED</span>
                        </p>
                      </div>

                      <div className="p-3 bg-[#0c1618] border border-[#8bd7d2]/15 rounded-lg">
                        <p className="font-mono text-[9px] text-[#8bd7d2]/70 uppercase">FACILITY</p>
                        <p className="font-mono text-sm font-bold text-white mt-0.5">
                          ROOM B-321
                        </p>
                      </div>

                      <div className="p-3 bg-[#0c1618] border border-[#8bd7d2]/15 rounded-lg col-span-2 sm:col-span-1">
                        <p className="font-mono text-[9px] text-[#8bd7d2]/70 uppercase">STATUS</p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="w-2 h-2 rounded-full bg-[#8bd7d2] animate-pulse" />
                          <span className="font-mono text-[10px] text-[#8bd7d2] font-bold uppercase">
                            ACTIVE DUTY
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "projects" && (
                    <motion.div
                      key="projects"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-2"
                    >
                      {projectBadges.map((badge, idx) => (
                        <div
                          key={idx}
                          className="px-3 py-2 bg-[#0c1618] border border-[#8bd7d2]/20 rounded-lg flex items-center justify-between"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: theme.primaryColor }}
                            />
                            <span className="font-mono text-xs text-[#fff0c6]">
                              {badge}
                            </span>
                          </div>
                          <span className="font-mono text-[10px] text-[#8bd7d2] uppercase font-semibold">
                            ACTIVE
                          </span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* CARD BOTTOM CONTROLS */}
            <div className="mt-6 pt-4 border-t border-[#8bd7d2]/15 flex flex-wrap justify-between items-center gap-3">
              <div className="flex items-center gap-2 text-[#8bd7d2]/60 font-mono text-[10px] uppercase font-semibold">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: theme.primaryColor }} />
                <span>AIRBOTS FOUNDRY MEMBER ID</span>
              </div>

              {onLogout && (
                <button
                  onClick={onLogout}
                  className="px-3 py-1 bg-[#ff8d51]/15 hover:bg-[#ff8d51]/30 border border-[#ff8d51]/40 text-[#ff8d51] font-mono text-[10px] tracking-wider uppercase transition-all rounded cursor-pointer font-bold"
                >
                  DEACTIVATE SESSION // LOGOUT →
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
