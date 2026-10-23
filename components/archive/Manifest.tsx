"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import NarutoIcon from "@/components/ui/NarutoIcon";

interface VesselSpec {
  id: string;
  tag: string;
  squadron: string;
  title: string;
  specs: string;
  desc: string;
  bgImage: string;
  gridSpan: string;
  emblem: string;
  emblemAlt: string;
}

const FLEET: VesselSpec[] = [
  {
    id: "01",
    tag: "AEROSPACE // RECON WING",
    squadron: "LEAF RECON AIR WING",
    title: "116cm Kurama-Recon Fixed Wing",
    specs: "1160mm SPAN | A2212 1400KV | 3S 2200mAh | SAGE AUTOPILOT",
    desc: "Aerodynamic carbon-balsa composite airframe engineered for autonomous perimeter reconnaissance, low Reynolds efficiency, and automated loiter missions.",
    bgImage: "/assets/aerospace_drone.jpg",
    gridSpan: "md:col-span-8",
    emblem: "/assets/naruto_svgs/Simbolo_konoha.svg",
    emblemAlt: "Leaf Aerial Squadron Mark",
  },
  {
    id: "02",
    tag: "KINETIC // COMBAT",
    squadron: "AKATSUKI HEAVY STRIKE",
    title: "Hardox 500 Strike Unit",
    specs: "6500 RPM DRUM | HARDOX AR500 | 15KG BATTLEBOT",
    desc: "Monocoque high-energy combat robot fitted with counter-balanced tungsten drum weapon and dual brushless planetary drive motors.",
    bgImage: "/assets/combat_robot.jpg",
    gridSpan: "md:col-span-4",
    emblem: "/assets/naruto_svgs/Akatsuki_nuage.svg",
    emblemAlt: "Akatsuki Kinetic Strike Mark",
  },
  {
    id: "03",
    tag: "AUTONOMOUS // SENSING",
    squadron: "3-TOMOE OPTICAL TRACKING",
    title: "Sharingan-3T Optical Racer",
    specs: "400Hz PID LOOP | QTR-8RC ARRAY | ATMEGA328P",
    desc: "Discrete PID-controlled line follower operating with sub-millisecond optical ADC polling, high-friction neoprene tires, and magnetic downforce.",
    bgImage: "/assets/lfr_tracker.jpg",
    gridSpan: "md:col-span-5",
    emblem: "/assets/naruto_svgs/Sharingan_triple.svg",
    emblemAlt: "Sharingan Ocular Sensor Mark",
  },
  {
    id: "04",
    tag: "RESEARCH // PERCEPTION",
    squadron: "FUINJUTSU MATRIX UNIT",
    title: "Sage Perception Testbed Rover",
    specs: "ROS2 HUMBLE | RPLIDAR A2 | RINNEGAN 3D SLAM",
    desc: "All-terrain 6-wheel rocker-bogie testbed rover deployed for indoor/outdoor mapping, path planning, and autonomous obstacle navigation.",
    bgImage: "/assets/research_chassis.jpg",
    gridSpan: "md:col-span-7",
    emblem: "/assets/naruto_svgs/Sasuke_invocation_arms.svg",
    emblemAlt: "Fuinjutsu Sealing Array Mark",
  },
];

export default function Manifest() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="manifest" className="relative w-full bg-void py-32 px-6 md:px-16 z-20">
      
      {/* Section Header */}
      <div className="max-w-[1400px] mx-auto mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <span className="font-mono text-xs tracking-[0.25em] text-sharingan-red uppercase block mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sharingan-red animate-pulse" />
            02 // VARSITY FLEET & SQUADRONS
          </span>
          <h2 className="font-serif text-5xl sm:text-7xl md:text-8xl text-editorial tracking-tight">
            The Arsenal
          </h2>
        </div>
        <p className="font-mono text-xs text-editorial/60 max-w-sm leading-relaxed uppercase tracking-wider">
          Custom combat & autonomous robotics engineered within Foundry Room B-321.
        </p>
      </div>

      {/* Strict Tailwind Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 max-w-[1400px] mx-auto">
        {FLEET.map((vessel) => {
          const isHovered = hoveredId === vessel.id;

          return (
            <motion.div
              key={vessel.id}
              onMouseEnter={() => setHoveredId(vessel.id)}
              onMouseLeave={() => setHoveredId(null)}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={`relative overflow-hidden bg-shinobi-card cursor-pointer group min-h-[480px] flex flex-col justify-between p-8 md:p-12 transition-all duration-300 border border-chakra-orange/20 hover:border-sharingan-red hover:[box-shadow:0_0_35px_rgba(255,30,39,0.3)] ${vessel.gridSpan}`}
            >
              {/* Hardware Background Image - Vibrant, High Contrast */}
              <div
                className="absolute inset-0 bg-cover bg-center filter contrast-110 opacity-45 group-hover:opacity-90 transition-all duration-700 scale-100 group-hover:scale-105 mask-feather-radial"
                style={{ backgroundImage: `url(${vessel.bgImage})` }}
              />

              {/* Watermark Emblem in Background */}
              <div className="absolute right-4 bottom-4 w-48 h-48 opacity-[0.06] group-hover:opacity-[0.16] transition-opacity pointer-events-none select-none">
                <NarutoIcon 
                  src={vessel.emblem} 
                  alt="" 
                  className="w-full h-full object-contain" 
                />
              </div>

              {/* Gradient Scrim for Permanent Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />

              {/* Top Tag & Squadron Emblem Badge */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[10px] tracking-[0.25em] text-editorial/70 uppercase">
                    {vessel.tag}
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.2em] text-chakra-orange font-semibold uppercase flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-chakra-orange" />
                    {vessel.squadron}
                  </span>
                </div>

                {/* Tactical Squadron Vector Badge */}
                <div className="w-10 h-10 rounded-full bg-void/90 border border-chakra-orange/30 flex items-center justify-center p-2 group-hover:border-sharingan-red group-hover:[box-shadow:0_0_15px_rgba(255,30,39,0.5)] transition-all">
                  <NarutoIcon
                    src={vessel.emblem}
                    alt={vessel.emblemAlt}
                    className="w-full h-full object-contain opacity-85 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              </div>

              {/* Bottom Details */}
              <div className="relative z-10 pt-16">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs text-chakra-gold font-bold">
                    [{vessel.id}]
                  </span>
                  <h3 className="font-serif text-3xl md:text-4xl text-editorial tracking-tight group-hover:text-chakra-orange transition-colors">
                    {vessel.title}
                  </h3>
                </div>

                <p className="font-mono text-[11px] tracking-widest text-chakra-orange/90 uppercase mb-3 font-semibold">
                  {vessel.specs}
                </p>

                <p className="font-mono text-xs text-editorial/80 max-w-lg leading-relaxed">
                  {vessel.desc}
                </p>
              </div>

            </motion.div>
          );
        })}
      </div>

    </section>
  );
}
