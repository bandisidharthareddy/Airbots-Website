"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useHud } from "@/components/context/HudContext";

interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "HOME", href: "/", sectionId: "hero-scene" },
  { label: "ROBOTS", href: "/arsenal", sectionId: "portals" },
  { label: "TELEMETRY", href: "/telemetry", sectionId: "telemetry-section" },
  { label: "TOURNAMENTS", href: "/arena", sectionId: "arena-section" },
  { label: "CADRE", href: "/#cadre", sectionId: "cadre" },
  { label: "INTAKE", href: "/cadre-intake", sectionId: "intake-section" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isRail, setIsRail] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [activeSection, setActiveSection] = useState("HOME");
  const pathname = usePathname();
  const { isHudVisible } = useHud();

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

  // Viewport resize and hero boundary scroll tracking
  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkViewport();

    const handleScroll = () => {
      // Trigger condition based on actual hero boundary
      const hero = document.getElementById("hero-scene");
      if (hero) {
        const rect = hero.getBoundingClientRect();
        // The 500vh hero sticky viewport unpins when rect.bottom <= window.innerHeight
        // Transition into the left rail right as the hero completes
        const pastHero = rect.bottom <= window.innerHeight + 80;
        setIsRail(pastHero);
      } else {
        // On secondary routes with no hero, transition smoothly on scroll
        setIsRail(window.scrollY > 90);
      }

      // Active section detection on the homepage
      if (pathname === "/") {
        const scrollBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 80;

        if (scrollBottom) {
          setActiveSection("INTAKE");
          return;
        }

        const triggerLine = window.innerHeight * 0.42;
        let current = "HOME";

        for (const item of NAV_ITEMS) {
          if (item.sectionId) {
            const el = document.getElementById(item.sectionId);
            if (el) {
              const rect = el.getBoundingClientRect();
              if (rect.top <= triggerLine && rect.bottom >= triggerLine) {
                current = item.label;
                break;
              }
            }
          }
        }
        setActiveSection(current);
      }
    };

    window.addEventListener("resize", checkViewport, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("resize", checkViewport);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  // Route-based active fallback for dedicated pages
  const getIsActive = (item: NavItem) => {
    if (pathname === "/") {
      return activeSection === item.label;
    }
    if (item.href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(item.href);
  };

  // Smooth scroll handler for anchor links when already on homepage
  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    if (pathname === "/") {
      if (item.label === "HOME") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (item.label === "CADRE") {
        e.preventDefault();
        const el = document.getElementById("cadre");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      {/* =====================================================================
          DESKTOP FLOATING NAVIGATION INTERFACE (>= 1024px)
          State 1: Floating top capsule over hero
          State 2: Transitioned vertical floating rail on left edge after hero
          Zero conventional full-width headers or background strips
          ===================================================================== */}
      <AnimatePresence>
        {isDesktop && (
          <header
            data-testid="floating-nav-desktop"
            style={{
              top: isRail ? "50vh" : "24px",
              left: isRail ? "24px" : "50vw",
              transform: isRail ? "translate(0, -50%)" : "translate(-50%, 0)",
              transition: "top 0.45s cubic-bezier(0.16, 1, 0.3, 1), left 0.45s cubic-bezier(0.16, 1, 0.3, 1), transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease",
            }}
            className={`fixed z-50 select-none ${
              isHudVisible ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
            }`}
          >
            <div
              style={{
                transition: "width 0.45s cubic-bezier(0.16, 1, 0.3, 1), padding 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-radius 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              className={`flex items-center border bg-[#0c0f12]/85 backdrop-blur-md shadow-[0_16px_40px_rgba(0,0,0,0.65)] ${
                isRail
                  ? "flex-col p-2.5 gap-2 rounded-2xl border-[#2c3238] w-[132px]"
                  : "flex-row px-3.5 py-1.5 gap-3 rounded-full border-[#22262a]"
              }`}
            >
              {/* Brand Anchor Monogram */}
              <Link
                href="/"
                onClick={(e) => {
                  if (pathname === "/") {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className={`group flex items-center transition-all ${
                  isRail ? "flex-col gap-1 py-1 w-full text-center" : "gap-2.5 pr-1"
                }`}
                aria-label="AIRBOTS Home"
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#131619] border border-[#22262a] group-hover:border-[#e05638] transition-colors flex-shrink-0">
                  <span className="font-mono text-xs font-bold text-[#e05638]">
                    ▲
                  </span>
                </div>
                {!isRail ? (
                  <div className="flex flex-col">
                    <span className="font-heading font-black text-sm text-[#f0f2f5] tracking-tight leading-none group-hover:text-white transition-colors">
                      AIRBOTS
                    </span>
                    <span className="font-mono text-[8px] text-[#9ca3af] tracking-[0.2em] uppercase mt-0.5">
                      B-321
                    </span>
                  </div>
                ) : (
                  <span className="font-heading font-black text-[11px] text-[#f0f2f5] tracking-wider leading-none mt-0.5 group-hover:text-[#e05638] transition-colors">
                    AIRBOTS
                  </span>
                )}
              </Link>

              {/* Subtle Hairline Divider */}
              <div
                className={`bg-[#22262a] flex-shrink-0 ${
                  isRail ? "w-10 h-[1px] my-0.5" : "w-[1px] h-4 mx-0.5"
                }`}
              />

              {/* Navigation Items (Row in Hero, Column in Rail) */}
              <nav
                className={`flex ${
                  isRail ? "flex-col gap-1 w-full" : "flex-row items-center gap-1"
                }`}
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = getIsActive(item);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      className={`font-mono text-[10px] tracking-[0.14em] uppercase transition-all rounded-lg flex items-center ${
                        isRail
                          ? "px-2.5 py-1.5 w-full justify-between"
                          : "px-3 py-1.5 rounded-full"
                      } ${
                        isActive
                          ? "text-[#f0f2f5] bg-white/[0.08] border border-[#3b424a] font-semibold shadow-sm"
                          : "text-[#9ca3af] hover:text-[#f0f2f5] hover:bg-white/[0.04] border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#e05638] shadow-[0_0_8px_rgba(224,86,56,0.6)] flex-shrink-0" />
                        )}
                        <span className="truncate">{item.label}</span>
                      </div>
                    </Link>
                  );
                })}
              </nav>

              {/* Subtle Hairline Divider */}
              <div
                className={`bg-[#22262a] flex-shrink-0 ${
                  isRail ? "w-10 h-[1px] my-0.5" : "w-[1px] h-4 mx-0.5"
                }`}
              />

              {/* Action / Member Portal CTA */}
              <Link
                href="/profile"
                className={`font-mono text-[10px] font-semibold tracking-wider transition-all rounded-full flex items-center justify-center ${
                  isRail
                    ? "w-full py-1.5 px-2 bg-[#131619] hover:bg-[#181c20] text-[#f0f2f5] border border-[#2c3238] hover:border-[#e05638]"
                    : "px-3.5 py-1.5 bg-[#131619] hover:bg-[#181c20] text-[#f0f2f5] border border-[#2c3238] hover:border-[#e05638]"
                }`}
                aria-label="Access Member Portal"
              >
                <span>{isRail ? "PORTAL" : "PORTAL"}</span>
                <span className="ml-1 text-[#e05638]">→</span>
              </Link>
            </div>
          </header>
        )}
      </AnimatePresence>

      {/* =====================================================================
          MOBILE FLOATING NAVIGATION INTERFACE (< 1024px)
          Compact floating pill control over hero and page
          Does NOT squish navigation into an unreadable vertical rail
          ===================================================================== */}
      {!isDesktop && (
        <header
          data-testid="floating-nav-mobile"
          className={`fixed top-4 left-4 right-4 z-50 select-none transition-all duration-300 ${
            isHudVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <div className="w-full max-w-md mx-auto flex items-center justify-between px-3.5 py-2 rounded-full bg-[#0c0f12]/90 backdrop-blur-md border border-[#22262a] shadow-[0_8px_32px_rgba(0,0,0,0.65)]">
            {/* Mobile Brand Monogram */}
            <Link
              href="/"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="flex items-center gap-2.5"
            >
              <div className="w-7 h-7 rounded-md flex items-center justify-center bg-[#131619] border border-[#22262a]">
                <span className="font-mono text-[10px] font-bold text-[#e05638]">
                  ▲
                </span>
              </div>
              <span className="font-heading font-black text-base text-[#f0f2f5] tracking-tight">
                AIRBOTS
              </span>
            </Link>

            {/* Mobile Actions: Portal Pill + Toggle Button */}
            <div className="flex items-center gap-2">
              <Link
                href="/profile"
                className="font-mono text-[10px] font-semibold text-[#f0f2f5] px-2.5 py-1 rounded-full bg-[#131619] border border-[#22262a] flex items-center gap-1"
              >
                <span>PORTAL</span>
                <span className="text-[#e05638]">→</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-8 h-8 flex flex-col items-center justify-center gap-1 bg-[#131619] border border-[#22262a] text-[#f0f2f5] rounded-full transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                <span
                  className={`w-4 h-[1.5px] bg-current transition-transform duration-200 ${
                    mobileMenuOpen ? "rotate-45 translate-y-[3.5px]" : ""
                  }`}
                />
                <span
                  className={`w-4 h-[1.5px] bg-current transition-opacity duration-200 ${
                    mobileMenuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`w-4 h-[1.5px] bg-current transition-transform duration-200 ${
                    mobileMenuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </header>
      )}

      {/* =====================================================================
          MOBILE DRAWER SLIDE-OVER OVERLAY
          ===================================================================== */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm lg:hidden"
            />

            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="fixed inset-y-0 right-0 z-50 w-full sm:w-80 bg-[#111417] border-l border-[#22262a] flex flex-col justify-between pt-6 pb-8 px-6 lg:hidden shadow-2xl"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between pb-4 border-b border-[#22262a]">
                  <span className="font-mono text-[10px] text-[#9ca3af] tracking-[0.2em] uppercase">
                    NAVIGATION MENU
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-8 h-8 rounded-md bg-[#0b0d0e] border border-[#22262a] text-[#9ca3af] hover:text-[#f0f2f5] flex items-center justify-center text-sm font-mono"
                    aria-label="Close menu"
                  >
                    ✕
                  </button>
                </div>

                <nav className="flex flex-col">
                  {NAV_ITEMS.map((item) => {
                    const isActive = getIsActive(item);
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={(e) => {
                          setMobileMenuOpen(false);
                          handleNavClick(e, item);
                        }}
                        className={`font-mono text-xs tracking-wider uppercase flex items-center justify-between py-3.5 border-b border-[#22262a] transition-colors ${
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
                <p className="font-mono text-[9px] text-[#9ca3af] text-center tracking-widest uppercase">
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
