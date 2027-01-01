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
    <footer className="w-full bg-[#1E1A16] text-[#F2EAE0] border-t border-[#F2EAE0]/10 relative z-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#F2EAE0]/10">
          <div className="md:col-span-6 py-10 md:pr-8 md:border-r border-[#F2EAE0]/10 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-[#29231E] border border-[#F2EAE0]/15 flex-shrink-0 mt-0.5">
              <Image
                src="/images/airbots-logo-circle.png"
                alt="AIRBOTS logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl text-[#F2EAE0] tracking-tight">
                AIRBOTS Hardware Foundry
              </h2>
              <p className="font-sans text-sm text-[#B8ACA0] mt-1 max-w-md leading-relaxed">
                Department of Electronics &amp; Instrumentation Engineering, VNR Vignana Jyothi Institute of Engineering and Technology, Hyderabad.
              </p>
            </div>
          </div>

          <div className="md:col-span-6 py-8 md:py-10 md:pl-8 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs tabular-nums">
            <div>
              <span className="text-[#B8ACA0]/65 block mb-1">Coordinates</span>
              <span className="text-[#F2EAE0]">17.5385° N</span>
              <span className="text-[#F2EAE0] block">78.3860° E</span>
            </div>
            <div>
              <span className="text-[#B8ACA0]/65 block mb-1">Facility</span>
              <span className="text-[#F2EAE0]">Room B-321</span>
              <span className="text-[#B8ACA0] block">400Hz PID</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-[#B8ACA0]/65 block mb-1">Coordinator</span>
              <span className="text-[#F2EAE0]">Dr. S. Senthil Kumar</span>
              <span className="text-[#C85A32] block font-medium">Est. 2025</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#F2EAE0]/10">
          {SPEC_COLUMNS.map((col, idx) => (
            <div
              key={col.heading}
              className={`py-8 ${
                idx < 3 ? "lg:border-r border-[#F2EAE0]/10 lg:pr-6" : ""
              } ${idx > 0 ? "lg:pl-6" : ""} flex flex-col gap-3`}
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#F2EAE0]/10">
                <span className="font-sans text-xs font-semibold text-[#F2EAE0]">
                  {col.heading}
                </span>
                <span className="text-[11px] text-[#B8ACA0]/55 tabular-nums">
                  {col.code}
                </span>
              </div>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-sans text-sm text-[#B8ACA0] hover:text-[#F2EAE0] transition-colors inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#B8ACA0]/70">
          <span>© 2027 AIRBOTS Robotics Division, VNRVJIET</span>
          <Link href="/legal" className="hover:text-[#F2EAE0] transition-colors">
            Institutional Safety Charter
          </Link>
        </div>
      </div>
    </footer>
  );
}
