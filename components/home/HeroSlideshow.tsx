"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  animate,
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
    tag: "COMBAT ROBOTICS / HEAVYWEIGHT",
    spec: "60 KG CLASS · HARDOX 500",
    title: "Built to dominate the arena",
    subtitle: "High-impact combat chassis machined in Room B-321 for national collegiate tournaments across India.",
  },
  {
    src: "/assets/aerospace_drone.jpg",
    tag: "AERO & UAV DIVISION",
    spec: "AUTONOMOUS FLIGHT · PAYLOAD",
    title: "Autonomous flight and rescue",
    subtitle: "Fixed-wing trainers, multirotors, and custom flight controllers tested at VNRVJIET.",
  },
  {
    src: "/assets/lfr_tracker.jpg",
    tag: "AUTONOMOUS SYSTEMS / LFR",
    spec: "400HZ PID · QTR-8RC ARRAY",
    title: "Precision speed and control",
    subtitle: "High-frequency optical line followers and maze solvers running bare-metal PID loops.",
  },
  {
    src: "/assets/research_chassis.jpg",
    tag: "HARDWARE R&D / LAB B-321",
    spec: "CNC · 3D PRINT · CUSTOM PCB",
    title: "From CAD to competition",
    subtitle: "Custom PCBs, embedded firmware, and machined robotics chassis fabricated in-house.",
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
  { name: "Kshitij 2027 (IIT Kharagpur)", deadline: "DEC 31, 2026" },
  { name: "Techkriti 2027 (IIT Kanpur)", deadline: "JAN 03, 2027" },
  { name: "Robotica 2027 (VIT Chennai)", deadline: "JAN 10, 2027" },
];

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.0,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setVal(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

function SharedReticle() {
  return (
    <motion.span
      layoutId="division-hover-reticle"
      transition={SWITCH_SPRING}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 border-2 border-[#E84A1A]"
    >
      <span className="absolute -top-0.5 -left-0.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#F0EEE9]" />
      <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#F0EEE9]" />
      <span className="absolute -bottom-0.5 -left-0.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#F0EEE9]" />
      <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#F0EEE9]" />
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
    <div id="hero-scene" className="w-full relative z-10 concrete-surface text-[#F0EEE9]">
      {/* =====================================================================
          BRUTALIST HERO SLAB (01 / 04) — Zero radius, exposed concrete seams
          ===================================================================== */}
      <section className="relative w-full h-[88vh] min-h-[580px] max-h-[920px] overflow-hidden bg-[#1B1B19] border-b-2 border-[#F0EEE9]/15">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={current.src}
            initial={{ clipPath: "inset(0% 0% 0% 100%)", opacity: 0.9, scale: 1.03 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.55 } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 will-change-[transform,opacity,clip-path]"
          >
            <img
              src={current.src}
              alt={current.title}
              className="w-full h-full object-cover object-center contrast-[1.08] saturate-[0.88]"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#232321] via-[#232321]/55 to-[#232321]/35" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#232321]/90 via-[#232321]/35 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Monolithic Copy & Actions */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 flex flex-col justify-end pb-12 sm:pb-16">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 12, clipPath: "inset(0% 0% 20% 0%)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ opacity: 0, y: -12, clipPath: "inset(20% 0% 0% 0%)" }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="will-change-[transform,opacity,clip-path]"
              >
                <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-1 mb-5 font-mono text-[11px] tracking-[0.14em] text-[#B5B2A8] border-l-2 border-[#E84A1A] pl-3">
                  <span className="text-[#F0EEE9] font-medium">{current.tag}</span>
                  <span className="text-white/30">|</span>
                  <span className="tabular-nums">{current.spec}</span>
                </div>

                <h1 className="font-heading font-bold text-4xl sm:text-6xl md:text-[84px] text-[#F0EEE9] tracking-[-0.04em] leading-[0.95] mb-5">
                  {current.title}
                </h1>

                <p className="font-sans text-sm sm:text-base text-[#D4D1C8] leading-relaxed max-w-xl mb-8">
                  {current.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3">
              <motion.div
                whileTap={{ scale: 0.97 }}
                whileHover="hover"
                transition={SWITCH_SPRING}
              >
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-none bg-[#E84A1A] hover:bg-[#cf3f14] text-[#F0EEE9] font-mono text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>2027 Competitions</span>
                  <motion.span
                    variants={{ hover: { x: 4 } }}
                    transition={SWITCH_SPRING}
                    className="inline-flex"
                  >
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </motion.span>
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.97 }} transition={SWITCH_SPRING}>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-none bg-[#232321]/70 hover:bg-[#383834] border border-[#F0EEE9]/35 hover:border-[#F0EEE9] text-[#F0EEE9] font-mono text-xs font-medium uppercase tracking-[0.12em] transition-colors"
                >
                  About the club
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Brutalist Datum Bar & Progress */}
          <div className="mt-10 pt-5 border-t border-[#F0EEE9]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {SLIDES.map((slide, i) => (
                  <button
                    key={slide.src}
                    onClick={() => setIndex(i)}
                    aria-label={`Show slide ${i + 1}`}
                    className="relative h-5 w-11 flex items-center"
                  >
                    <span className="w-full h-[3px] bg-[#F0EEE9]/20 block" />
                    {i === index && (
                      <motion.span
                        layoutId="hero-slide-active"
                        transition={SWITCH_SPRING}
                        className="absolute inset-x-0 h-[3px] bg-[#E84A1A]"
                      />
                    )}
                  </button>
                ))}
              </div>
              <span className="font-mono text-xs font-semibold text-[#F0EEE9] tabular-nums">
                0{index + 1} <span className="text-[#B5B2A8]/50">/</span> 0{SLIDES.length}
              </span>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-5">
              <span className="hidden md:inline font-mono text-[11px] tracking-[0.1em] text-[#B5B2A8] tabular-nums">
                17.5385° N, 78.3860° E · <CountUp to={400} suffix="HZ" /> PID
              </span>

              <div className="flex items-center border border-[#F0EEE9]/25 divide-x divide-[#F0EEE9]/25">
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  transition={SWITCH_SPRING}
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
                  className="w-10 h-10 hover:bg-[#383834] text-[#F0EEE9] flex items-center justify-center transition-colors bg-[#232321]/85"
                >
                  {paused ? (
                    <Play className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  )}
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  transition={SWITCH_SPRING}
                  onClick={prev}
                  aria-label="Previous slide"
                  className="w-10 h-10 hover:bg-[#383834] text-[#F0EEE9] flex items-center justify-center transition-colors bg-[#232321]/85"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  transition={SWITCH_SPRING}
                  onClick={next}
                  aria-label="Next slide"
                  className="w-10 h-10 hover:bg-[#383834] text-[#F0EEE9] flex items-center justify-center transition-colors bg-[#232321]/85"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          POURED-CONCRETE SCHEMATIC BENTO — Sharp 0px blocks, exposed seams
          ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 py-20 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b-2 border-[#F0EEE9]/15"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#B5B2A8] block mb-2">
              ROOM B-321 · DEPT. OF EIE · VNRVJIET
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl text-[#F0EEE9] tracking-[-0.03em]">
              Division index
            </h2>
          </div>
          <span className="font-mono text-[11px] tracking-[0.1em] text-[#B5B2A8] tabular-nums">
            17.5385° N, 78.3860° E
          </span>
        </motion.div>

        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          onMouseLeave={() => setHoveredCard(null)}
          className="flex flex-col gap-0 border border-[#F0EEE9]/15"
        >
          {/* Row 1: 2/3 Primary (Register 2027) + 1/3 Featured (Robots & Arsenal) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#F0EEE9]/15">
            <motion.div
              variants={CARD_ITEM}
              whileTap={{ scale: 0.99 }}
              transition={SWITCH_SPRING}
              onMouseEnter={() => setHoveredCard("register")}
              className="lg:col-span-8 relative lg:border-r border-b lg:border-b-0 border-[#F0EEE9]/15"
            >
              {hoveredCard === "register" && <SharedReticle />}
              <Link
                href="/register"
                className="group relative h-full flex flex-col justify-between p-7 sm:p-10 bg-[#383834] hover:bg-[#3F3F3A] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="font-mono text-xs font-semibold text-[#E84A1A] tracking-[0.12em] uppercase tabular-nums">
                      01 · JAN–MAR 2027 · <CountUp to={16} /> EVENTS
                    </span>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#E84A1A] group-hover:translate-x-1 transition-transform"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-heading font-bold text-3xl sm:text-5xl text-[#F0EEE9] tracking-[-0.03em] mb-3">
                    Register for competitions (2027)
                  </h3>
                  <p className="font-sans text-sm text-[#D4D1C8] max-w-xl leading-relaxed mb-8">
                    Direct registration links for national robotics tournaments across India. Deadlines nearing close are pinned first in hazard orange.
                  </p>
                </div>

                <div className="divide-y divide-[#F0EEE9]/15 border-t border-[#F0EEE9]/15">
                  {URGENT_EVENTS.map((ev) => (
                    <div key={ev.name} className="py-3 flex items-center justify-between gap-4 text-xs sm:text-sm">
                      <span className="font-sans font-medium text-[#F0EEE9]">{ev.name}</span>
                      <span className="font-mono font-semibold text-[#E84A1A] tabular-nums flex-shrink-0 text-[11px]">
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
                className="group relative h-full flex flex-col justify-between p-7 sm:p-10 bg-[#2D2D2A] hover:bg-[#343430] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="font-mono text-xs text-[#B5B2A8] tracking-[0.12em] uppercase">
                      02 · HARDWARE FLEET
                    </span>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#B5B2A8] group-hover:text-[#E84A1A] group-hover:translate-x-1 transition-[color,transform]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-heading font-bold text-3xl text-[#F0EEE9] tracking-[-0.03em] mb-3">
                    Robots &amp; Arsenal
                  </h3>
                  <p className="font-sans text-sm text-[#B5B2A8] leading-relaxed">
                    Blueprints, CAD schematics, and specifications for our active competition platforms.
                  </p>
                </div>

                <div className="pt-6 mt-8 border-t border-[#F0EEE9]/15 grid grid-cols-2 gap-4 font-mono text-xs tabular-nums">
                  <div>
                    <span className="text-[#B5B2A8]/70 block text-[10px] uppercase tracking-wider mb-1">
                      Control loop
                    </span>
                    <span className="text-[#F0EEE9] font-semibold">
                      <CountUp to={400} suffix="HZ" /> PID
                    </span>
                  </div>
                  <div>
                    <span className="text-[#B5B2A8]/70 block text-[10px] uppercase tracking-wider mb-1">
                      Platforms
                    </span>
                    <span className="text-[#F0EEE9] font-semibold">4 ACTIVE</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Row 2: Secondary 1/2 + 1/2 (About & Cadre | Tournaments & Arenas) */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            <motion.div
              variants={CARD_ITEM}
              whileTap={{ scale: 0.99 }}
              transition={SWITCH_SPRING}
              onMouseEnter={() => setHoveredCard("about")}
              className="relative md:border-r border-b md:border-b-0 border-[#F0EEE9]/15"
            >
              {hoveredCard === "about" && <SharedReticle />}
              <Link
                href="/about"
                className="group relative h-full flex flex-col justify-between p-7 sm:p-8 bg-[#2D2D2A] hover:bg-[#343430] transition-colors"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-xs text-[#B5B2A8] tracking-[0.12em] uppercase">
                    03 · GOVERNANCE &amp; ROSTER
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#B5B2A8] group-hover:text-[#F0EEE9] group-hover:translate-x-1 transition-[color,transform]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-heading font-bold text-2xl text-[#F0EEE9] tracking-[-0.03em] mb-2">
                  About &amp; Cadre
                </h3>
                <p className="font-sans text-sm text-[#B5B2A8] leading-relaxed">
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
                className="group relative h-full flex flex-col justify-between p-7 sm:p-8 bg-[#2D2D2A] hover:bg-[#343430] transition-colors"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-xs text-[#B5B2A8] tracking-[0.12em] uppercase tabular-nums">
                    04 · <CountUp to={27} /> VERIFIED RECORDS
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#B5B2A8] group-hover:text-[#F0EEE9] group-hover:translate-x-1 transition-[color,transform]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-heading font-bold text-2xl text-[#F0EEE9] tracking-[-0.03em] mb-2">
                  Tournaments &amp; Arenas
                </h3>
                <p className="font-sans text-sm text-[#B5B2A8] leading-relaxed">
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
