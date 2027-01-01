"use client";

import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Cadre from "@/components/home/Cadre";
import { Link } from "next-view-transitions";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="w-full min-h-screen bg-transparent text-[#303036] font-mono relative overflow-x-hidden">
      <Header />

      {/* Dedicated About Header */}
      <section className="pt-32 sm:pt-36 pb-12 px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1440px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#8bd7d2]/20">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#FC5130]" />
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-[#303036] uppercase font-bold">
                ABOUT THE CLUB // DEPT. OF EIE, VNRVJIET
              </span>
            </div>
            <h1 className="font-heading font-black text-4xl sm:text-6xl md:text-7xl text-[#050401] tracking-tight">
              About AIRBOTS
            </h1>
            <p className="font-mono text-xs sm:text-sm text-[#303036]/75 mt-3 max-w-2xl leading-relaxed">
              The official competitive robotics division of the Department of Electronics &amp; Instrumentation Engineering at VNR Vignana Jyothi Institute of Engineering and Technology.
            </p>
          </div>

          <Link
            href="/cadre-intake"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-none bg-[#FC5130] hover:bg-[#050401] text-[#EAE8E1] border-2 border-[#050401] font-mono text-xs font-bold uppercase tracking-wider transition-colors w-fit"
          >
            Cadre Intake <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Strategic Pillars, Faculty Advisors, Core Committee & Founders */}
      <Cadre />

      <Footer />
    </main>
  );
}
