"use client";

import React from "react";

interface FloralBackdropProps {
  className?: string;
}

/**
 * Full-page hand-painted watercolor & fine-ink robotics backdrop pinned at z-0.
 * Features planetary gears, robotic arm joints, servo motors, PCB traces,
 * drone propellers, and springs in #30BCED, #FC5130, and #303036 on #EAE8E1.
 */
export default function FloralBackdrop({ className = "" }: FloralBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 w-full h-full bg-repeat opacity-[0.24] mix-blend-multiply ${className}`}
      style={{
        backgroundImage: "url('/images/robotics-concrete-bg.jpg')",
        backgroundSize: "520px auto",
      }}
    />
  );
}
