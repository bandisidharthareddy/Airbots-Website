"use client";

import React from "react";

interface FloralBackdropProps {
  className?: string;
}

/**
 * Hand-painted botanical watercolor floral backdrop in our exact palette
 * (#30BCED sky, #FC5130 tomato, #303036 graphite ink on #EAE8E1 concrete off-white).
 */
export default function FloralBackdrop({ className = "" }: FloralBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full bg-repeat opacity-[0.22] mix-blend-multiply ${className}`}
      style={{
        backgroundImage: "url('/images/floral-concrete-bg.jpg')",
        backgroundSize: "520px auto",
        maskImage: "linear-gradient(to bottom, transparent 0%, black 16%, black 94%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 16%, black 94%, transparent 100%)",
      }}
    />
  );
}
