"use client";

import React, { useId } from "react";

interface LiquidDividerProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
  className?: string;
}

/**
 * Seamless organic marbled watercolor boundary divider.
 * When topColor or bottomColor is "transparent", the floral backdrop underneath
 * shows cleanly through the swirling watercolor pigment seam.
 */
export default function LiquidDivider({
  topColor = "transparent",
  bottomColor = "#303036",
  flip = false,
  className = "",
}: LiquidDividerProps) {
  const uid = useId().replace(/:/g, "");
  const filterId = `paint-smudge-${uid}`;
  const isBottomSolid = bottomColor !== "transparent";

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
              baseFrequency="0.012 0.04"
              numOctaves="3"
              seed="12"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="24"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          <linearGradient id={`swirl-a-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#30BCED" stopOpacity="0.62" />
            <stop offset="48%" stopColor="#FC5130" stopOpacity="0.56" />
            <stop offset="100%" stopColor="#303036" stopOpacity="0.50" />
          </linearGradient>

          <linearGradient id={`swirl-b-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FC5130" stopOpacity="0.46" />
            <stop offset="52%" stopColor="#30BCED" stopOpacity="0.50" />
            <stop offset="100%" stopColor="#050401" stopOpacity="0.42" />
          </linearGradient>
        </defs>

        <g filter={`url(#${filterId})`}>
          <path
            d="M-40,46 C180,10 340,94 540,54 C760,12 940,88 1140,40 C1280,10 1370,62 1480,50 L1480,170 L-40,170 Z"
            fill={`url(#swirl-a-${uid})`}
          />
          <path
            d="M-40,66 C210,102 400,20 620,60 C820,96 1020,26 1230,70 C1330,88 1400,56 1480,64 L1480,170 L-40,170 Z"
            fill={`url(#swirl-b-${uid})`}
          />
          {isBottomSolid && (
            <path
              d="M-40,78 C160,48 310,98 490,72 C700,40 880,102 1090,66 C1240,42 1360,88 1480,74 L1480,170 L-40,170 Z"
              fill={bottomColor}
            />
          )}
        </g>

        {isBottomSolid && (
          <rect x="0" y="102" width="1440" height="22" fill={bottomColor} />
        )}
      </svg>
    </div>
  );
}
