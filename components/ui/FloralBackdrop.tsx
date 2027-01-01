"use client";

import React from "react";

interface FloralBackdropProps {
  className?: string;
}

/**
 * Full-page hand-painted botanical watercolor floral backdrop pinned at the bottom layer (z-0).
 * Sits beneath all concrete sections so the pattern flows continuously across every page.
 */
export default function FloralBackdrop({ className = "" }: FloralBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 w-full h-full bg-repeat opacity-[0.20] mix-blend-multiply ${className}`}
      style={{
        backgroundImage: "url('/images/floral-concrete-bg.jpg')",
        backgroundSize: "520px auto",
      }}
    />
  );
}
