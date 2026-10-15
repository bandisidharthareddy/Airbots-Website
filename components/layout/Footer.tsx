"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  const footerLinks = [
    { num: "01", label: "HOME", href: "/" },
    { num: "02", label: "ROBOTS", href: "/arsenal" },
    { num: "03", label: "TELEMETRY", href: "/telemetry" },
    { num: "04", label: "TOURNAMENTS", href: "/arena" },
    { num: "05", label: "TEAM", href: "/#cadre" },
    { num: "06", label: "JOIN US", href: "/cadre-intake" },
    { num: "07", label: "PORTAL", href: "/profile" },
  ];

  return (
    <footer className="w-full bg-[#0c1618] pt-16 pb-12 flex flex-col items-center justify-center relative overflow-hidden border-t border-[#8bd7d2]/15 z-20 select-none">
      
      {/* Navigation Links: Clean Modern Badges */}
      <nav className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 z-10 text-center px-4 max-w-4xl">
        {footerLinks.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="px-3.5 py-1.5 rounded-md bg-[#132225] hover:bg-[#32a0a1]/20 border border-[#8bd7d2]/20 font-mono text-[11px] tracking-[0.16em] uppercase text-[#fff0c6]/80 hover:text-white transition-all flex items-center gap-2"
          >
            <span className="text-[#ff8d51] font-semibold">{item.num}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Architectural Typography */}
      <div className="w-full flex justify-center items-center pointer-events-none mb-8 select-none overflow-hidden">
        <h2 className="font-heading font-black text-[16vw] leading-none text-[#8bd7d2] opacity-[0.04] tracking-tighter whitespace-nowrap">
          AIRBOTS
        </h2>
      </div>

      {/* Institutional Coordinates */}
      <div className="z-10 text-center flex flex-col items-center gap-4 px-4 max-w-3xl">
        <div className="flex items-center gap-3 bg-[#132225] px-4 py-2 rounded-full border border-[#8bd7d2]/20">
          <span className="w-2 h-2 rounded-full bg-[#ff8d51]" />
          <span className="font-mono text-xs text-[#8bd7d2] font-semibold uppercase tracking-wider">
            AIRBOTS • VNRVJIET COMPETITIVE ROBOTICS
          </span>
        </div>

        <div className="flex flex-col items-center gap-1.5 font-mono text-xs">
          <p className="text-[11px] tracking-[0.2em] text-[#fff0c6]/80 uppercase">
            HARDWARE FOUNDRY B-321 • VNRVJIET CAMPUS • HYDERABAD
          </p>
          <p className="text-[10px] tracking-[0.25em] text-[#8bd7d2]/70 uppercase">
            17.5385° N, 78.3860° E • DEPT. OF ELECTRONICS & INSTRUMENTATION ENGINEERING
          </p>
          <p className="text-[9px] tracking-[0.25em] text-[#ff8d51] uppercase mt-1 font-semibold">
            EST. 2023 • 27 NATIONAL TOURNAMENT AWARDS • COMBAT ROBOTICS & DRONES
          </p>
        </div>

        {/* Legal & Compliance */}
        <div className="mt-6 pt-6 border-t border-[#8bd7d2]/15 w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] font-mono text-[#fff0c6]/50 tracking-wider">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} AIRBOTS VNRVJIET. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/legal" className="text-[#8bd7d2] hover:text-[#fff0c6] transition-colors underline underline-offset-4">
              CLUB CHARTER & SAFETY
            </Link>
            <Link href="/cadre-intake" className="text-[#ff8d51] hover:text-white transition-colors underline underline-offset-4 font-semibold">
              JOIN CLUB
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
