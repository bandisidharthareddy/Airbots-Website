"use client";

import React, { useEffect, useState } from "react";

export default function CyberAudioWave({ active = true }: { active?: boolean }) {
  const [bars, setBars] = useState([24, 60, 40, 80, 50, 95, 35, 70, 45, 85, 30, 65]);

  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => {
      setBars(prev => prev.map(() => 15 + Math.floor(Math.random() * 85)));
    }, 120);
    return () => clearInterval(interval);
  }, [active]);

  return (
    <div className="flex items-end gap-[3px] h-5 px-2 py-0.5 rounded bg-void/60 border border-chakra-orange/30">
      {bars.map((height, i) => (
        <span
          key={i}
          className="w-[2px] rounded-full transition-all duration-100 ease-out"
          style={{
            height: `${height}%`,
            backgroundColor: i % 2 === 0 ? "#FF6B00" : "#FF1E27",
            boxShadow: `0 0 6px ${i % 2 === 0 ? "rgba(255,107,0,0.8)" : "rgba(255,30,39,0.8)"}`
          }}
        />
      ))}
    </div>
  );
}
