"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useHud } from "@/components/context/HudContext";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { isHudVisible } = useHud();

  const navLinks = [
    { num: "01", label: "ROBOTS", href: "/arsenal" },
    { num: "02", label: "TELEMETRY", href: "/telemetry" },
    { num: "03", label: "COMPETITIONS", href: "/arena" },
    { num: "04", label: "TEAM", href: "/#cadre" },
    { num: "05", label: "JOIN US", href: "/cadre-intake" },
  ];

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 sm:h-20 px-4 sm:px-8 md:px-12 flex items-center justify-between clean-header select-none transition-all duration-300 ease-out ${
          isHudVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        {/* Brand Anchor: Clean Engineering Identity */}
        <div className="flex items-center gap-3 sm:gap-6 flex-shrink-0">
          <Link href="/" className="group flex items-center gap-3">
            {/* Minimalist Geometric Monogram */}
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#32a0a1]/15 border border-[#8bd7d2]/40 flex-shrink-0 group-hover:border-[#ff8d51] transition-colors">
              <span className="font-mono text-xs font-bold text-[#8bd7d2] group-hover:text-[#ff8d51] transition-colors">
                ▲
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-black text-xl sm:text-2xl md:text-3xl text-[#F8FAFC] tracking-tight leading-none group-hover:text-[#8bd7d2] transition-colors">
                AIRBOTS
              </span>
              <span className="font-mono text-[9px] text-[#fff0c6]/70 tracking-[0.2em] uppercase mt-1">
                ROOM B-321 • VNRVJIET
              </span>
            </div>
          </Link>
        </div>

        {/* Center Nav Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-8">
          <nav className="flex items-center gap-1.5 p-1 rounded-full bg-[#132225]/60 border border-[#8bd7d2]/15">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`font-mono text-[10px] xl:text-[11px] tracking-[0.18em] px-3.5 py-1.5 rounded-full transition-all uppercase flex items-center gap-2 whitespace-nowrap ${
                    isActive
                      ? "text-[#0c1618] bg-[#8bd7d2] font-bold shadow-sm"
                      : "text-[#F8FAFC]/75 hover:text-[#fff0c6] hover:bg-white/[0.06]"
                  }`}
                >
                  <span className={`text-[9px] font-mono ${isActive ? "text-[#0c1618]" : "text-[#ff8d51]"}`}>
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Clean Lab Status Badge */}
          <div className="hidden 2xl:flex items-center gap-2 px-3 py-1 rounded-full bg-[#132225] border border-[#8bd7d2]/20 flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#8bd7d2]" />
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#fff0c6] uppercase">
              LAB ACTIVE
            </span>
          </div>
        </div>

        {/* Right Actions: Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <Link
            href="/profile"
            className="clean-btn-primary !py-2 !px-4 sm:!px-5 text-xs font-mono font-bold tracking-wider"
          >
            <span>MEMBER PORTAL</span>
            <span className="ml-1.5">→</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 bg-[#132225] border border-[#8bd7d2]/30 text-[#fff0c6] hover:text-white transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            <span
              className={`w-5 h-[2px] bg-current transition-transform duration-200 ${
                mobileMenuOpen ? "rotate-45 translate-y-[5px]" : ""
              }`}
            />
            <span
              className={`w-5 h-[2px] bg-current transition-opacity duration-200 ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-5 h-[2px] bg-current transition-transform duration-200 ${
                mobileMenuOpen ? "-rotate-45 -translate-y-[5px]" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#0c1618]/98 backdrop-blur-xl flex flex-col justify-between pt-24 pb-8 px-6 lg:hidden"
          >
            <nav className="flex flex-col gap-3 my-auto">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="font-heading font-bold text-3xl text-[#F8FAFC] hover:text-[#ff8d51] transition-colors flex items-center justify-between py-3 border-b border-[#8bd7d2]/15"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#8bd7d2]">{item.num}</span>
                </Link>
              ))}
            </nav>

            <div className="pt-6 border-t border-[#8bd7d2]/15 flex flex-col gap-4">
              <Link
                href="/profile"
                className="clean-btn-primary w-full text-center py-3 text-xs"
              >
                MEMBER PORTAL →
              </Link>
              <p className="font-mono text-[10px] text-[#fff0c6]/60 text-center tracking-widest uppercase">
                AIRBOTS • ROOM B-321 VNRVJIET
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
