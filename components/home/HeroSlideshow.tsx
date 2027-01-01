"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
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

const SWITCH_SPRING = {
  type: "spring" as const,
  stiffness: 450,
  damping: 32,
  mass: 0.7,
};

const STAGGER_CONTAINER = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const CARD_ITEM = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const URGENT_EVENTS = [
  { name: "Kshitij 2027 (IIT Kharagpur)", deadline: "Dec 31, 2026" },
  { name: "Techkriti 2027 (IIT Kanpur)", deadline: "Jan 3, 2027" },
  { name: "Robotica 2027 (VIT Chennai)", deadline: "Jan 10, 2027" },
];

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const raw = useMotionValue(0);
  const smooth = useSpring(raw, { stiffness: 180, damping: 28, mass: 0.6 });
  const rounded = useTransform(smooth, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (inView) {
      raw.set(to);
    }
  }, [inView, to, raw]);

  return (
    <motion.span ref={ref} className="tabular-nums">
      {rounded}
    </motion.span>
  );
}

function SharedReticle() {
  return (
    <motion.span
      layoutId="division-hover-reticle"
      transition={SWITCH_SPRING}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 border border-[#C84B24]"
    >
      <span className="absolute -top-px -left-px w-2.5 h-2.5 border-t-2 border-l-2 border-[#C84B24]" />
      <span className="absolute -top-px -right-px w-2.5 h-2.5 border-t-2 border-r-2 border-[#C84B24]" />
      <span className="absolute -bottom-px -left-px w-2.5 h-2.5 border-b-2 border-l-2 border-[#C84B24]" />
      <span className="absolute -bottom-px -right-px w-2.5 h-2.5 border-b-2 border-r-2 border-[#C84B24]" />
    </motion.span>
  );
}

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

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
    <div id="hero-scene" className="w-full relative z-10 bg-[#14110F] text-[#F2EAE0]">
      {/* =====================================================================
          HERO CAROUSEL (01 / 04) — Warm espresso photo frame + clip-path wipe
          ===================================================================== */}
      <section className="relative w-full h-[88vh] min-h-[580px] max-h-[900px] overflow-hidden bg-[#14110F] border-b border-[#F2EAE0]/10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.src}
            initial={{ clipPath: "inset(0% 0% 0% 100%)", opacity: 0.7 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            exit={{ clipPath: "inset(0% 100% 0% 0%)", opacity: 0.5 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 will-change-[transform,opacity,clip-path]"
          >
            <img
              src={current.src}
              alt={current.title}
              className="w-full h-full object-cover object-center"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614] via-[#1A1614]/50 to-[#1A1614]/35" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A1614]/85 via-[#1A1614]/30 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Hero Copy & Primary Hierarchy */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 flex flex-col justify-end pb-12 sm:pb-16">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 12, clipPath: "inset(0% 0% 20% 0%)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ opacity: 0, y: -12, clipPath: "inset(20% 0% 0% 0%)" }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="will-change-[transform,opacity,clip-path]"
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-4 font-mono text-xs text-[#9ca3af]">
                  <span className="inline-flex items-center gap-2 text-[#f0f2f5]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" aria-hidden="true" />
                    {current.tag}
                  </span>
                  <span className="text-white/35">|</span>
                  <span className="tabular-nums">{current.spec}</span>
                </div>

                <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl text-[#FAF7F2] tracking-tight leading-[0.98] mb-4">
                  {current.title}
                </h1>

                <p className="font-sans text-sm sm:text-base text-[#E6DDD0] leading-relaxed max-w-xl mb-8">
                  {current.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary solid = 2027 Competitions | Secondary ghost = About the club */}
            <div className="flex flex-wrap items-center gap-3">
              <motion.div
                whileTap={{ scale: 0.97 }}
                whileHover="hover"
                transition={SWITCH_SPRING}
              >
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C84B24] hover:bg-[#b2401d] text-[#FAF7F2] font-sans text-sm font-medium transition-colors"
                >
                  <span>2027 Competitions</span>
                  <motion.span
                    variants={{ hover: { x: 4 } }}
                    transition={SWITCH_SPRING}
                    className="inline-flex"
                  >
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </motion.span>
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.97 }} transition={SWITCH_SPRING}>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-transparent hover:bg-[#FAF7F2]/10 border border-[#FAF7F2]/35 hover:border-[#FAF7F2]/60 text-[#FAF7F2] font-sans text-sm font-medium transition-colors"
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
                        transition={SWITCH_SPRING}
                        className="absolute inset-x-0 h-[2px] bg-[#FF5500] rounded-full"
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
                17.5385° N, 78.3860° E · <CountUp to={400} suffix="Hz" /> PID
              </span>

              <div className="flex items-center gap-1.5">
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  transition={SWITCH_SPRING}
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
                  transition={SWITCH_SPRING}
                  onClick={prev}
                  aria-label="Previous slide"
                  className="w-9 h-9 rounded-lg border border-white/15 hover:border-[#FF5500] text-[#f5f6f8] flex items-center justify-center transition-colors bg-[#0B0D10]/70"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  transition={SWITCH_SPRING}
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
          ASYMMETRIC SCHEMATIC BENTO — Shared layoutId corner reticle + CountUp
          ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 py-20 sm:py-28 bg-[#14110F]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-[#F2EAE0]/12"
        >
          <div>
            <span className="font-sans text-xs text-[#B8ACA0] block mb-1.5">
              Room B-321 · Dept. of EIE, VNRVJIET
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl text-[#F2EAE0] tracking-tight">
              Division index
            </h2>
          </div>
          <span className="font-sans text-xs text-[#B8ACA0]/75 tabular-nums">
            17.5385° N, 78.3860° E
          </span>
        </motion.div>

        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          onMouseLeave={() => setHoveredCard(null)}
          className="flex flex-col gap-5"
        >
          {/* Row 1: 2/3 Primary (Register 2027) + 1/3 Featured (Robots & Arsenal) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <motion.div
              variants={CARD_ITEM}
              whileTap={{ scale: 0.99 }}
              transition={SWITCH_SPRING}
              onMouseEnter={() => setHoveredCard("register")}
              className="lg:col-span-8 relative"
            >
              {hoveredCard === "register" && <SharedReticle />}
              <Link
                href="/register"
                className="group relative h-full flex flex-col justify-between p-7 sm:p-9 border border-[#C85A32]/40 bg-[#29231E] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="font-sans text-xs font-medium text-[#C85A32] tabular-nums">
                      01 · Jan to Mar 2027 · <CountUp to={16} /> events
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#C85A32] group-hover:translate-x-1 transition-transform"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-heading text-3xl sm:text-5xl text-[#F2EAE0] tracking-tight mb-3">
                    Register for competitions (2027)
                  </h3>
                  <p className="font-sans text-sm text-[#B8ACA0] max-w-xl leading-relaxed mb-7">
                    Direct links to official portals for national robotics events across India. Deadlines nearing close are pinned first.
                  </p>
                </div>

                <div className="divide-y divide-[#F2EAE0]/10 border-t border-[#F2EAE0]/10">
                  {URGENT_EVENTS.map((ev) => (
                    <div key={ev.name} className="py-3 flex items-center justify-between gap-4 text-sm">
                      <span className="font-sans text-[#F2EAE0]">{ev.name}</span>
                      <span className="font-sans font-medium text-[#E06D4A] tabular-nums flex-shrink-0 text-xs">
                        {ev.deadline}
                      </span>
                    </div>
                  ))}
                </div>
              </Link>
            </motion.div>

            <motion.div
              variants={CARD_ITEM}
              whileTap={{ scale: 0.99 }}
              transition={SWITCH_SPRING}
              onMouseEnter={() => setHoveredCard("arsenal")}
              className="lg:col-span-4 relative"
            >
              {hoveredCard === "arsenal" && <SharedReticle />}
              <Link
                href="/arsenal"
                className="group relative h-full flex flex-col justify-between p-7 sm:p-9 border border-[#F2EAE0]/12 bg-[#1E1A16] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="font-sans text-xs text-[#B8ACA0] tabular-nums">
                      02 · Hardware fleet
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#B8ACA0] group-hover:text-[#C85A32] group-hover:translate-x-1 transition-[color,transform]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-heading text-3xl text-[#F2EAE0] tracking-tight mb-3">
                    Robots &amp; Arsenal
                  </h3>
                  <p className="font-sans text-sm text-[#B8ACA0] leading-relaxed">
                    Blueprints, CAD schematics, and specifications for our active competition platforms.
                  </p>
                </div>

                <div className="pt-6 mt-8 border-t border-[#F2EAE0]/12 grid grid-cols-2 gap-4 text-xs tabular-nums">
                  <div>
                    <span className="text-[#B8ACA0]/70 block mb-0.5">Control loop</span>
                    <span className="text-[#F2EAE0] font-medium">
                      <CountUp to={400} suffix="Hz" /> PID
                    </span>
                  </div>
                  <div>
                    <span className="text-[#B8ACA0]/70 block mb-0.5">Platforms</span>
                    <span className="text-[#F2EAE0] font-medium">4 active</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Row 2: Secondary 1/2 + 1/2 (About & Cadre | Tournaments & Arenas) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <motion.div
              variants={CARD_ITEM}
              whileTap={{ scale: 0.99 }}
              transition={SWITCH_SPRING}
              onMouseEnter={() => setHoveredCard("about")}
              className="relative"
            >
              {hoveredCard === "about" && <SharedReticle />}
              <Link
                href="/about"
                className="group relative h-full flex flex-col justify-between p-7 border border-[#F2EAE0]/10 bg-[#1E1A16] transition-colors"
              >
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="font-sans text-xs text-[#B8ACA0]">03 · Governance &amp; roster</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#B8ACA0] group-hover:text-[#F2EAE0] group-hover:translate-x-1 transition-[color,transform]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl text-[#F2EAE0] tracking-tight mb-1.5">
                  About &amp; Cadre
                </h3>
                <p className="font-sans text-sm text-[#B8ACA0] leading-relaxed">
                  Institutional leadership, EIE faculty advisors, core student committee, and founding cohort.
                </p>
              </Link>
            </motion.div>

            <motion.div
              variants={CARD_ITEM}
              whileTap={{ scale: 0.99 }}
              transition={SWITCH_SPRING}
              onMouseEnter={() => setHoveredCard("arena")}
              className="relative"
            >
              {hoveredCard === "arena" && <SharedReticle />}
              <Link
                href="/arena"
                className="group relative h-full flex flex-col justify-between p-7 border border-[#F2EAE0]/10 bg-[#1E1A16] transition-colors"
              >
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="font-sans text-xs text-[#B8ACA0] tabular-nums">
                    04 · <CountUp to={27} /> verified records
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#B8ACA0] group-hover:text-[#F2EAE0] group-hover:translate-x-1 transition-[color,transform]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl text-[#F2EAE0] tracking-tight mb-1.5">
                  Tournaments &amp; Arenas
                </h3>
                <p className="font-sans text-sm text-[#B8ACA0] leading-relaxed">
                  Complete competition ledger and host track specifications for Robo Arena 2.0.
                </p>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
