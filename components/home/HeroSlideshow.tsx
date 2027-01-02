"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValue,
  animate,
} from "framer-motion";
import { Link } from "next-view-transitions";
import { ChevronLeft, ChevronRight, ArrowUpRight, Pause, Play } from "lucide-react";
import LiquidDivider from "@/components/ui/LiquidDivider";

/* Exact 5-color palette:
 * Bright Sky:  #30BCED
 * Graphite:    #303036
 * Ghost White: #EAE8E1
 * Tomato:      #FC5130
 * Black:       #050401
 */

interface Slide {
  src: string;
  tag: string;
  spec: string;
  title: string;
  subtitle: string;
}

const SLIDES: Slide[] = [
  {
    src: "/images/slideshow/innovatex-runner-up.jpg",
    tag: "INNOVATEX 4.0 · FIRST RUNNER-UP",
    spec: "INTERNATIONAL TECH FEST · BENGALURU",
    title: "Built to compete and win",
    subtitle: "AIRBOTS squad taking First Runner-Up at InnovateX 4.0 International Tech Fest in Bengaluru.",
  },
  {
    src: "/images/slideshow/innovatex-contingent.jpg",
    tag: "AIRBOTS CONTINGENT · VNRVJIET",
    spec: "DEPT. OF EIE · ROOM B-321",
    title: "One team, one proving ground",
    subtitle: "Engineers, programmers, and builders representing VNRVJIET at national robotics championships across India.",
  },
  {
    src: "/images/slideshow/technoxian-robosoccer.jpg",
    tag: "TECHNOXIAN × AIRBOTS",
    spec: "ROBOSOCCER ARENA · SRM",
    title: "Live in the competition arena",
    subtitle: "Head-to-head autonomous and manual robotics trials inside the Technoxian RoboSoccer championship field.",
  },
  {
    src: "/images/slideshow/technoxian-pit-team.jpg",
    tag: "PIT OPERATIONS · TECHNOXIAN",
    spec: "LIVE DEBUGGING · HARDWARE BENCH",
    title: "Engineered under pressure",
    subtitle: "Real-time chassis tuning, firmware debugging, and wiring checks between tournament heats.",
  },
  {
    src: "/images/slideshow/innovatex-squad.jpg",
    tag: "FIELD SQUAD · INNOVATEX 4.0",
    spec: "BENGALURU · 2026",
    title: "From lab bench to podium",
    subtitle: "Hands-on prototyping, CAD fabrication, and field deployment by student engineers of AIRBOTS.",
  },
  {
    src: "/images/slideshow/quadcopter-hardware.jpg",
    tag: "AERO & UAV HARDWARE",
    spec: "CARBON FRAME · CUSTOM BUILD",
    title: "Custom multirotor platforms",
    subtitle: "In-house carbon-frame quadcopter assembly with onboard flight electronics and tuned propulsion.",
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
    transition: { staggerChildren: 0.07 },
  },
};

const CARD_ITEM = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const URGENT_EVENTS = [
  { name: "Techkriti 2027 (IIT Kanpur)", deadline: "JAN 03, 2027" },
  { name: "Kshitij 2027 — Sand Rover (IIT KGP)", deadline: "JAN 05, 2027" },
  { name: "Robotica 2027 (VIT Chennai)", deadline: "JAN 10, 2027" },
];

const TICKER_ITEMS = [
  "ROOM B-321",
  "VNRVJIET ROBOTICS",
  "400HZ PID CONTROL",
  "17.5385° N, 78.3860° E",
  "16 EVENTS JAN–MAR 2027",
  "27 VERIFIED RECORDS",
  "DEPT. OF EIE",
];

/* Effect 1: Animated CountUp Telemetry Numbers */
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

/* Effect 2: Magnetic Cursor-Pull Button Wrapper */
function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 350, damping: 24 });
  const sy = useSpring(y, { stiffness: 350, damping: 24 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.2);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.2);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      whileHover="hover"
      transition={SWITCH_SPRING}
    >
      {children}
    </motion.div>
  );
}

