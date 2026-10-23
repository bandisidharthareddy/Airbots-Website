"use client";

import React from "react";

interface HankoSealProps {
  text?: string; // 2 or 4 character kanji / symbol, e.g. "創製", "鋼刃", "壱班", "極意"
  subtext?: string; // Optional micro stamp like "B-321" or "AIR"
  size?: "sm" | "md" | "lg";
  className?: string;
  variant?: "square" | "circle";
  rotate?: number;
}

export default function HankoSeal({
  text = "創製",
  subtext = "B-321",
  size = "md",
  className = "",
  variant = "square",
  rotate = -3,
}: HankoSealProps) {
  const sizeMap = {
    sm: "w-9 h-9 text-[10px]",
    md: "w-12 h-12 text-[13px]",
    lg: "w-16 h-16 text-[16px]",
  };

  const isCircle = variant === "circle";

  return (
    <div
      className={`inline-flex flex-col items-center justify-center p-1 border-2 border-sharingan-red text-sharingan-red select-none pointer-events-none transition-transform duration-300 hover:rotate-0 ${
        isCircle ? "rounded-full" : "rounded-sm"
      } ${sizeMap[size]} ${className}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        backgroundColor: "rgba(255, 30, 39, 0.06)",
      }}
      title="Foundry Hanko Seal"
      aria-hidden="true"
    >
      <div
        className={`w-full h-full flex flex-col items-center justify-center border border-sharingan-red/70 ${
          isCircle ? "rounded-full" : "rounded-[1px]"
        }`}
      >
        <span className="font-serif font-bold tracking-widest leading-none">
          {text}
        </span>
        {subtext && (
          <span className="font-mono text-[7px] tracking-tight uppercase opacity-85 mt-0.5 scale-90">
            {subtext}
          </span>
        )}
      </div>
    </div>
  );
}
