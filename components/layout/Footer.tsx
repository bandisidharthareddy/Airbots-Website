"use client";

import React from "react";
import { Link } from "next-view-transitions";
import Image from "next/image";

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
    <footer className="w-full bg-[#0B0D10] border-t border-white/10 relative z-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16">
        {/* Technical Spec Header Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-white/10">
          <div className="md:col-span-6 py-10 md:pr-8 md:border-r border-white/10 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-[#131619] border border-white/15 flex-shrink-0 mt-0.5">
              <Image
                src="/images/airbots-logo-circle.png"
                alt="AIRBOTS logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-heading font-semibold text-xl text-[#f5f6f8] tracking-tight">
                AIRBOTS Hardware Foundry
              </h2>
              <p className="font-sans text-sm text-[#9ca3af] mt-1 max-w-md leading-relaxed">
                Department of Electronics &amp; Instrumentation Engineering, VNR Vignana Jyothi Institute of Engineering and Technology, Hyderabad.
              </p>
            </div>
          </div>

          <div className="md:col-span-6 py-8 md:py-10 md:pl-8 grid grid-cols-2 sm:grid-cols-3 gap-6 font-mono text-xs tabular-nums">
            <div>
              <span className="text-white/40 block mb-1">Coordinates</span>
              <span className="text-[#f5f6f8]">17.5385° N</span>
              <span className="text-[#f5f6f8] block">78.3860° E</span>
            </div>
            <div>
              <span className="text-white/40 block mb-1">Facility</span>
              <span className="text-[#f5f6f8]">Room B-321</span>
              <span className="text-[#9ca3af] block">400Hz PID</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-white/40 block mb-1">Coordinator</span>
              <span className="text-[#f5f6f8]">Dr. S. Senthil Kumar</span>
              <span className="text-[#FF5500] block">Est. 2025</span>
            </div>
          </div>
        </div>

        {/* 4-Column Structural Spec Directory */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-white/10">
          {SPEC_COLUMNS.map((col, idx) => (
            <div
              key={col.heading}
              className={`py-8 ${
                idx < 3 ? "lg:border-r border-white/10 lg:pr-6" : ""
              } ${idx > 0 ? "lg:pl-6" : ""} flex flex-col gap-3`}
            >
              <div className="flex items-center justify-between pb-2 border-b border-white/8">
                <span className="font-sans text-xs font-medium text-[#f5f6f8]">
                  {col.heading}
                </span>
                <span className="font-mono text-[11px] text-white/35 tabular-nums">
                  {col.code}
                </span>
              </div>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-sans text-sm text-[#9ca3af] hover:text-[#f5f6f8] transition-colors inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Colophon */}
        <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-white/45">
          <span>© 2027 AIRBOTS Robotics Division, VNRVJIET</span>
          <Link href="/legal" className="hover:text-[#f5f6f8] transition-colors">
            Institutional Safety Charter
          </Link>
        </div>
      </div>
    </footer>
  );
}
