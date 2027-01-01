"use client";

import React, { useId } from "react";

interface FloralBackdropProps {
  className?: string;
}

/**
 * Subtle engraved botanical/floral line-art watermark.
 * Adds organic depth behind concrete off-white sections without hurting readability.
 */
export default function FloralBackdrop({ className = "" }: FloralBackdropProps) {
  const uid = useId().replace(/:/g, "");
  const patternId = `floral-motif-${uid}`;

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full opacity-[0.07] ${className}`}
    >
      <defs>
        <pattern
          id={patternId}
          width="260"
          height="260"
          patternUnits="userSpaceOnUse"
        >
          {/* Central 6-petal botanical rosette */}
          <g transform="translate(130 130)" fill="none" stroke="#303036" strokeWidth="1.2">
            <circle r="10" />
            <circle r="24" strokeDasharray="3 4" />
            <path d="M0,-12 C14,-34 14,-58 0,-74 C-14,-58 -14,-34 0,-12 Z" />
            <path d="M0,-12 C14,-34 14,-58 0,-74 C-14,-58 -14,-34 0,-12 Z" transform="rotate(60)" />
            <path d="M0,-12 C14,-34 14,-58 0,-74 C-14,-58 -14,-34 0,-12 Z" transform="rotate(120)" />
            <path d="M0,-12 C14,-34 14,-58 0,-74 C-14,-58 -14,-34 0,-12 Z" transform="rotate(180)" />
            <path d="M0,-12 C14,-34 14,-58 0,-74 C-14,-58 -14,-34 0,-12 Z" transform="rotate(240)" />
            <path d="M0,-12 C14,-34 14,-58 0,-74 C-14,-58 -14,-34 0,-12 Z" transform="rotate(300)" />
            {/* Delicate curling stems & leaves */}
            <path d="M0,74 C22,94 52,96 76,78" />
            <path d="M0,-74 C-22,-94 -52,-96 -76,-78" />
            <path d="M-74,0 C-94,22 -96,52 -78,76" />
            <path d="M74,0 C94,-22 96,-52 78,-76" />
          </g>
          {/* Corner small blossom buds */}
          <g fill="none" stroke="#303036" strokeWidth="1">
            <circle cx="0" cy="0" r="18" />
            <circle cx="260" cy="0" r="18" />
            <circle cx="0" cy="260" r="18" />
            <circle cx="260" cy="260" r="18" />
            <path d="M18,0 C32,12 32,32 0,18" />
            <path d="M242,0 C228,12 228,32 260,18" />
            <path d="M18,260 C32,248 32,228 0,242" />
            <path d="M242,260 C228,248 228,228 260,242" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
