"use client";

import React from "react";
import { motion } from "framer-motion";

export function BlueprintTrainer({ className = "" }: { className?: string }) {
  return (
    <motion.div
      animate={{ y: [0, -6, 0, 6, 0] }}
      transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      className={`pointer-events-none select-none relative overflow-hidden will-change-transform ${className}`}
    >
      <svg
        viewBox="0 0 1200 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full opacity-20"
      >
        <defs>
          <pattern id="cadGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFFFF" strokeWidth="0.3" strokeOpacity="0.15" />
          </pattern>
        </defs>

        {/* Blueprint CAD Coordinate Grid */}
        <rect width="1200" height="800" fill="url(#cadGrid)" />

        {/* Aircraft Centerline & Coordinate Axes */}
        <line x1="600" y1="50" x2="600" y2="750" stroke="#00F0FF" strokeWidth="0.8" strokeDasharray="12 4 3 4" strokeOpacity="0.6" />
        <line x1="100" y1="400" x2="1100" y2="400" stroke="#00F0FF" strokeWidth="0.8" strokeDasharray="12 4 3 4" strokeOpacity="0.4" />

        {/* Main Wing Assembly (1160mm Wingspan) */}
        <path d="M 600 320 L 80 340 L 90 440 L 600 420 Z" stroke="#FAFAFA" strokeWidth="1.2" strokeOpacity="0.8" />
        <path d="M 600 320 L 1120 340 L 1110 440 L 600 420 Z" stroke="#FAFAFA" strokeWidth="1.2" strokeOpacity="0.8" />

        {/* Wing Spars (Carbon Fiber Main Spar) */}
        <line x1="100" y1="365" x2="1100" y2="365" stroke="#FF3366" strokeWidth="1" strokeOpacity="0.7" />
        <line x1="120" y1="400" x2="1080" y2="400" stroke="#00F0FF" strokeWidth="0.6" strokeDasharray="6 3" strokeOpacity="0.6" />

        {/* Wing Rib Stations (12 Internal Aerodynamic Ribs) */}
        {[160, 240, 320, 400, 480, 560, 640, 720, 800, 880, 960, 1040].map((x, i) => (
          <g key={i}>
            <line x1={x} y1="335" x2={x} y2="425" stroke="#FAFAFA" strokeWidth="0.6" strokeOpacity="0.5" />
            <text x={x - 8} y="330" fill="#00F0FF" fontSize="7" fontFamily="monospace" opacity="0.6">R-{i + 1}</text>
          </g>
        ))}

        {/* Ailerons */}
        <rect x="140" y="415" width="380" height="20" stroke="#FFDE00" strokeWidth="0.8" strokeOpacity="0.7" />
        <rect x="680" y="415" width="380" height="20" stroke="#FFDE00" strokeWidth="0.8" strokeOpacity="0.7" />

        {/* Fuselage (820mm Length) */}
        <path d="M 600 120 C 585 140, 570 240, 575 400 L 585 640 L 595 720 L 605 720 L 615 640 L 625 400 C 630 240, 615 140, 600 120 Z" stroke="#FAFAFA" strokeWidth="1.5" strokeOpacity="0.9" />

        {/* Motor Mount Firewall & A2212 1400KV Propeller Disc */}
        <circle cx="600" cy="120" r="16" stroke="#FF3366" strokeWidth="1" strokeOpacity="0.9" />
        <circle cx="600" cy="120" r="110" stroke="#00F0FF" strokeWidth="0.7" strokeDasharray="4 4" strokeOpacity="0.4" />
        <text x="615" y="115" fill="#FF3366" fontSize="9" fontFamily="monospace" opacity="0.8">A2212 1400KV BRUSHLESS</text>
        <text x="615" y="128" fill="#FAFAFA" fontSize="8" fontFamily="monospace" opacity="0.6">8x4.5 PROP DISC Ø228.6mm</text>

        {/* Horizontal & Vertical Stabilizer */}
        <path d="M 600 640 L 440 670 L 450 715 L 600 705 L 750 715 L 760 670 Z" stroke="#FAFAFA" strokeWidth="1" strokeOpacity="0.8" />
        <rect x="460" y="695" width="280" height="18" stroke="#FFDE00" strokeWidth="0.8" strokeOpacity="0.6" />

        {/* Center of Gravity (CG) Marker */}
        <circle cx="600" cy="370" r="12" stroke="#FF3366" strokeWidth="1" strokeOpacity="0.8" />
        <path d="M 600 358 L 600 382 M 588 370 L 612 370" stroke="#FF3366" strokeWidth="1" strokeOpacity="0.8" />
        <path d="M 600 370 L 612 370 A 12 12 0 0 1 600 382 Z" fill="#FF3366" fillOpacity="0.4" />
        <path d="M 600 370 L 588 370 A 12 12 0 0 1 600 358 Z" fill="#FF3366" fillOpacity="0.4" />
        <text x="618" y="373" fill="#FF3366" fontSize="8" fontFamily="monospace" fontWeight="bold">CG 68mm MAC</text>

        {/* Dimension Lines */}
        <line x1="80" y1="280" x2="1120" y2="280" stroke="#00F0FF" strokeWidth="0.8" strokeOpacity="0.7" />
        <line x1="80" y1="270" x2="80" y2="340" stroke="#00F0FF" strokeWidth="0.6" strokeOpacity="0.7" />
        <line x1="1120" y1="270" x2="1120" y2="340" stroke="#00F0FF" strokeWidth="0.6" strokeOpacity="0.7" />
        <polygon points="80,280 95,277 95,283" fill="#00F0FF" fillOpacity="0.7" />
        <polygon points="1120,280 1105,277 1105,283" fill="#00F0FF" fillOpacity="0.7" />
        <text x="560" y="274" fill="#00F0FF" fontSize="10" fontFamily="monospace" fontWeight="bold">1160.00 mm WINGSPAN</text>

        <line x1="40" y1="120" x2="40" y2="720" stroke="#00F0FF" strokeWidth="0.8" strokeOpacity="0.7" />
        <line x1="30" y1="120" x2="575" y2="120" stroke="#00F0FF" strokeWidth="0.6" strokeDasharray="3 3" strokeOpacity="0.5" />
        <line x1="30" y1="720" x2="595" y2="720" stroke="#00F0FF" strokeWidth="0.6" strokeDasharray="3 3" strokeOpacity="0.5" />
        <polygon points="40,120 37,135 43,135" fill="#00F0FF" fillOpacity="0.7" />
        <polygon points="40,720 37,705 43,705" fill="#00F0FF" fillOpacity="0.7" />
        <text x="15" y="425" fill="#00F0FF" fontSize="9" fontFamily="monospace" transform="rotate(-90 15 425)" fontWeight="bold">820.00 mm LENGTH</text>

      </svg>
    </motion.div>
  );
}

