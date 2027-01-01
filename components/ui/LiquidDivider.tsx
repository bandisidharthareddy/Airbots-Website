"use client";

import React, { useId } from "react";

interface LiquidDividerProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
  className?: string;
}

/**
 * Organic marbled watercolor boundary divider.
 * Uses SVG feTurbulence + feDisplacementMap so adjacent pigments (#30BCED, #FC5130, #303036)
 * smudge and swirl together realistically along the seam between sections.
 */
export default function LiquidDivider({
  topColor = "#EAE8E1",
  bottomColor = "#303036",
  flip = false,
  className = "",
}: LiquidDividerProps) {
  const uid = useId().replace(/:/g, "");
  const filterId = `paint-smudge-${uid}`;

  return (
    <div
      className={`w-full overflow-hidden leading-none select-none pointer-events-none relative ${
        flip ? "rotate-180" : ""
      } ${className}`}
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-[76px] sm:h-[104px] md:h-[120px] block"
      >
        <defs>
          <filter id={filterId} x="-5%" y="-25%" width="110%" height="150%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014 0.045"
              numOctaves="3"
              seed="12"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="28"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          <linearGradient id={`swirl-a-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#30BCED" stopOpacity="0.6" />
            <stop offset="48%" stopColor="#FC5130" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#303036" stopOpacity="0.5" />
          </linearGradient>

          <linearGradient id={`swirl-b-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FC5130" stopOpacity="0.45" />
            <stop offset="52%" stopColor="#30BCED" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#050401" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        <g filter={`url(#${filterId})`}>
          {/* Soft dispersing pigment trail 1 */}
          <path
            d="M0,48 C180,10 340,98 540,56 C760,12 940,92 1140,42 C1280,10 1370,64 1440,52 L1440,120 L0,120 Z"
            fill={`url(#swirl-a-${uid})`}
          />
          {/* Counter-swirl pigment trail 2 */}
          <path
            d="M0,68 C210,108 400,18 620,62 C820,102 1020,24 1230,72 C1330,92 1400,58 1440,66 L1440,120 L0,120 Z"
            fill={`url(#swirl-b-${uid})`}
          />
          {/* Main organic paint curl bridging into bottomColor */}
          <path
            d="M0,78 C160,46 310,104 490,74 C700,40 880,108 1090,68 C1240,42 1360,92 1440,76 L1440,120 L0,120 Z"
            fill={bottomColor}
          />
        </g>
      </svg>
    </div>
  );
}
