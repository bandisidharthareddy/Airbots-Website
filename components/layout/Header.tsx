"use client";

import React, { useState, useEffect } from "react";
import { Link } from "next-view-transitions";
import Image from "next/image";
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
  { label: "ROBOTS", href: "/arsenal" },
  { label: "TELEMETRY", href: "/telemetry" },
  { label: "TOURNAMENTS", href: "/arena" },
  { label: "REGISTER", href: "/register" },
  { label: "CADRE", href: "/#cadre", sectionId: "cadre" },
  { label: "INTAKE", href: "/cadre-intake" },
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

  // Reserve left gutter for desktop vertical rail so it never overlaps page content
  useEffect(() => {
    if (isDesktop && isRail) {
      document.body.classList.add("airbots-rail-active");
    } else {
      document.body.classList.remove("airbots-rail-active");
    }
    return () => {
      document.body.classList.remove("airbots-rail-active");
    };
  }, [isDesktop, isRail]);

  // Viewport resize and hero boundary scroll tracking
  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkViewport();

    let isTicking = false;

    const updateScrollMetrics = () => {
      const hero = document.getElementById("hero-scene");
      if (hero) {
        const rect = hero.getBoundingClientRect();
        // Hysteresis threshold to prevent edge jitter
        setIsRail((prev) => {
          if (prev) {
            return rect.bottom <= window.innerHeight + 130;
          } else {
            return rect.bottom <= window.innerHeight + 60;
          }
        });
      } else {
        setIsRail(window.scrollY > 90);
      }

      // Active section detection on the homepage
      if (pathname === "/") {
        const cadreEl = document.getElementById("cadre");
        if (cadreEl) {
          const rect = cadreEl.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.5) {
            setActiveSection("CADRE");
            return;
          }
        }
        setActiveSection("HOME");
      }
    };

    const handleScroll = () => {
      if (!isTicking) {
        window.requestAnimationFrame(() => {
          updateScrollMetrics();
          isTicking = false;
        });
        isTicking = true;
      }
    };

    window.addEventListener("resize", checkViewport, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScrollMetrics();

    return () => {
      window.removeEventListener("resize", checkViewport);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  // Route-based active indicator for dedicated pages
  const getIsActive = (item: NavItem) => {
    if (pathname === "/") {
      return activeSection === item.label;
    }
    if (item.href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(item.href);
  };

  // Close mobile drawer on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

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
          DESKTOP FLOATING & MORPHING NAVIGATION INTERFACE (>= 1024px)
          State 1: Floating top capsule centered over hero (width ~770px)
          State 2: Fluid spring transition to left vertical rail (width 136px)
          Zero layout popping — GPU-accelerated spring interpolation with crossfade
          ===================================================================== */}
      <AnimatePresence>
        {isDesktop && (
          <motion.header
            data-testid="floating-nav-desktop"
            style={{ viewTransitionName: "airbots-header" }}
            initial={false}
            animate={{
              top: isRail ? "50vh" : "24px",
              left: isRail ? "24px" : "50vw",
              x: isRail ? 0 : "-50%",
              y: isRail ? "-50%" : 0,
              width: isRail ? 136 : 900,
              height: isRail ? 388 : 46,
              borderRadius: isRail ? 16 : 9999,
            }}
            transition={{
              type: "spring",
              stiffness: 240,
              damping: 26,
              mass: 0.8,
            }}
            className={`fixed z-50 select-none overflow-hidden airbots-glass-dock border border-[#2c3238] shadow-[0_16px_40px_rgba(0,0,0,0.65)] ${
              isHudVisible ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            {/* -------------------------------------------------------------
                HORIZONTAL PILL LAYOUT (Hero State)
                ------------------------------------------------------------- */}
            <div
              className={`absolute inset-0 flex items-center px-3.5 py-1.5 gap-3 transition-opacity duration-200 ${
                isRail ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
              }`}
            >
              {/* Brand Monogram */}
              <Link
                href="/"
                onClick={(e) => {
                  if (pathname === "/") {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className="group flex items-center gap-2.5 pr-1 flex-shrink-0"
                aria-label="AIRBOTS Home"
              >
                <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-[#131619] border border-[#22262a] group-hover:border-[#e05638] transition-colors flex-shrink-0 relative shadow-sm">
                  <Image
                    src="/images/airbots-logo-circle.png"
                    alt="AIRBOTS Logo"
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-heading font-black text-sm text-[#f0f2f5] tracking-tight leading-none group-hover:text-white transition-colors">
                    AIRBOTS
                  </span>
                  <span className="font-mono text-[8px] text-[#9ca3af] tracking-[0.16em] uppercase mt-0.5">
                    VNRVJIET ROBOTICS
                  </span>
                </div>
              </Link>

              {/* Hairline Divider */}
              <div className="bg-[#22262a] w-[1px] h-4 mx-0.5 flex-shrink-0" />

              {/* Navigation Items (Row) */}
              <nav className="flex flex-row items-center gap-1 flex-shrink-0">
                {NAV_ITEMS.map((item) => {
                  const isActive = getIsActive(item);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      className={`font-mono text-[10px] tracking-[0.14em] uppercase transition-all rounded-full px-3 py-1.5 flex items-center gap-1.5 ${
                        isActive
                          ? "text-[#f0f2f5] bg-white/[0.08] border border-[#3b424a] font-semibold shadow-sm"
                          : "text-[#9ca3af] hover:text-[#f0f2f5] hover:bg-white/[0.04] border border-transparent"
                      }`}
                    >
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#e05638] shadow-[0_0_8px_rgba(224,86,56,0.6)] flex-shrink-0" />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Hairline Divider */}
              <div className="bg-[#22262a] w-[1px] h-4 mx-0.5 flex-shrink-0" />

              {/* Member Portal CTA */}
              <Link
                href="/portal"
                className="font-mono text-[10px] font-semibold tracking-wider transition-all rounded-full px-3.5 py-1.5 bg-[#131619] hover:bg-[#181c20] text-[#f0f2f5] border border-[#2c3238] hover:border-[#e05638] flex items-center flex-shrink-0"
                aria-label="Access Member Portal"
              >
                <span>PORTAL</span>
                <span className="ml-1 text-[#e05638]">→</span>
              </Link>
            </div>

            {/* -------------------------------------------------------------
                VERTICAL RAIL LAYOUT (Post-Hero State)
                ------------------------------------------------------------- */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-between p-2.5 gap-1.5 transition-opacity duration-200 ${
                isRail ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
              }`}
            >
              {/* Brand Monogram */}
              <Link
                href="/"
                onClick={(e) => {
                  if (pathname === "/") {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className="group flex flex-col items-center gap-1 py-1 w-full text-center"
                aria-label="AIRBOTS Home"
              >
                <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-[#131619] border border-[#22262a] group-hover:border-[#e05638] transition-colors relative shadow-sm">
                  <Image
                    src="/images/airbots-logo-circle.png"
                    alt="AIRBOTS Logo"
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-heading font-black text-[10px] text-[#f0f2f5] tracking-wider leading-none group-hover:text-[#e05638] transition-colors">
                  AIRBOTS
                </span>
              </Link>

              {/* Hairline Divider */}
              <div className="bg-[#22262a] w-10 h-[1px] flex-shrink-0" />

              {/* Navigation Items (Column) */}
              <nav className="flex flex-col gap-1 w-full">
                {NAV_ITEMS.map((item) => {
                  const isActive = getIsActive(item);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      className={`font-mono text-[9px] tracking-[0.12em] uppercase transition-all rounded-md px-2 py-1 w-full flex items-center justify-between ${
                        isActive
                          ? "text-[#f0f2f5] bg-white/[0.08] border border-[#3b424a] font-semibold"
                          : "text-[#9ca3af] hover:text-[#f0f2f5] hover:bg-white/[0.04] border border-transparent"
                      }`}
                    >
                      <span className="truncate">{item.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#e05638] shadow-[0_0_8px_rgba(224,86,56,0.6)] flex-shrink-0" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Hairline Divider */}
              <div className="bg-[#22262a] w-10 h-[1px] flex-shrink-0" />

              {/* Member Portal CTA */}
              <Link
                href="/portal"
                className="w-full py-1 px-1.5 bg-[#131619] hover:bg-[#181c20] text-[#f0f2f5] border border-[#2c3238] hover:border-[#e05638] font-mono text-[9px] font-semibold tracking-wider rounded-md text-center flex items-center justify-center gap-1"
                aria-label="Access Member Portal"
              >
                <span>PORTAL</span>
                <span className="text-[#e05638]">→</span>
              </Link>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* =====================================================================
          MOBILE FLOATING NAVIGATION INTERFACE (< 1024px)
          Compact floating pill control over hero and page
          ===================================================================== */}
      {!isDesktop && (
        <header
          data-testid="floating-nav-mobile"
          style={{ viewTransitionName: "airbots-header" }}
          className={`fixed top-4 left-4 right-4 z-50 select-none transition-all duration-300 ${
            isHudVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <div className="w-full max-w-md mx-auto flex items-center justify-between px-3.5 py-2 rounded-full airbots-glass-dock border border-[#22262a] shadow-[0_8px_32px_rgba(0,0,0,0.65)]">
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
              <div className="w-7 h-7 rounded-full overflow-hidden flex items-center justify-center bg-[#131619] border border-[#22262a] relative">
                <Image
                  src="/images/airbots-logo-circle.png"
                  alt="AIRBOTS Logo"
                  width={28}
                  height={28}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-heading font-black text-base text-[#f0f2f5] tracking-tight">
                AIRBOTS
              </span>
            </Link>

            {/* Mobile Active Section Tag */}
            <span className="font-mono text-[10px] text-[#e05638] tracking-widest uppercase font-semibold">
              {activeSection}
            </span>

            {/* Drawer Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex items-center justify-center w-8 h-8 rounded-full bg-[#131619] border border-[#22262a] text-[#f0f2f5] hover:border-[#e05638] transition-colors"
              aria-label="Toggle navigation drawer"
            >
              <span className="text-sm font-mono">{mobileMenuOpen ? "✕" : "☰"}</span>
            </button>
          </div>

          {/* Mobile Drawer Overlay */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="mt-2 w-full max-w-md mx-auto rounded-2xl airbots-glass-panel border border-[#2c3238] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex flex-col gap-2"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = getIsActive(item);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={(e) => {
                        handleNavClick(e, item);
                        setMobileMenuOpen(false);
                      }}
                      className={`font-mono text-xs tracking-wider uppercase py-2.5 px-3 rounded-lg flex items-center justify-between ${
                        isActive
                          ? "bg-white/[0.08] text-[#f0f2f5] font-semibold border border-[#3b424a]"
                          : "text-[#9ca3af] hover:text-[#f0f2f5] hover:bg-white/[0.04]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-[#e05638]" />
                      )}
                    </Link>
                  );
                })}

                <div className="border-t border-[#22262a] my-1" />

                <Link
                  href="/portal"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-mono text-xs font-semibold tracking-wider text-center py-2.5 bg-[#e05638] hover:bg-[#ff6432] text-white rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>MEMBER ACCESS PORTAL</span>
                  <span>→</span>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      )}
    </>
  );
}
