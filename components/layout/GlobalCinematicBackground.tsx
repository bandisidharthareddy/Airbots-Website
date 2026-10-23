"use client";

import React from "react";

/**
 * Clean Architectural Background
 * Plain, modern, high-contrast surface using the 4-color palette:
 * - #0c1618 (Deep Slate-Teal base)
 * - #32a0a1 (Coastal Teal subtle ambient glow)
 * - #8bd7d2 (Soft Aqua hairline grid)
 * - #ff8d51 (Warm Coral corner spark)
 */
export default function GlobalCinematicBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#0c1618] select-none"
    >
      {/* Subtle Architectural Dot Matrix Grid */}
      <div 
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `radial-gradient(#8bd7d2 1px, transparent 1px)`,
          backgroundSize: "32px 32px"
        }}
      />

      {/* Soft Ambient Light Cones */}
      <div className="absolute -top-32 left-1/4 w-[600px] h-[600px] bg-[#32a0a1]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-[#8bd7d2]/08 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-32 left-10 w-[500px] h-[500px] bg-[#ff8d51]/06 rounded-full blur-[150px] pointer-events-none" />

      {/* Gentle Vignette for Text Contrast */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(12,22,24,0.7)_100%)] pointer-events-none" />
    </div>
  );
}
