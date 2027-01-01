"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "next-view-transitions";
import { ChevronLeft, ChevronRight, ArrowUpRight, Pause, Play } from "lucide-react";

interface Slide {
  src: string;
  tag: string;
  spec: string;
  title: string;
  subtitle: string;
}

const SLIDES: Slide[] = [
  {
    src: "/assets/combat_robot.jpg",
    tag: "Combat robotics · Heavyweight",
    spec: "60 kg class · Hardox 500",
    title: "Built to dominate the arena",
    subtitle: "High-impact combat chassis engineered in Room B-321 for national collegiate tournaments across India.",
  },
  {
    src: "/assets/aerospace_drone.jpg",
    tag: "Aero & UAV division",
    spec: "Autonomous flight · Rescue payload",
    title: "Autonomous flight and rescue",
    subtitle: "Fixed-wing trainers, multirotors, and custom flight controllers tested at VNRVJIET.",
  },
  {
    src: "/assets/lfr_tracker.jpg",
    tag: "Autonomous systems · LFR",
    spec: "400Hz PID · QTR-8RC array",
    title: "Precision speed and control",
    subtitle: "High-frequency optical line followers and maze solvers running bare-metal PID loops.",
  },
  {
    src: "/assets/research_chassis.jpg",
    tag: "Hardware R&D · Lab B-321",
    spec: "CNC · 3D print · Custom PCB",
    title: "From CAD to competition",
    subtitle: "Custom PCBs, embedded firmware, and machined robotics chassis built in-house by students.",
  },
];

const MECHANICAL_SPRING = {
  type: "spring" as const,
  stiffness: 400,
  damping: 30,
  mass: 0.7,
};

