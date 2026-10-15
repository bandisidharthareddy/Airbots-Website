"use client";

import React from "react";
import { useHud } from "@/components/context/HudContext";

/**
 * Floating HUD Visibility & Focus Mode Toggle
 * Allows users to show/hide UI overlays on demand,
 * and reflects real-time scroll auto-hiding state.
 */
export default function HudVisibilityToggle() {
  const { isHudVisible, toggleHud } = useHud();

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 select-none">
      <button
        onClick={toggleHud}
        type="button"
        title={isHudVisible ? "Click to enter Zen Focus Mode (Hide HUD overlays)" : "Click to restore full HUD overlays"}
        className={`px-3.5 py-1.5 rounded-lg flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-all cursor-pointer border backdrop-blur-md shadow-lg ${
          !isHudVisible
            ? "border-[#ff8d51] bg-[#ff8d51] text-[#0c1618] font-bold"
            : "border-[#8bd7d2]/30 bg-[#132225]/90 text-[#fff0c6]/80 hover:text-white hover:border-[#8bd7d2]/60"
        }`}
      >
        <span
          className={`w-2 h-2 rounded-full ${
            !isHudVisible ? "bg-[#0c1618]" : "bg-[#8bd7d2]"
          }`}
        />
        <span>
          {!isHudVisible ? "SHOW HUD" : "FOCUS MODE"}
        </span>
      </button>
    </div>
  );
}
