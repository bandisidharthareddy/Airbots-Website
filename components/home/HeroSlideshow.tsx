"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "next-view-transitions";
import { ChevronLeft, ChevronRight, ArrowRight, Pause, Play } from "lucide-react";

interface Slide {
  src: string;
  tag: string;
  title: string;
  subtitle: string;
}

const SLIDES: Slide[] = [
  {
    src: "/assets/combat_robot.jpg",
    tag: "COMBAT ROBOTICS // HEAVYWEIGHT",
    title: "Built to Dominate the Arena",
    subtitle: "Hardox chassis combat platforms engineered for high-impact national tournaments across India.",
  },
  {
    src: "/assets/aerospace_drone.jpg",
    tag: "AERO & UAV DIVISION",
    title: "Autonomous Flight & Rescue",
    subtitle: "Fixed-wing trainers, multirotors, and custom flight controllers tested at VNRVJIET.",
  },
  {
    src: "/assets/lfr_tracker.jpg",
    tag: "AUTONOMOUS SYSTEMS // LFR",
    title: "Precision Speed & Control",
    subtitle: "High-frequency optical line followers and maze solvers running 400Hz PID loops.",
  },
  {
    src: "/assets/research_chassis.jpg",
    tag: "HARDWARE R&D // LAB B-321",
    title: "From CAD to Competition",
    subtitle: "Custom PCBs, embedded firmware, and machined robotics chassis built in-house by students.",
  },
];

const QUICK_LINKS = [
  {
    code: "01 // CLUB",
    title: "About & Cadre",
    desc: "Our mission, strategic pillars, faculty advisors, and student leadership roster.",
    href: "/about",
  },
  {
    code: "02 // FLEET",
    title: "Robots & Arsenal",
    desc: "Explore hardware specs, vector blueprints, and competitive platforms.",
    href: "/arsenal",
  },
  {
    code: "03 // RECORD",
    title: "Tournaments & Arenas",
    desc: "27 national campaigns, podium records, and Robo Arena 2.0 tracks.",
    href: "/arena",
  },
  {
    code: "04 // 2027",
    title: "Register for Competitions",
    desc: "16 upcoming Jan–Mar 2027 robotics events with urgent deadlines flagged.",
    href: "/register",
    accent: true,
  },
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
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [paused, next]);

  const current = SLIDES[index];

  return (
    <div id="hero-scene" className="w-full relative z-10">
      {/* Full-Viewport Photo Slideshow */}
      <section className="relative w-full h-[88vh] min-h-[580px] max-h-[920px] overflow-hidden bg-[#0b0d0e]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={current.src}
              alt={current.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d0e] via-[#0b0d0e]/55 to-[#0b0d0e]/45" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d0e]/85 via-[#0b0d0e]/30 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Overlay Content */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 flex flex-col justify-end pb-14 sm:pb-20">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e05638] animate-pulse" />
                  <span className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-[#8bd7d2] uppercase font-bold">
                    {current.tag}
                  </span>
                </div>

                <h1 className="font-heading font-black text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-[1.02] mb-4">
                  {current.title}
                </h1>

                <p className="font-mono text-xs sm:text-sm text-[#fff0c6]/80 leading-relaxed max-w-xl mb-7">
                  {current.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#e05638] hover:bg-[#ff6432] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                About the Club
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-black/50 hover:bg-black/75 backdrop-blur-md border border-white/20 text-[#fff0c6] font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                2027 Competitions
                <ArrowRight className="w-4 h-4 text-[#ff8d51]" />
              </Link>
            </div>
          </div>

          {/* Slideshow Controls */}
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div className="flex items-center gap-2">
              {SLIDES.map((slide, i) => (
                <button
                  key={slide.src}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-10 bg-[#e05638]" : "w-3 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
              <span className="ml-3 font-mono text-[10px] tracking-[0.2em] text-white/60">
                0{index + 1} / 0{SLIDES.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
                className="w-9 h-9 rounded-full bg-black/50 backdrop-blur-md border border-white/15 hover:border-[#e05638] text-white flex items-center justify-center transition-colors"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={prev}
                aria-label="Previous slide"
                className="w-9 h-9 rounded-full bg-black/50 backdrop-blur-md border border-white/15 hover:border-[#e05638] text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                aria-label="Next slide"
                className="w-9 h-9 rounded-full bg-black/50 backdrop-blur-md border border-white/15 hover:border-[#e05638] text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Quick Access Hub — No Endless Scrolling */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 py-14 sm:py-20">
        <div className="flex items-center justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#8bd7d2] uppercase font-bold block mb-1">
              AIRBOTS // VNRVJIET ROBOTICS
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-white tracking-tight">
              Explore the Division
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {QUICK_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`group clean-card p-6 rounded-2xl flex flex-col justify-between gap-4 border transition-all hover:-translate-y-1 ${
                item.accent
                  ? "border-[#ff8d51]/40 hover:border-[#ff8d51]"
                  : "border-[#8bd7d2]/20 hover:border-[#8bd7d2]/60"
              }`}
            >
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#8bd7d2] uppercase font-bold block mb-2">
                  {item.code}
                </span>
                <h3 className="font-heading font-bold text-lg text-white mb-2 group-hover:text-[#ff8d51] transition-colors">
                  {item.title}
                </h3>
                <p className="font-mono text-xs text-[#fff0c6]/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#ff8d51]">
                Open <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