export function BlueprintHardox({ className = "" }: { className?: string }) {
  return (
    <motion.div
      animate={{ y: [0, -6, 0, 6, 0] }}
      transition={{ repeat: Infinity, duration: 9, ease: "easeInOut", delay: 1 }}
      className={`pointer-events-none select-none relative overflow-hidden will-change-transform ${className}`}
    >
      <svg
        viewBox="0 0 1000 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full opacity-20"
      >
        <defs>
          <pattern id="cadGridHardox" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#FFFFFF" strokeWidth="0.25" strokeOpacity="0.12" />
          </pattern>
        </defs>

        <rect width="1000" height="800" fill="url(#cadGridHardox)" />

        <line x1="500" y1="50" x2="500" y2="750" stroke="#FF3366" strokeWidth="0.8" strokeDasharray="10 4 2 4" strokeOpacity="0.6" />
        <line x1="100" y1="420" x2="900" y2="420" stroke="#FF3366" strokeWidth="0.8" strokeDasharray="10 4 2 4" strokeOpacity="0.4" />

        <path
          d="M 280 180 L 720 180 L 790 320 L 820 620 L 750 690 L 250 690 L 180 620 L 210 320 Z"
          stroke="#FAFAFA"
          strokeWidth="1.8"
          strokeOpacity="0.9"
        />

        <rect x="260" y="220" width="480" height="120" stroke="#00F0FF" strokeWidth="1" strokeOpacity="0.7" />
        <rect x="250" y="380" width="500" height="190" stroke="#FAFAFA" strokeWidth="0.8" strokeDasharray="5 3" strokeOpacity="0.6" />

        <g transform="translate(500, 280)">
          <rect x="-180" y="-35" width="360" height="70" rx="6" stroke="#FF3366" strokeWidth="1.5" strokeOpacity="0.9" fill="#FF3366" fillOpacity="0.08" />
          <path d="M -180 -35 L -160 -50 L -140 -35 L -120 -50 L -100 -35" stroke="#FFDE00" strokeWidth="1.2" strokeOpacity="0.8" />
          <path d="M 180 -35 L 160 -50 L 140 -35 L 120 -50 L 100 -35" stroke="#FFDE00" strokeWidth="1.2" strokeOpacity="0.8" />
          <path d="M -180 35 L -160 50 L -140 35 L -120 50 L -100 35" stroke="#FFDE00" strokeWidth="1.2" strokeOpacity="0.8" />
          <path d="M 180 35 L 160 50 L 140 35 L 120 50 L 100 35" stroke="#FFDE00" strokeWidth="1.2" strokeOpacity="0.8" />
          
          <circle cx="0" cy="0" r="28" stroke="#00F0FF" strokeWidth="1.2" strokeOpacity="0.9" />
          <circle cx="0" cy="0" r="14" stroke="#FAFAFA" strokeWidth="0.8" strokeOpacity="0.8" />
          <circle cx="-130" cy="0" r="18" stroke="#00F0FF" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="130" cy="0" r="18" stroke="#00F0FF" strokeWidth="0.8" strokeOpacity="0.7" />
          
          <text x="0" y="5" textAnchor="middle" fill="#FF3366" fontSize="9" fontFamily="monospace" fontWeight="bold">6500 RPM TUNGSTEN</text>
        </g>

        <g transform="translate(320, 480)">
          <rect x="-40" y="-60" width="80" height="120" rx="4" stroke="#00F0FF" strokeWidth="1" strokeOpacity="0.8" />
          <circle cx="0" cy="0" r="24" stroke="#FAFAFA" strokeWidth="0.8" strokeOpacity="0.6" />
          <text x="0" y="4" textAnchor="middle" fill="#00F0FF" fontSize="7" fontFamily="monospace">DRIVE L</text>
        </g>
        <g transform="translate(680, 480)">
          <rect x="-40" y="-60" width="80" height="120" rx="4" stroke="#00F0FF" strokeWidth="1" strokeOpacity="0.8" />
          <circle cx="0" cy="0" r="24" stroke="#FAFAFA" strokeWidth="0.8" strokeOpacity="0.6" />
          <text x="0" y="4" textAnchor="middle" fill="#00F0FF" fontSize="7" fontFamily="monospace">DRIVE R</text>
        </g>

        <rect x="420" y="430" width="160" height="110" stroke="#FFDE00" strokeWidth="0.8" strokeDasharray="4 2" strokeOpacity="0.7" />
        <text x="500" y="485" textAnchor="middle" fill="#FFDE00" fontSize="8" fontFamily="monospace">6S 22.2V LiPo BAY</text>
        <rect x="435" y="560" width="130" height="50" stroke="#FAFAFA" strokeWidth="0.7" strokeOpacity="0.6" />
        <text x="500" y="590" textAnchor="middle" fill="#FAFAFA" fontSize="7" fontFamily="monospace">VESC 100A ESC</text>

        {[-160, -80, 0, 80, 160].map((dx, i) => (
          <g key={i}>
            <circle cx={500 + dx} cy="195" r="4.5" stroke="#FAFAFA" strokeWidth="0.8" strokeOpacity="0.7" />
            <circle cx={500 + dx} cy="675" r="4.5" stroke="#FAFAFA" strokeWidth="0.8" strokeOpacity="0.7" />
          </g>
        ))}

        <line x1="160" y1="180" x2="160" y2="690" stroke="#00F0FF" strokeWidth="0.8" strokeOpacity="0.7" />
        <polygon points="160,180 157,195 163,195" fill="#00F0FF" fillOpacity="0.8" />
        <polygon points="160,690 157,675 163,675" fill="#00F0FF" fillOpacity="0.8" />
        <text x="140" y="440" fill="#00F0FF" fontSize="9" fontFamily="monospace" transform="rotate(-90 140 440)" fontWeight="bold">510.00 mm LENGTH</text>

        <line x1="180" y1="730" x2="820" y2="730" stroke="#00F0FF" strokeWidth="0.8" strokeOpacity="0.7" />
        <polygon points="180,730 195,727 195,733" fill="#00F0FF" fillOpacity="0.8" />
        <polygon points="820,730 805,727 805,733" fill="#00F0FF" fillOpacity="0.8" />
        <text x="440" y="750" fill="#00F0FF" fontSize="9" fontFamily="monospace" fontWeight="bold">640.00 mm WIDTH</text>

        <g transform="translate(640, 50)">
          <rect width="310" height="95" stroke="#FAFAFA" strokeWidth="1" strokeOpacity="0.6" fill="#000000" fillOpacity="0.8" />
          <line x1="0" y1="30" x2="310" y2="30" stroke="#FAFAFA" strokeWidth="0.5" strokeOpacity="0.5" />
          <line x1="160" y1="30" x2="160" y2="95" stroke="#FAFAFA" strokeWidth="0.5" strokeOpacity="0.5" />
          
          <text x="15" y="20" fill="#FAFAFA" fontSize="10" fontFamily="monospace" fontWeight="bold">KINETIC MONOCOQUE // ROOM B-321</text>
          <text x="15" y="48" fill="#FF3366" fontSize="8" fontFamily="monospace">PLATE: HARDOX 500 (4.0mm)</text>
          <text x="15" y="60" fill="#FAFAFA" fontSize="7" fontFamily="monospace" opacity="0.7">WEAPON: DRUM SPINNER AR500</text>
          
          <text x="175" y="48" fill="#FFDE00" fontSize="8" fontFamily="monospace">CLASS: 15.00 KG COMBAT</text>
          <text x="175" y="60" fill="#00F0FF" fontSize="7" fontFamily="monospace">REV: 2.14 // CNC WATERJET</text>
          
          <text x="15" y="82" fill="#FAFAFA" fontSize="7" fontFamily="monospace" opacity="0.7">LEAD: ABHISHEK / KINEMATICS</text>
        </g>
      </svg>
    </motion.div>
  );
}
