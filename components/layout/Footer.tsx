"use client";

import React from "react";
import { Link } from "next-view-transitions";
import Image from "next/image";

export default function Footer() {
  const columns = [
    {
      heading: "Platforms",
      links: [
        { label: "4-DOF Robotic Arm", href: "/arsenal" },
        { label: "Line Follower (1st Place)", href: "/arsenal" },
        { label: "All-Terrain Robo Racer", href: "/arsenal" },
        { label: "Autonomous Maze Solver", href: "/arsenal" },
      ],
    },
    {
      heading: "Systems",
      links: [
        { label: "400Hz PID Control Loop", href: "/telemetry" },
        { label: "ATmega328P Timer1 CTC", href: "/telemetry" },
        { label: "Error Reference Suite", href: "/telemetry/errors" },
      ],
    },
    {
      heading: "Competitions",
      links: [
        { label: "2027 Registration Schedule", href: "/register" },
        { label: "Tournament Archive", href: "/arena" },
        { label: "Robo Arena 2.0 Tracks", href: "/arena" },
      ],
    },
    {
      heading: "Division",
      links: [
        { label: "About & Cadre", href: "/about" },
        { label: "Cadre Intake", href: "/cadre-intake" },
        { label: "Members Portal", href: "/portal" },
        { label: "Safety Charter", href: "/legal" },
      ],
    },
  ];

  return (
    <footer className="w-full bg-[#0b0d0e] pt-16 pb-12 border-t border-white/10 relative z-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-white/10 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-[#131619] border border-white/10 flex-shrink-0 mt-0.5">
              <Image
                src="/images/airbots-logo-circle.png"
                alt="AIRBOTS logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e05638]" aria-hidden="true" />
                <span className="font-mono text-xs text-[#9ca3af]">
                  Room B-321, VNRVJIET
                </span>
              </div>
              <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#f0f2f5] tracking-tight">
                AIRBOTS
              </h2>
              <p className="font-sans text-sm text-[#9ca3af] mt-1 max-w-md leading-relaxed">
                Department of Electronics &amp; Instrumentation Engineering, VNR Vignana Jyothi Institute of Engineering and Technology, Hyderabad.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end font-mono text-xs text-[#9ca3af] gap-1 tabular-nums">
            <span>17.5385° N, 78.3860° E</span>
            <span>Faculty Coordinator: Dr. S. Senthil Kumar</span>
            <span className="text-[#f0f2f5] mt-1">Established 2025</span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {columns.map((col) => (
            <div key={col.heading} className="flex flex-col gap-3">
              <span className="font-sans text-xs font-medium text-[#f0f2f5] pb-2 border-b border-white/10">
                {col.heading}
              </span>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-sans text-sm text-[#9ca3af] hover:text-[#f0f2f5] transition-colors inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-sans text-xs text-[#9ca3af]">
          <span>© 2027 AIRBOTS Robotics Division, VNRVJIET</span>
          <Link href="/legal" className="hover:text-[#f0f2f5] transition-colors">
            Institutional Safety Charter
          </Link>
        </div>
      </div>
    </footer>
  );
}
