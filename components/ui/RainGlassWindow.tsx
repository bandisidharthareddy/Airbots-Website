"use client";

import React, { useMemo } from "react";

/**
 * 60FPS Hardware-Accelerated Rainy Window Glass Overlay
 * Uses pure CSS transforms (GPU Compositor Thread) for zero-latency, silky 60fps performance on all devices.
 */
export default function RainGlassWindow() {
  // Generate deterministic raindrops and streaks
  const rainStreaks = useMemo(() => {
    return Array.from({ length: 32 }, (_, i) => {
      const left = ((i * 3.125 + (i % 7) * 1.7) % 100);
      const duration = 1.1 + (i % 5) * 0.28;
      const delay = (i % 9) * 0.22;
      const height = 45 + (i % 6) * 20;
      const opacity = 0.25 + (i % 4) * 0.15;
      return { id: i, left, duration, delay, height, opacity };
    });
  }, []);

  const waterDroplets = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => {
      const top = (i * 4.2 + (i % 5) * 3) % 95;
      const left = (i * 4.1 + (i % 6) * 7) % 96;
      const size = 3 + (i % 4) * 2;
      const opacity = 0.2 + (i % 3) * 0.18;
      return { id: i, top, left, size, opacity };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-10 select-none"
    >
      {/* 1. Condensation & Rainy Glass Blur Tint */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-950/20 via-black/40 to-black/75 backdrop-blur-[6px]" />

      {/* 2. Glass Vignette & Wet Surface Sheen */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,7,15,0.75)_100%)]" />

      {/* 3. Falling Rain Streaks (GPU Animated translateY) */}
      <div className="absolute inset-0 overflow-hidden opacity-75">
        {rainStreaks.map((streak) => (
          <div
            key={streak.id}
            className="absolute top-0 w-[1px] bg-gradient-to-b from-transparent via-cyan-200/60 to-white/90"
            style={{
              left: `${streak.left}%`,
              height: `${streak.height}px`,
              opacity: streak.opacity,
              animation: `rainFall ${streak.duration}s linear infinite`,
              animationDelay: `-${streak.delay}s`,
              willChange: "transform",
            }}
          />
        ))}
      </div>

      {/* 4. Static Condensation Droplets on Window Glass */}
      <div className="absolute inset-0">
        {waterDroplets.map((drop) => (
          <div
            key={drop.id}
            className="absolute rounded-full bg-cyan-100/40 shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
            style={{
              top: `${drop.top}%`,
              left: `${drop.left}%`,
              width: `${drop.size}px`,
              height: `${drop.size * 1.3}px`,
              opacity: drop.opacity,
              transform: "rotate(-10deg)",
            }}
          />
        ))}
      </div>

      {/* Inline styles for the pure CSS rain animation */}
      <style jsx>{`
        @keyframes rainFall {
          0% {
            transform: translate3d(0, -120px, 0);
          }
          100% {
            transform: translate3d(0, 105vh, 0);
          }
        }
      `}</style>
    </div>
  );
}