const URGENT_EVENTS = [
  { name: "Kshitij 2027 (IIT Kharagpur)", deadline: "Dec 31, 2026" },
  { name: "Techkriti 2027 (IIT Kanpur)", deadline: "Jan 3, 2027" },
  { name: "Robotica 2027 (VIT Chennai)", deadline: "Jan 10, 2027" },
];

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [paused, next]);

  const current = SLIDES[index];

  return (
    <div id="hero-scene" className="w-full relative z-10 bg-[#0B0D10]">
      {/* =====================================================================
          HERO CAROUSEL (01 / 04) — GPU clip-path transition & shared progress
          ===================================================================== */}
      <section className="relative w-full h-[88vh] min-h-[580px] max-h-[900px] overflow-hidden bg-[#0B0D10] border-b border-white/10">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={current.src}
            initial={{ clipPath: "inset(0% 0% 0% 100%)", opacity: 0.85, scale: 1.04 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }}
            exit={{ clipPath: "inset(0% 100% 0% 0%)", opacity: 0.6 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 will-change-[transform,opacity,clip-path]"
          >
            <img
              src={current.src}
              alt={current.title}
              className="w-full h-full object-cover object-center"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/55 to-[#0B0D10]/45" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/90 via-[#0B0D10]/35 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Hero Copy & Primary Hierarchy */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 flex flex-col justify-end pb-12 sm:pb-16">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-4 font-mono text-xs text-[#9ca3af]">
                  <span className="inline-flex items-center gap-2 text-[#f0f2f5]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" aria-hidden="true" />
                    {current.tag}
                  </span>
                  <span className="text-white/35">|</span>
                  <span className="tabular-nums">{current.spec}</span>
                </div>

                <h1 className="font-heading font-semibold text-4xl sm:text-6xl md:text-7xl text-[#f5f6f8] tracking-tight leading-[1.02] mb-4">
                  {current.title}
                </h1>

                <p className="font-sans text-sm sm:text-base text-[#cbd0d6] leading-relaxed max-w-xl mb-8">
                  {current.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary solid = 2027 Competitions | Secondary ghost = About the club */}
            <div className="flex flex-wrap items-center gap-3">
              <motion.div whileTap={{ scale: 0.98 }} transition={MECHANICAL_SPRING}>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FF5500] hover:bg-[#e64c00] text-white font-sans text-sm font-medium transition-colors"
                >
                  2027 Competitions
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.98 }} transition={MECHANICAL_SPRING}>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-transparent hover:bg-white/[0.06] border border-white/25 hover:border-white/45 text-[#f5f6f8] font-sans text-sm font-medium transition-colors"
                >
                  About the club
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Shared-layout progress bar & telemetry footer strip */}
          <div className="mt-10 pt-5 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {SLIDES.map((slide, i) => (
                  <button
                    key={slide.src}
                    onClick={() => setIndex(i)}
                    aria-label={`Show slide ${i + 1}`}
                    className="relative h-5 w-10 flex items-center"
                  >
                    <span className="w-full h-[2px] bg-white/20 rounded-full block" />
                    {i === index && (
                      <motion.span
                        layoutId="hero-slide-active"
                        transition={MECHANICAL_SPRING}
                        className="absolute left-0 right-0 h-[2px] bg-[#FF5500] rounded-full"
                      />
                    )}
                  </button>
                ))}
              </div>
              <span className="font-mono text-xs text-[#f5f6f8] tabular-nums">
                0{index + 1} <span className="text-white/35">/</span> 0{SLIDES.length}
              </span>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-5">
              <span className="hidden md:inline font-mono text-xs text-white/50 tabular-nums">
                17.5385° N, 78.3860° E · 400Hz PID
              </span>

              <div className="flex items-center gap-1.5">
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  transition={MECHANICAL_SPRING}
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
                  className="w-9 h-9 rounded-lg border border-white/15 hover:border-[#FF5500] text-[#f5f6f8] flex items-center justify-center transition-colors bg-[#0B0D10]/70"
                >
                  {paused ? (
                    <Play className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  )}
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  transition={MECHANICAL_SPRING}
                  onClick={prev}
                  aria-label="Previous slide"
                  className="w-9 h-9 rounded-lg border border-white/15 hover:border-[#FF5500] text-[#f5f6f8] flex items-center justify-center transition-colors bg-[#0B0D10]/70"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  transition={MECHANICAL_SPRING}
                  onClick={next}
                  aria-label="Next slide"
                  className="w-9 h-9 rounded-lg border border-white/15 hover:border-[#FF5500] text-[#f5f6f8] flex items-center justify-center transition-colors bg-[#0B0D10]/70"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ASYMMETRIC SCHEMATIC BENTO — Prioritizes 2027 Registration & Arsenal
          Crisp 1px structural borders, tactile spring press, tight 0.05s stagger
          ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-8 border-b border-white/10"
        >
          <div>
            <span className="font-mono text-xs text-[#9ca3af] block mb-1.5">
              Room B-321 · Dept. of EIE, VNRVJIET
            </span>
            <h2 className="font-heading font-semibold text-2xl sm:text-4xl text-[#f5f6f8] tracking-tight">
              Division index
            </h2>
          </div>
          <span className="font-mono text-xs text-white/45 tabular-nums">
            17.5385° N, 78.3860° E
          </span>
        </motion.div>

        {/* Row 1: 2/3 Primary (Register 2027) + 1/3 Featured (Robots & Arsenal) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.0, ease: [0.22, 1, 0.36, 1] }}
            whileTap={{ scale: 0.99 }}
            className="lg:col-span-8"
          >
            <Link
              href="/register"
              className="group relative h-full flex flex-col justify-between p-6 sm:p-8 border border-[#FF5500]/45 hover:border-[#FF5500] bg-[#101317] transition-colors"
            >
              {/* Corner reticle ticks on hover */}
              <span className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#FF5500]" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#FF5500]" aria-hidden="true" />

              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-mono text-xs text-[#FF5500] tabular-nums">
                    01 · Jan to Mar 2027 · 16 events
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF5500] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" strokeWidth={1.5} aria-hidden="true" />
                </div>

                <h3 className="font-heading font-semibold text-2xl sm:text-4xl text-[#f5f6f8] tracking-tight mb-3">
                  Register for competitions (2027)
                </h3>
                <p className="font-sans text-sm text-[#9ca3af] max-w-xl leading-relaxed mb-6">
                  Direct links to official portals for national robotics events across India. Deadlines nearing close are pinned first in safety orange.
                </p>
              </div>

              <div className="divide-y divide-white/10 border-t border-white/10">
                {URGENT_EVENTS.map((ev) => (
                  <div key={ev.name} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                    <span className="font-sans text-[#f5f6f8]">{ev.name}</span>
                    <span className="font-mono text-[#FF5500] tabular-nums flex-shrink-0">
                      {ev.deadline}
                    </span>
                  </div>
                ))}
              </div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            whileTap={{ scale: 0.99 }}
            className="lg:col-span-4"
          >
            <Link
              href="/arsenal"
              className="group relative h-full flex flex-col justify-between p-6 sm:p-8 border border-white/12 hover:border-[#FF5500] bg-[#0e1115] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-mono text-xs text-[#9ca3af] tabular-nums">
                    02 · Hardware fleet
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#9ca3af] group-hover:text-[#FF5500] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[color,transform]" strokeWidth={1.5} aria-hidden="true" />
                </div>

                <h3 className="font-heading font-semibold text-2xl text-[#f5f6f8] tracking-tight mb-3">
                  Robots &amp; Arsenal
                </h3>
                <p className="font-sans text-sm text-[#9ca3af] leading-relaxed">
                  Blueprints, CAD schematics, and specifications for our active competition platforms.
                </p>
              </div>

              <div className="pt-6 mt-8 border-t border-white/10 grid grid-cols-2 gap-4 font-mono text-xs tabular-nums">
                <div>
                  <span className="text-white/40 block text-[11px]">Control loop</span>
                  <span className="text-[#f5f6f8]">400Hz PID</span>
                </div>
                <div>
                  <span className="text-white/40 block text-[11px]">Platforms</span>
                  <span className="text-[#f5f6f8]">4 active</span>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Row 2: Secondary 1/2 + 1/2 (About & Cadre | Tournaments & Arenas) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileTap={{ scale: 0.99 }}
          >
            <Link
              href="/about"
              className="group h-full flex flex-col justify-between p-6 border border-white/10 hover:border-white/30 bg-[#0d1014] transition-colors"
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="font-mono text-xs text-[#9ca3af]">03 · Governance &amp; roster</span>
                <ArrowUpRight className="w-4 h-4 text-[#9ca3af] group-hover:text-[#f5f6f8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[color,transform]" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-[#f5f6f8] tracking-tight mb-1.5">
                About &amp; Cadre
              </h3>
              <p className="font-sans text-sm text-[#9ca3af] leading-relaxed">
                Institutional leadership, EIE faculty advisors, core student committee, and founding cohort.
              </p>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            whileTap={{ scale: 0.99 }}
          >
            <Link
              href="/arena"
              className="group h-full flex flex-col justify-between p-6 border border-white/10 hover:border-white/30 bg-[#0d1014] transition-colors"
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="font-mono text-xs text-[#9ca3af] tabular-nums">04 · 27 verified records</span>
                <ArrowUpRight className="w-4 h-4 text-[#9ca3af] group-hover:text-[#f5f6f8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[color,transform]" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-[#f5f6f8] tracking-tight mb-1.5">
                Tournaments &amp; Arenas
              </h3>
              <p className="font-sans text-sm text-[#9ca3af] leading-relaxed">
                Complete competition ledger and host track specifications for Robo Arena 2.0.
              </p>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
