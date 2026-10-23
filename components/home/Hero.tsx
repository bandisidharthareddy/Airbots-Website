"use client";

import React from "react";
import { Link } from "next-view-transitions";
import { motion } from "framer-motion";
import { useHud } from "@/components/context/HudContext";

interface HeroProps {
  onReplayIntro?: () => void;
}

export default function Hero({ onReplayIntro }: HeroProps) {
  const { isHudVisible } = useHud();

  const handleScrollToPortals = () => {
    const portals = document.getElementById("portals");
    if (portals) {
      portals.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full min-h-[90vh] bg-transparent select-none flex flex-col justify-between pt-24 sm:pt-28 md:pt-32 px-4 sm:px-8 md:px-16 pb-12 sm:pb-16 overflow-hidden">
      
      {/* Subtle Architectural Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] [background-image:linear-gradient(to_right,#8bd7d2_1px,transparent_1px),linear-gradient(to_bottom,#8bd7d2_1px,transparent_1px)] [background-size:64px_64px]" />

      {/* TOP STATUS BAR: CLEAN, TECHNICAL STATUS */}
      <div
        className={`relative z-10 flex justify-between items-center w-full transition-opacity duration-300 ${
          isHudVisible ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-2.5 sm:gap-3 bg-[#132225]/80 px-3 py-1.5 rounded-full border border-[#8bd7d2]/20 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#8bd7d2] animate-pulse" />
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#fff0c6]/80 font-medium">
            ROOM B-321 // HARDWARE FOUNDRY
          </span>
        </div>

        <div className="flex items-center gap-2 bg-[#132225]/80 px-3 py-1.5 rounded-full border border-[#32a0a1]/30 backdrop-blur-md font-mono text-[10px] tracking-[0.18em] text-[#8bd7d2]">
          <span className="text-[#32a0a1]">SYSTEM:</span>
          <span className="text-[#fff0c6] font-semibold">ALL SENSORS NORMAL</span>
        </div>
      </div>

      {/* CENTER: MAJESTIC, BREATHABLE, MONUMENTAL HERO */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center justify-center text-center my-auto py-10 sm:py-14 md:py-20"
      >
        {/* Modern Pill Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#132225] border border-[#8bd7d2]/30 mb-6 sm:mb-8 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff8d51]" />
          <span className="font-mono text-[10px] sm:text-xs text-[#fff0c6] tracking-[0.25em] uppercase font-semibold">
            VNRVJIET ROBOTICS DIVISION
          </span>
          <span className="text-[#8bd7d2]/40 text-xs">|</span>
          <span className="font-mono text-[10px] text-[#8bd7d2] tracking-wider">EST. 2025</span>
        </div>

        {/* Monumental Clean Typography */}
        <h1 className="font-heading font-black text-6xl xs:text-7xl sm:text-8xl md:text-9xl lg:text-[12vw] text-white tracking-tight leading-none select-none drop-shadow-[0_12px_40px_rgba(0,0,0,0.8)]">
          AIRBOTS
        </h1>

        {/* Clean Official Subtitle */}
        <p className="font-mono text-xs sm:text-sm md:text-base text-[#fff0c6]/80 max-w-2xl mx-auto leading-relaxed mt-5 sm:mt-7 tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] px-4">
          The Official Competitive Robotics & Autonomous Systems Club of VNRVJIET
        </p>

        {/* Technical Highlights Row */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 mt-8 max-w-xl">
          <span className="px-3 py-1 rounded bg-[#132225]/70 border border-[#8bd7d2]/20 font-mono text-[10px] sm:text-[11px] text-[#8bd7d2] tracking-wider">
            15+ ROBOTS BUILT
          </span>
          <span className="px-3 py-1 rounded bg-[#132225]/70 border border-[#32a0a1]/30 font-mono text-[10px] sm:text-[11px] text-[#fff0c6]/90 tracking-wider">
            400HZ TELEMETRY
          </span>
          <span className="px-3 py-1 rounded bg-[#132225]/70 border border-[#ff8d51]/30 font-mono text-[10px] sm:text-[11px] text-[#ff8d51] tracking-wider">
            27 NATIONAL VICTORIES
          </span>
        </div>
      </motion.div>

      {/* BOTTOM ACTION BUTTONS: SPACIOUS & CLEAN */}
      <div
        className={`relative z-10 flex flex-col sm:flex-row justify-between items-center sm:items-end gap-5 sm:gap-6 w-full transition-opacity duration-300 ${
          isHudVisible ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Navigation Action Buttons: Solid, clean, modern */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3.5 w-full sm:w-auto">
          <Link
            href="/arsenal"
            className="clean-btn-secondary px-5 py-3 font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase font-bold text-center whitespace-nowrap rounded-lg"
          >
            OUR ROBOTS
          </Link>

          <Link
            href="/telemetry"
            className="clean-btn-secondary px-5 py-3 font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase font-bold text-center whitespace-nowrap rounded-lg"
          >
            LIVE TELEMETRY
          </Link>

          <Link
            href="/arena"
            className="clean-btn-secondary px-5 py-3 font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase font-bold text-center whitespace-nowrap rounded-lg"
          >
            TOURNAMENTS
          </Link>

          <Link
            href="/cadre-intake"
            className="clean-btn-primary px-6 py-3 font-mono text-[11px] sm:text-xs tracking-[0.18em] uppercase font-bold text-center whitespace-nowrap rounded-lg shadow-[0_4px_24px_rgba(255,141,81,0.35)]"
          >
            JOIN THE TEAM
          </Link>
        </div>

        {/* Scroll Prompt */}
        <button
          onClick={handleScrollToPortals}
          type="button"
          className="px-4 py-2.5 rounded-lg bg-[#132225]/80 hover:bg-[#132225] border border-[#8bd7d2]/25 font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#fff0c6]/80 hover:text-[#fff0c6] transition-all flex items-center gap-2 cursor-pointer mt-2 sm:mt-0"
        >
          <span>EXPLORE LAB</span>
          <span className="text-[#ff8d51] font-bold">↓</span>
        </button>
      </div>

    </section>
  );
}
