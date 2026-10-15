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
    { label: "HOME", href: "/" },
    { label: "ROBOTS", href: "/arsenal" },
    { label: "TELEMETRY", href: "/telemetry" },
    { label: "TOURNAMENTS", href: "/arena" },
    { label: "CADRE", href: "/#cadre" },
    { label: "INTAKE", href: "/cadre-intake" },
    { label: "PORTAL", href: "/profile" },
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
        className={`fixed top-0 left-0 right-0 z-50 h-16 sm:h-20 px-4 sm:px-8 md:px-12 flex items-center justify-between bg-[#0b0d0e]/90 backdrop-blur-md border-b border-[#22262a] select-none transition-all duration-300 ease-out ${
          isHudVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        {/* Brand Anchor: Clean Engineering Identity */}
        <div className="flex items-center gap-3 sm:gap-6 flex-shrink-0">
          <Link href="/" className="group flex items-center gap-3">
            {/* Minimalist Geometric Monogram */}
            <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#131619] border border-[#22262a] flex-shrink-0 group-hover:border-[#e05638] transition-colors">
              <span className="font-mono text-xs font-bold text-[#e05638]">
                ▲
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-black text-xl sm:text-2xl text-[#f0f2f5] tracking-tight leading-none group-hover:text-white transition-colors">
                AIRBOTS
              </span>
              <span className="font-mono text-[9px] text-[#9ca3af] tracking-[0.2em] uppercase mt-1">
                ROOM B-321 · VNRVJIET
              </span>
            </div>
          </Link>
        </div>

        {/* Center Nav Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-4">
          <nav className="flex items-center gap-1 p-1 rounded-full bg-[#131619] border border-[#22262a]">
            {navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/#cadre"
                  ? false
                  : pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`font-mono text-[11px] tracking-[0.14em] px-3.5 py-1.5 rounded-full transition-all uppercase flex items-center gap-1.5 whitespace-nowrap ${
                    isActive
                      ? "text-[#f0f2f5] bg-[#22262a] font-semibold border border-[#3b424a]"
                      : "text-[#9ca3af] hover:text-[#f0f2f5] hover:bg-white/[0.04] border border-transparent"
                  }`}
                >
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#e05638]" />}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Actions: Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <Link
            href="/profile"
            className="clean-btn-primary !py-2 !px-4 sm:!px-5 text-xs font-mono font-semibold tracking-wider !hidden sm:!inline-flex"
            aria-label="Access Member Portal"
          >
            <span>MEMBER PORTAL</span>
            <span className="ml-1.5">→</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 bg-[#131619] border border-[#22262a] hover:border-[#3b424a] text-[#f0f2f5] rounded-lg transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            <span
              className={`w-5 h-[1.5px] bg-current transition-transform duration-200 ${
                mobileMenuOpen ? "rotate-45 translate-y-[4.5px]" : ""
              }`}
            />
            <span
              className={`w-5 h-[1.5px] bg-current transition-opacity duration-200 ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-5 h-[1.5px] bg-current transition-transform duration-200 ${
                mobileMenuOpen ? "-rotate-45 -translate-y-[4.5px]" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />

            {/* Architectural Slide-over Drawer */}
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed inset-y-0 right-0 z-50 w-full sm:w-80 bg-[#131619] border-l border-[#22262a] flex flex-col justify-between pt-6 pb-8 px-6 lg:hidden shadow-2xl"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between pb-4 border-b border-[#22262a]">
                  <span className="font-mono text-[10px] text-[#9ca3af] tracking-[0.2em] uppercase">
                    NAVIGATION
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-8 h-8 rounded-md bg-[#0b0d0e] border border-[#22262a] text-[#9ca3af] hover:text-[#f0f2f5] flex items-center justify-center text-sm font-mono"
                    aria-label="Close menu"
                  >
                    ✕
                  </button>
                </div>

                <nav className="flex flex-col">
                  {navLinks.map((item) => {
                    const isActive =
                      item.href === "/"
                        ? pathname === "/"
                        : item.href === "/#cadre"
                        ? false
                        : pathname === item.href;
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`font-mono text-sm tracking-wider uppercase flex items-center justify-between py-3.5 border-b border-[#22262a] transition-colors ${
                          isActive
                            ? "text-[#e05638] font-bold"
                            : "text-[#f0f2f5] hover:text-[#e05638]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#e05638]" />
                        )}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#22262a] flex flex-col gap-3">
                <Link
                  href="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="clean-btn-primary w-full text-center py-2.5 text-xs font-mono font-semibold"
                >
                  MEMBER PORTAL →
                </Link>
                <p className="font-mono text-[10px] text-[#9ca3af] text-center tracking-widest uppercase">
                  AIRBOTS · ROOM B-321 VNRVJIET
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