/* Effect 3: Tactile 3D Tilt Block */
function TiltBlock({
  children,
  className = "",
  onMouseEnter,
}: {
  children: React.ReactNode;
  className?: string;
  onMouseEnter?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 260, damping: 26 });
  const sy = useSpring(my, { stiffness: 260, damping: 26 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [2.5, -2.5]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-2.5, 2.5]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      variants={CARD_ITEM}
      onMouseEnter={onMouseEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={{ scale: 0.99 }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      transition={SWITCH_SPRING}
      className={`relative will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* Effect 4: Shared layoutId Brutalist Reticle Frame */
function SharedReticle() {
  return (
    <motion.span
      layoutId="division-hover-reticle"
      transition={SWITCH_SPRING}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 border-2 border-[#FC5130]"
    >
      <span className="absolute -top-0.5 -left-0.5 w-4 h-4 border-t-[3px] border-l-[3px] border-[#30BCED]" />
      <span className="absolute -top-0.5 -right-0.5 w-4 h-4 border-t-[3px] border-r-[3px] border-[#30BCED]" />
      <span className="absolute -bottom-0.5 -left-0.5 w-4 h-4 border-b-[3px] border-l-[3px] border-[#30BCED]" />
      <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 border-b-[3px] border-r-[3px] border-[#30BCED]" />
    </motion.span>
  );
}

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const heroRef = useRef<HTMLElement>(null);

  /* Effect 5: Top Scroll Progress Bar */
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  /* Effect 6: Hero Parallax Image Drift */
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(heroScroll, [0, 1], ["0%", "18%"]);
  const parallaxScale = useTransform(heroScroll, [0, 1], [1, 1.08]);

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
    <div id="hero-scene" className="w-full relative z-10 text-[#050401]">
      {/* Fixed Top Scroll Progress Ruler */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-[#FC5130]"
        aria-hidden="true"
      />

      {/* =====================================================================
          EFFECT 7: BRUTALIST HERO SLAB (Parallax + Clip-Path Wipe + Masked Rise)
          ===================================================================== */}
      <section
        ref={heroRef}
        className="relative w-full min-h-[78svh] sm:h-[86vh] sm:min-h-[580px] max-h-[900px] overflow-hidden bg-[#050401] border-b-4 border-[#050401]"
      >
        <motion.div
          style={{ y: parallaxY, scale: parallaxScale }}
          className="absolute inset-0 will-change-transform"
        >
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={current.src}
              initial={{ clipPath: "inset(0% 0% 0% 100%)", opacity: 0.92 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.5 } }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 will-change-[transform,opacity,clip-path]"
            >
              <img
                src={current.src}
                alt={current.title}
                className="w-full h-full object-cover object-center contrast-[1.06]"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050401] via-[#050401]/50 to-[#050401]/30" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#050401]/85 via-[#050401]/25 to-transparent" />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Monolithic Copy */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 pt-28 sm:pt-32 pb-14 sm:pb-20 flex flex-col justify-end">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 18, clipPath: "inset(0% 0% 30% 0%)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ opacity: 0, y: -14, clipPath: "inset(25% 0% 0% 0%)" }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="will-change-[transform,opacity,clip-path]"
              >
                <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 mb-5 font-mono text-[11px] tracking-[0.14em] bg-[#30BCED] text-[#050401] px-3 py-1 font-semibold">
                  <span>{current.tag}</span>
                  <span>/</span>
                  <span className="tabular-nums">{current.spec}</span>
                </div>

                <h1 className="font-heading font-bold text-4xl sm:text-6xl md:text-[80px] text-[#EAE8E1] tracking-[-0.04em] leading-[0.95] mb-5">
                  {current.title}
                </h1>

                <p className="font-sans text-sm sm:text-base text-[#EAE8E1]/85 leading-relaxed max-w-xl mb-8">
                  {current.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Effect 8: Magnetic CTAs with Hover Arrow Nudge */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <MagneticButton>
                <Link
                  href="/register"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-none bg-[#FC5130] hover:bg-[#ff6648] text-[#EAE8E1] font-mono text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>2027 Competitions</span>
                  <motion.span
                    variants={{ hover: { x: 4, y: -2 } }}
                    transition={SWITCH_SPRING}
                    className="inline-flex"
                  >
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </motion.span>
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  href="/about"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-none bg-[#EAE8E1] hover:bg-[#30BCED] text-[#050401] font-mono text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  About the club
                </Link>
              </MagneticButton>
            </div>
          </div>

          {/* Effect 9: Gliding layoutId Slide Progress Datum Bar */}
          <div className="mt-10 pt-5 border-t border-[#EAE8E1]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {SLIDES.map((slide, i) => (
                  <button
                    key={slide.src}
                    onClick={() => setIndex(i)}
                    aria-label={`Show slide ${i + 1}`}
                    className="relative h-5 w-12 flex items-center"
                  >
                    <span className="w-full h-[3px] bg-[#EAE8E1]/25 block" />
                    {i === index && (
                      <motion.span
                        layoutId="hero-slide-active"
                        transition={SWITCH_SPRING}
                        className="absolute inset-x-0 h-[3px] bg-[#30BCED]"
                      />
                    )}
                  </button>
                ))}
              </div>
              <span className="font-mono text-xs font-semibold text-[#EAE8E1] tabular-nums">
                0{index + 1} <span className="text-[#EAE8E1]/45">/</span> 0{SLIDES.length}
              </span>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-5">
              <span className="hidden md:inline font-mono text-[11px] tracking-[0.1em] text-[#EAE8E1]/80 tabular-nums">
                17.5385° N, 78.3860° E · <CountUp to={400} suffix="HZ" /> PID
              </span>

              <div className="flex items-center border-2 border-[#EAE8E1]/35 divide-x-2 divide-[#EAE8E1]/35">
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  transition={SWITCH_SPRING}
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
                  className="w-11 h-11 sm:w-10 sm:h-10 hover:bg-[#30BCED] hover:text-[#050401] text-[#EAE8E1] flex items-center justify-center transition-colors bg-[#050401]/80"
                >
                  {paused ? (
                    <Play className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  )}
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  transition={SWITCH_SPRING}
                  onClick={prev}
                  aria-label="Previous slide"
                  className="w-11 h-11 sm:w-10 sm:h-10 hover:bg-[#30BCED] hover:text-[#050401] text-[#EAE8E1] flex items-center justify-center transition-colors bg-[#050401]/80"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  transition={SWITCH_SPRING}
                  onClick={next}
                  aria-label="Next slide"
                  className="w-11 h-11 sm:w-10 sm:h-10 hover:bg-[#30BCED] hover:text-[#050401] text-[#EAE8E1] flex items-center justify-center transition-colors bg-[#050401]/80"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          EFFECT 10: CONTINUOUS BRUTALIST TELEMETRY TICKER RIBBON
          ===================================================================== */}
      <div className="w-full overflow-hidden liquid-ticker text-[#EAE8E1] py-3">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap font-mono text-[11px] font-semibold tracking-[0.2em] uppercase">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="w-2 h-2 bg-[#30BCED] inline-block" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* =====================================================================
          CONCRETE DAYLIGHT DIVISION INDEX + FLORAL DEPTH & LIQUID BOUNDARY
          ===================================================================== */}
      <LiquidDivider topColor="transparent" bottomColor="#050401" flip className="-mt-1" />
      <section className="relative overflow-hidden max-w-full bg-transparent">
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-0"
        >
          <div>
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#303036] block mb-2">
              ROOM B-321 · DEPT. OF EIE · VNRVJIET
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-6xl text-[#050401] tracking-[-0.04em]">
              Division index
            </h2>
          </div>
          <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#303036] tabular-nums">
            17.5385° N, 78.3860° E
          </span>
        </motion.div>

        {/* Effect 11: Animated Architectural Divider Draw */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "0% 50%" }}
          className="h-[3px] w-full bg-[#050401] mb-10 sm:mb-12"
          aria-hidden="true"
        />

        {/* Effect 12: Staggered Bento Grid with Distinct Gaps, 3D Tilt & Shared Reticle */}
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          onMouseLeave={() => setHoveredCard(null)}
          className="flex flex-col gap-5 sm:gap-6"
        >
          {/* Row 1: 2/3 Primary (Liquid Tomato Blend) + 1/3 Featured (Liquid Graphite Blend) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            <TiltBlock
              onMouseEnter={() => setHoveredCard("register")}
              className="lg:col-span-8 border border-[#050401]/20"
            >
              {hoveredCard === "register" && <SharedReticle />}
              <Link
                href="/register"
                className="group relative h-full flex flex-col justify-between p-7 sm:p-10 liquid-tomato transition-opacity hover:opacity-95"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="font-mono text-xs font-bold text-[#EAE8E1] bg-[#FC5130] px-2.5 py-1 tracking-[0.12em] uppercase tabular-nums">
                      01 · JAN–MAR 2027 · <CountUp to={16} /> EVENTS
                    </span>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#FC5130] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-heading font-bold text-3xl sm:text-5xl text-[#050401] tracking-[-0.03em] mb-3">
                    Register for competitions (2027)
                  </h3>
                  <p className="font-sans text-sm text-[#303036] max-w-xl leading-relaxed mb-8">
                    Direct registration links for national robotics tournaments across India. Deadlines nearing close are pinned first in tomato red.
                  </p>
                </div>

                <div className="divide-y divide-[#050401]/15 border-t-2 border-[#050401]">
                  {URGENT_EVENTS.map((ev) => (
                    <div key={ev.name} className="py-3 flex items-center justify-between gap-4 text-xs sm:text-sm">
                      <span className="font-sans font-semibold text-[#050401]">{ev.name}</span>
                      <span className="font-mono font-bold text-[#FC5130] tabular-nums flex-shrink-0 text-[11px]">
                        {ev.deadline}
                      </span>
                    </div>
                  ))}
                </div>
              </Link>
            </TiltBlock>

            <TiltBlock
              onMouseEnter={() => setHoveredCard("arsenal")}
              className="lg:col-span-4 border border-[#050401]/20"
            >
              {hoveredCard === "arsenal" && <SharedReticle />}
              <Link
                href="/arsenal"
                className="group relative h-full flex flex-col justify-between p-7 sm:p-10 liquid-graphite text-[#EAE8E1] transition-opacity hover:opacity-95"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="font-mono text-xs text-[#30BCED] font-semibold tracking-[0.12em] uppercase">
                      02 · HARDWARE FLEET
                    </span>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#30BCED] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-heading font-bold text-3xl text-[#EAE8E1] tracking-[-0.03em] mb-3">
                    Robots &amp; Arsenal
                  </h3>
                  <p className="font-sans text-sm text-[#EAE8E1]/75 leading-relaxed">
                    Blueprints, CAD schematics, and specifications for our active competition platforms.
                  </p>
                </div>

                <div className="pt-6 mt-8 border-t border-[#EAE8E1]/20 grid grid-cols-2 gap-4 font-mono text-xs tabular-nums">
                  <div>
                    <span className="text-[#EAE8E1]/55 block text-[10px] uppercase tracking-wider mb-1">
                      Control loop
                    </span>
                    <span className="text-[#30BCED] font-bold">
                      <CountUp to={400} suffix="HZ" /> PID
                    </span>
                  </div>
                  <div>
                    <span className="text-[#EAE8E1]/55 block text-[10px] uppercase tracking-wider mb-1">
                      Platforms
                    </span>
                    <span className="text-[#EAE8E1] font-bold">4 ACTIVE</span>
                  </div>
                </div>
              </Link>
            </TiltBlock>
          </div>

          {/* Row 2: Secondary 1/2 + 1/2 (Bright Sky Accent + Stone) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            <TiltBlock
              onMouseEnter={() => setHoveredCard("about")}
              className="border border-[#050401]/20"
            >
              {hoveredCard === "about" && <SharedReticle />}
              <Link
                href="/about"
                className="group relative h-full flex flex-col justify-between p-7 sm:p-8 liquid-sky text-[#050401] transition-opacity hover:opacity-95"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-xs font-bold text-[#050401] tracking-[0.12em] uppercase">
                    03 · GOVERNANCE &amp; ROSTER
                  </span>
                  <ArrowUpRight
                    className="w-5 h-5 text-[#050401] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#050401] tracking-[-0.03em] mb-2">
                  About &amp; Cadre
                </h3>
                <p className="font-sans text-sm text-[#050401]/80 leading-relaxed">
                  Institutional leadership, EIE faculty advisors, core student committee, and founding cohort.
                </p>
              </Link>
            </TiltBlock>

            <TiltBlock
              onMouseEnter={() => setHoveredCard("arena")}
              className="border border-[#050401]/20"
            >
              {hoveredCard === "arena" && <SharedReticle />}
              <Link
                href="/arena"
                className="group relative h-full flex flex-col justify-between p-7 sm:p-8 liquid-stone text-[#050401] transition-opacity hover:opacity-95"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-xs font-bold text-[#303036] tracking-[0.12em] uppercase tabular-nums">
                    04 · <CountUp to={27} /> VERIFIED RECORDS
                  </span>
                  <ArrowUpRight
                    className="w-5 h-5 text-[#050401] group-hover:text-[#FC5130] group-hover:translate-x-1 group-hover:-translate-y-1 transition-[color,transform]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#050401] tracking-[-0.03em] mb-2">
                  Tournaments &amp; Arenas
                </h3>
                <p className="font-sans text-sm text-[#303036] leading-relaxed">
                  Complete competition ledger and host track specifications for Robo Arena 2.0.
                </p>
              </Link>
            </TiltBlock>
          </div>
        </motion.div>
        </div>
      </section>
    </div>
  );
}
