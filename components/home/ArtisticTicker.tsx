"use client";

import React from "react";
import { useHud } from "@/components/context/HudContext";

export default function ArtisticTicker() {
  const { isHudVisible } = useHud();

  const tickerItems = [
    { text: "ROOM B-321 HARDWARE LAB", color: "text-[#fff0c6] font-bold" },
    { text: "DEPT. OF ELECTRONICS & INSTRUMENTATION ENG", color: "text-[#8bd7d2]" },
    { text: "VNRVJIET HYDERABAD", color: "text-[#ff8d51] font-bold" },
    { text: "HARDOX 500 KINETIC COMBAT ROTORS", color: "text-[#fff0c6]/90" },
    { text: "400HZ DISCRETE PID CONTROL", color: "text-[#32a0a1] font-semibold" },
    { text: "27 NATIONAL TOURNAMENT VICTORIES", color: "text-[#ff8d51] font-bold" },
    { text: "AUTONOMOUS FLIGHT & SLAM NAVIGATION", color: "text-[#8bd7d2]" },
    { text: "RAPID CNC & PCB PROTOTYPING", color: "text-[#fff0c6]" },
  ];

  return (
    <div
      className={`w-full relative z-25 h-11 flex items-center bg-[#0c1618] border-y border-[#8bd7d2]/15 overflow-hidden select-none transition-opacity duration-200 ${
        isHudVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {[0, 1].map((blockIdx) => (
          <div key={blockIdx} className="flex items-center gap-8 flex-shrink-0">
            {tickerItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-8">
                <span className={`text-[11px] sm:text-xs tracking-[0.2em] uppercase font-mono ${item.color}`}>
                  {item.text}
                </span>
                <span className="text-[10px] text-[#ff8d51] font-mono select-none">
                  //
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
