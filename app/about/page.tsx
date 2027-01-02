"use client";

import React, { useRef } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Cadre from "@/components/home/Cadre";
import { Link } from "next-view-transitions";
import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

function ResinLogoMedallion() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 24 });
  const sy = useSpring(my, { stiffness: 220, damping: 24 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [14, -14]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const sheenX = useTransform(sx, [-0.5, 0.5], ["18%", "82%"]);
  const sheenY = useTransform(sy, [-0.5, 0.5], ["15%", "85%"]);
  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.18) 28%, transparent 62%)`
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 flex-shrink-0 cursor-grab active:cursor-grabbing will-change-transform"
    >
      {/* Cast ground shadow under resin block */}
      <div
        aria-hidden="true"
        className="absolute -bottom-3 inset-x-4 h-8 rounded-full bg-[#050401]/25 blur-xl"
      />

      {/* Outer clear cast-resin dome thickness */}
      <div
        className="relative w-full h-full rounded-full p-3.5 sm:p-4 flex items-center justify-center overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 32% 24%, rgba(255,255,255,0.72) 0%, rgba(234,232,225,0.42) 38%, rgba(48,188,237,0.16) 72%, rgba(252,81,48,0.18) 100%)",
          boxShadow:
            "inset 0 2px 10px rgba(255,255,255,0.85), inset 0 -10px 22px rgba(48,48,54,0.22), inset 0 0 0 1.5px rgba(255,255,255,0.65), 0 18px 36px rgba(5,4,1,0.22)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        }}
      >
        {/* Subtle suspended resin ring */}
        <div
          aria-hidden="true"
          className="absolute inset-2 rounded-full border border-white/55 pointer-events-none"
        />

        {/* Embedded AIRBOTS emblem suspended deep inside resin */}
        <div
          className="relative w-full h-full rounded-full overflow-hidden border border-[#050401]/15"
          style={{
            transform: "translateZ(12px)",
            boxShadow:
              "0 8px 20px rgba(5,4,1,0.26), inset 0 0 12px rgba(252,81,48,0.18)",
          }}
        >
          <img
            src="/images/airbots-logo-circle.png"
            alt="AIRBOTS emblem encased in clear resin"
            className="w-full h-full object-cover"
          />
          {/* Subtle glass depth tint over emblem */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-[#30BCED]/10 via-transparent to-white/25 pointer-events-none"
          />
        </div>

        {/* Crisp top curved specular resin highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-5 right-5 h-1/3 rounded-full"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.08) 70%, transparent 100%)",
          }}
        />

        {/* Tiny trapped micro-bubbles inside the resin */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-6 right-8 w-2 h-2 rounded-full bg-white/75 shadow-inner"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-7 left-7 w-1.5 h-1.5 rounded-full bg-white/65"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-14 left-5 w-1 h-1 rounded-full bg-white/70"
        />

        {/* Dynamic interactive cursor refraction sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBg }}
          className="pointer-events-none absolute inset-0 rounded-full"
        />
      </div>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <main className="w-full min-h-screen bg-transparent text-[#050401] font-mono relative overflow-x-hidden">
      <Header />

      {/* Floating Water Blob Hero with Resin-Encased Logo */}
      <section className="pt-32 sm:pt-36 pb-16 px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1440px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden p-8 sm:p-12 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10"
          style={{
            borderRadius: "42% 58% 54% 46% / 22% 28% 24% 26%",
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.58) 0%, rgba(234,232,225,0.46) 45%, rgba(48,188,237,0.16) 80%, rgba(252,81,48,0.12) 100%)",
            boxShadow:
              "inset 0 2px 18px rgba(255,255,255,0.78), inset 0 -10px 24px rgba(48,48,54,0.10), 0 24px 56px rgba(5,4,1,0.12)",
            border: "1.5px solid rgba(255,255,255,0.65)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
          }}
        >
          {/* Left copy inside water blob */}
          <div className="relative z-10 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#FC5130]" aria-hidden="true" />
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-[#303036] uppercase font-bold">
                About the club · Dept. of EIE, VNRVJIET
              </span>
            </div>

            <h1 className="font-heading font-bold text-4xl sm:text-6xl md:text-7xl text-[#050401] tracking-[-0.035em] leading-[0.98]">
              About AIRBOTS
            </h1>

            <p className="font-sans text-sm sm:text-base text-[#303036] mt-4 max-w-xl leading-relaxed mx-auto md:mx-0">
              The official competitive robotics division of the Department of Electronics &amp; Instrumentation Engineering at VNR Vignana Jyothi Institute of Engineering and Technology.
            </p>

            <div className="mt-7 flex justify-center md:justify-start">
              <Link
                href="/cadre-intake"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-none bg-[#FC5130] hover:bg-[#050401] text-[#EAE8E1] border-2 border-[#050401] font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Cadre Intake <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right resin-encased logo */}
          <div className="relative z-10 flex flex-col items-center gap-3">
            <ResinLogoMedallion />
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#303036]/80">
              Est. 2025 · Cast in motion
            </span>
          </div>
        </motion.div>
      </section>

      {/* Strategic Pillars, Faculty Advisors, Core Committee & Founders */}
      <Cadre />

      <Footer />
    </main>
  );
}
