"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  const footerLinks = [
    { label: "HOME", href: "/" },
    { label: "ROBOTS", href: "/arsenal" },
    { label: "TELEMETRY", href: "/telemetry" },
    { label: "TOURNAMENTS", href: "/arena" },
    { label: "TEAM", href: "/#cadre" },
    { label: "INTAKE", href: "/cadre-intake" },
    { label: "PORTAL", href: "/profile" },
    { label: "LEGAL", href: "/legal" },
  ];

  return (
    <footer className="w-full bg-[#0b0d0e] pt-16 pb-12 flex flex-col items-center justify-center relative overflow-hidden border-t border-[#22262a] z-20 select-none">
      
      {/* Navigation Links: Clean Modern Badges */}
      <nav className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 z-10 text-center px-4 max-w-4xl">
        {footerLinks.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="px-3.5 py-1.5 rounded-lg bg-[#131619] hover:bg-[#1c2024] border border-[#22262a] hover:border-[#3b424a] font-mono text-[11px] tracking-[0.14em] uppercase text-[#9ca3af] hover:text-[#f0f2f5] transition-all flex items-center"
          >
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Architectural Typography Watermark */}
      <div className="w-full flex justify-center items-center pointer-events-none mb-8 select-none overflow-hidden">
        <h2 className="font-heading font-black text-[16vw] leading-none text-[#f0f2f5] opacity-[0.03] tracking-tighter whitespace-nowrap">
          AIRBOTS
        </h2>
      </div>

      {/* Institutional Coordinates */}
      <div className="z-10 text-center flex flex-col items-center gap-4 px-4 max-w-3xl">
        <div className="flex items-center gap-3 bg-[#131619] px-4 py-2 rounded-full border border-[#22262a]">
          <span className="w-2 h-2 rounded-full bg-[#e05638]" />
          <span className="font-mono text-xs text-[#f0f2f5] font-medium uppercase tracking-wider">
            AIRBOTS · VNRVJIET COMPETITIVE ROBOTICS
          </span>
        </div>

        <div className="flex flex-col items-center gap-1.5 font-mono text-xs">
          <p className="text-[11px] tracking-[0.18em] text-[#9ca3af] uppercase">
            HARDWARE FOUNDRY B-321 · VNRVJIET CAMPUS · HYDERABAD
          </p>
          <p className="text-[10px] tracking-[0.2em] text-[#6b7280] uppercase">
            17.5385° N, 78.3860° E · DEPT. OF ELECTRONICS & INSTRUMENTATION ENGINEERING
          </p>
          <p className="text-[10px] tracking-[0.2em] text-[#e05638] uppercase mt-1 font-medium">
            EST. 2023 · 27 NATIONAL TOURNAMENT AWARDS · COMBAT ROBOTICS & DRONES
          </p>
        </div>

        {/* Legal & Compliance */}
        <div className="mt-8 pt-6 border-t border-[#22262a] w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-[#6b7280] tracking-wider">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} AIRBOTS VNRVJIET. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/legal"
              className="text-[#9ca3af] hover:text-[#f0f2f5] transition-colors underline underline-offset-4"
            >
              CLUB CHARTER & SAFETY
            </Link>
            <Link
              href="/cadre-intake"
              className="text-[#e05638] hover:text-[#eb674b] transition-colors underline underline-offset-4 font-medium"
            >
              JOIN SQUAD
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
