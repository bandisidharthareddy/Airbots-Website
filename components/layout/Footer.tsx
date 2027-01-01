"use client";

import React from "react";
import { Link } from "next-view-transitions";
import Image from "next/image";
import LiquidDivider from "@/components/ui/LiquidDivider";

const SPEC_COLUMNS = [
  {
    code: "01",
    heading: "Platforms",
    links: [
      { label: "4-DOF Robotic Arm", href: "/arsenal" },
      { label: "Line Follower (1st Place)", href: "/arsenal" },
      { label: "All-Terrain Robo Racer", href: "/arsenal" },
      { label: "Autonomous Maze Solver", href: "/arsenal" },
    ],
  },
  {
    code: "02",
    heading: "Systems",
    links: [
      { label: "400Hz PID Control Loop", href: "/telemetry" },
      { label: "ATmega328P Timer1 CTC", href: "/telemetry" },
      { label: "Error Reference Suite", href: "/telemetry/errors" },
    ],
  },
  {
    code: "03",
    heading: "Competitions",
    links: [
      { label: "2027 Registration Schedule", href: "/register" },
      { label: "Tournament Archive", href: "/arena" },
      { label: "Robo Arena 2.0 Tracks", href: "/arena" },
    ],
  },
  {
    code: "04",
    heading: "Division",
    links: [
      { label: "About & Cadre", href: "/about" },
      { label: "Cadre Intake", href: "/cadre-intake" },
      { label: "Members Portal", href: "/portal" },
      { label: "Safety Charter", href: "/legal" },
    ],
  },
];

export default function Footer() {
  return (
    <div className="w-full relative z-20">
      <LiquidDivider topColor="transparent" bottomColor="#303036" />
      <footer className="w-full bg-[#303036] text-[#EAE8E1] relative">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#EAE8E1]/20">
          <div className="md:col-span-6 py-10 md:pr-8 md:border-r border-[#EAE8E1]/20 flex items-start gap-4">
            <div className="w-10 h-10 overflow-hidden flex items-center justify-center bg-[#050401] border-2 border-[#30BCED] flex-shrink-0 mt-0.5">
              <Image
                src="/images/airbots-logo-circle.png"
                alt="AIRBOTS logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-heading font-bold text-2xl text-[#EAE8E1] tracking-[-0.03em]">
                AIRBOTS Hardware Foundry
              </h2>
              <p className="font-sans text-sm text-[#EAE8E1]/75 mt-1 max-w-md leading-relaxed">
                Department of Electronics &amp; Instrumentation Engineering, VNR Vignana Jyothi Institute of Engineering and Technology, Hyderabad.
              </p>
            </div>
          </div>

          <div className="md:col-span-6 py-8 md:py-10 md:pl-8 grid grid-cols-2 sm:grid-cols-3 gap-6 font-mono text-xs tabular-nums">
            <div>
              <span className="text-[#30BCED] block mb-1 uppercase tracking-wider text-[10px] font-semibold">
                Coordinates
              </span>
              <span className="text-[#EAE8E1]">17.5385° N</span>
              <span className="text-[#EAE8E1] block">78.3860° E</span>
            </div>
            <div>
              <span className="text-[#30BCED] block mb-1 uppercase tracking-wider text-[10px] font-semibold">
                Facility
              </span>
              <span className="text-[#EAE8E1]">ROOM B-321</span>
              <span className="text-[#EAE8E1]/70 block">400HZ PID</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-[#30BCED] block mb-1 uppercase tracking-wider text-[10px] font-semibold">
                Coordinator
              </span>
              <span className="text-[#EAE8E1]">Dr. S. Senthil Kumar</span>
              <span className="text-[#FC5130] block font-bold">EST. 2025</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#EAE8E1]/20">
          {SPEC_COLUMNS.map((col, idx) => (
            <div
              key={col.heading}
              className={`py-8 ${
                idx < 3 ? "lg:border-r border-[#EAE8E1]/20 lg:pr-6" : ""
              } ${idx > 0 ? "lg:pl-6" : ""} flex flex-col gap-3`}
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#EAE8E1]/15">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#EAE8E1]">
                  {col.heading}
                </span>
                <span className="font-mono text-[11px] text-[#30BCED] tabular-nums">
                  {col.code}
                </span>
              </div>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-sans text-sm text-[#EAE8E1]/75 hover:text-[#30BCED] transition-colors inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] tracking-[0.06em] text-[#EAE8E1]/65">
          <span>© 2027 AIRBOTS ROBOTICS DIVISION, VNRVJIET</span>
          <Link href="/legal" className="hover:text-[#EAE8E1] transition-colors">
            INSTITUTIONAL SAFETY CHARTER
          </Link>
        </div>
      </div>
    </footer>
    </div>
  );
}
