"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Link } from "next-view-transitions";
import { ArrowUpRight, Trophy } from "lucide-react";

interface Milestone {
  date: string;
  year: string;
  title: string;
  venue: string;
  result: string;
  description: string;
  image?: string;
  highlight?: boolean;
}

const MILESTONES: Milestone[] = [
  {
    date: "JAN 2023",
    year: "2023",
    title: "Convergence Hardware Hackathon",
    venue: "VNRVJIET Campus",
    result: "4TH PLACE",
    description: "Early founding squad built and demonstrated a competitive hardware prototype on home ground.",
    image: "/assets/research_chassis.jpg",
  },
  {
    date: "MAR 2024",
    year: "2024",
    title: "Robotec Line Follower Robot",
    venue: "MLRIT Hyderabad",
    result: "1ST PLACE CHAMPION",
    description: "Fastest lap and overall optical line-following championship win running tuned PID control.",
    image: "/assets/lfr_tracker.jpg",
    highlight: true,
  },
  {
    date: "APR 2024",
    year: "2024",
    title: "Yukthi National Level Hackathon",
    venue: "BVRIT Hyderabad",
    result: "1ST PLACE CHAMPION",
    description: "Autonomous systems and embedded hardware victory against national collegiate teams.",
    image: "/images/slideshow/technoxian-pit-team.jpg",
    highlight: true,
  },
  {
    date: "JUN 2024",
    year: "2024",
    title: "TechnoXian World Robotics Championship",
    venue: "SRM Chennai",
    result: "MULTI-TRACK NATIONAL",
    description: "Deployed across Robo Race, LFR, Maze Solver, RoboSoccer, and Drone Rescue arenas.",
    image: "/images/slideshow/technoxian-robosoccer.jpg",
  },
  {
    date: "JAN 2025",
    year: "2025",
    title: "Elan & nVision Hackathon",
    venue: "IIT Hyderabad",
    result: "1ST PLACE CHAMPION",
    description: "First place in the Sustainable Development Hackathon alongside Maze Solver semi-final runs.",
    image: "/images/slideshow/innovatex-squad.jpg",
    highlight: true,
  },
  {
    date: "APR 2025",
    year: "2025",
    title: "Emerge 2025 National Hackathon",
    venue: "VNRVJIET Campus",
    result: "1ST PLACE CHAMPION",
    description: "Hardware R&D and embedded systems first-place finish; official university club founded.",
    image: "/images/slideshow/quadcopter-hardware.jpg",
    highlight: true,
  },
  {
    date: "FEB 2026",
    year: "2026",
    title: "Infinitus 2026 (SRM AP)",
    venue: "SRM University AP",
    result: "2ND PLACE × 2",
    description: "Double podium finish: 2nd Place in Line Following Robot and 2nd Place in All-Terrain Robo Race.",
    image: "/images/slideshow/innovatex-runner-up.jpg",
    highlight: true,
  },
  {
    date: "OCT 2026",
    year: "2026",
    title: "IIT Bombay e-Yantra & Techfest Zonals",
    venue: "IIT Bombay / JNTUH",
    result: "OFFICIAL ZONAL SQUAD",
    description: "Hardware-in-the-loop national project collaboration and official Hyderabad zonal invitation.",
    image: "/images/slideshow/innovatex-contingent.jpg",
  },
];

export default function ClubTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="timeline"
      className="w-full relative z-10 py-20 sm:py-28 border-t-2 border-[#050401] bg-[#EAE8E1]/65"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-14 border-b-2 border-[#050401]"
        >
          <div>
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#303036] block mb-2">
              CHRONICLE · 2023 TO 2026
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-6xl text-[#050401] tracking-[-0.04em]">
              Our journey
            </h2>
          </div>

          <Link
            href="/arena"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#050401] hover:text-[#FC5130] transition-colors w-fit"
          >
            All 27 records
            <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          </Link>
        </motion.div>

        {/* Scroll-linked Timeline */}
        <div ref={containerRef} className="relative">
          {/* Background vertical rail (left on mobile, center on desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[11px] lg:left-1/2 lg:-translate-x-1/2 w-[3px] bg-[#050401]/15"
          />
          {/* Animated progress fill driven strictly by GPU scaleY */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothScale, transformOrigin: "50% 0%" }}
            className="absolute top-0 bottom-0 left-[11px] lg:left-1/2 lg:-translate-x-1/2 w-[3px] bg-gradient-to-b from-[#30BCED] via-[#FC5130] to-[#050401] will-change-transform"
          />

          <div className="flex flex-col gap-12 sm:gap-16">
            {MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.title}
                  className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-14 items-center"
                >
                  {/* Sharp Square Timeline Node */}
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ type: "spring", stiffness: 420, damping: 24 }}
                    aria-hidden="true"
                    className={`absolute left-[4px] lg:left-1/2 lg:-translate-x-1/2 top-6 lg:top-1/2 lg:-translate-y-1/2 w-[17px] h-[17px] border-2 border-[#050401] z-10 ${
                      item.highlight ? "bg-[#FC5130]" : "bg-[#30BCED]"
                    }`}
                  />

                  {/* Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 24, x: isLeft ? -16 : 16 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={`pl-10 lg:pl-0 ${
                      isLeft ? "lg:col-start-1 lg:pr-4" : "lg:col-start-2 lg:pl-4"
                    }`}
                  >
                    <article
                      className={`border-2 border-[#050401] overflow-hidden transition-colors ${
                        item.highlight
                          ? "bg-[#EAE8E1] hover:bg-[#E0DDD4]"
                          : "bg-[#E0DDD4] hover:bg-[#EAE8E1]"
                      }`}
                    >
                      {item.image && (
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050401] border-b-2 border-[#050401]">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                            loading="lazy"
                          />
                        </div>
                      )}

                      <div className="p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="font-mono text-xs font-bold text-[#050401] tracking-[0.12em] tabular-nums">
                            {item.date}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border border-[#050401] ${
                              item.highlight
                                ? "bg-[#FC5130] text-[#EAE8E1]"
                                : "bg-[#30BCED] text-[#050401]"
                            }`}
                          >
                            {item.highlight && (
                              <Trophy className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
                            )}
                            {item.result}
                          </span>
                        </div>

                        <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#050401] tracking-[-0.02em] mb-1">
                          {item.title}
                        </h3>
                        <span className="font-mono text-[11px] text-[#303036] block mb-3">
                          {item.venue}
                        </span>
                        <p className="font-sans text-sm text-[#303036] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </motion.div>

                  {/* Giant subtle year stamp on opposite side (desktop only) */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:flex items-center ${
                      isLeft
                        ? "lg:col-start-2 lg:row-start-1 justify-start pl-4"
                        : "lg:col-start-1 lg:row-start-1 justify-end pr-4"
                    }`}
                  >
                    <motion.span
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="font-heading font-bold text-[84px] xl:text-[108px] leading-none text-[#050401]/[0.1] select-none tabular-nums"
                    >
                      {item.year}
                    </motion.span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
