"use client";

import React, { useState, useEffect } from "react";
import { Link } from "next-view-transitions";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useHud } from "@/components/context/HudContext";
import { ChevronDown, X, ArrowUpRight } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  description: string;
  badge?: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const PRIMARY_ITEMS = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
];

const MENU_GROUPS: NavGroup[] = [
  {
    title: "The Club",
    items: [
      {
        label: "About & Cadre",
        href: "/about",
        description: "Club mission, strategic pillars, faculty advisors, and student leadership roster.",
      },
      {
        label: "Cadre Intake",
        href: "/cadre-intake",
        description: "Recruitment cycles, candidate tasks, and application status.",
      },
    ],
  },
  {
    title: "Robotics & Systems",
    items: [
      {
        label: "Robots & Arsenal",
        href: "/arsenal",
        description: "Fleet hardware manifest, CAD blueprints, and technical specifications.",
      },
      {
        label: "Telemetry",
        href: "/telemetry",
        description: "Lab status, live diagnostics, and system error reference suite.",
      },
    ],
  },
  {
    title: "Competitions",
    items: [
      {
        label: "Tournaments & Arenas",
        href: "/arena",
        description: "27 national campaign records and Robo Arena 2.0 host tracks.",
      },
      {
        label: "Register (2027)",
        href: "/register",
        description: "Upcoming Jan–Mar 2027 competitions with urgent deadlines flagged in red.",
        badge: "NEW",
      },
    ],
  },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [isRail, setIsRail] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const pathname = usePathname();
  const { isHudVisible } = useHud();

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setExploreOpen(false);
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
        setIsRail((prev) => {
          if (prev) {
            return rect.bottom <= window.innerHeight + 80;
          }
          return rect.bottom <= window.innerHeight - 20;
        });
      } else {
        setIsRail(window.scrollY > 90);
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

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setExploreOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const activeLabel =
    pathname === "/"
      ? "HOME"
      : pathname.startsWith("/about")
      ? "ABOUT"
      : pathname.startsWith("/arsenal")
      ? "ROBOTS"
      : pathname.startsWith("/telemetry")
      ? "TELEMETRY"
      : pathname.startsWith("/arena")
      ? "ARENA"
      : pathname.startsWith("/register")
      ? "REGISTER"
      : pathname.startsWith("/cadre-intake")
      ? "INTAKE"
      : pathname.startsWith("/portal")
      ? "PORTAL"
      : "AIRBOTS";

  return (
    <>
      {/* =====================================================================
          DESKTOP CLUTTER-FREE FLOATING & MORPHING NAV (>= 1024px)
          State 1: Compact floating top capsule (HOME | ABOUT | EXPLORE ▾ | PORTAL →)
          State 2: Compact left vertical rail on scroll (never overlaps content)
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
              width: isRail ? 136 : 520,
              height: isRail ? 248 : 48,
              borderRadius: isRail ? 16 : 9999,
            }}
            transition={{
              type: "spring",
              stiffness: 240,
              damping: 26,
              mass: 0.8,
            }}
            className={`fixed z-50 select-none overflow-hidden airbots-glass-dock border border-[#050401]/25 shadow-[0_16px_40px_rgba(0,0,0,0.65)] ${
              isHudVisible ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            {/* HORIZONTAL PILL LAYOUT */}
            <div
              className={`absolute inset-0 flex items-center justify-between px-3.5 py-1.5 gap-2 transition-opacity duration-200 ${
                isRail ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
              }`}
            >
              <Link href="/" className="group flex items-center gap-2 pr-1 flex-shrink-0" aria-label="AIRBOTS Home">
                <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-[#E0DDD4] border border-[#050401]/20 group-hover:border-[#FC5130] transition-colors flex-shrink-0">
                  <Image
                    src="/images/airbots-logo-circle.png"
                    alt="AIRBOTS Logo"
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
                <span className="font-heading font-black text-sm text-[#050401] tracking-tight leading-none">
                  AIRBOTS
                </span>
              </Link>

              <div className="bg-[#22262a] w-[1px] h-4 flex-shrink-0" />

              <nav className="flex items-center gap-1 flex-shrink-0">
                {PRIMARY_ITEMS.map((item) => {
                  const active = isRouteActive(item.href);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={`font-mono text-[10px] tracking-[0.14em] uppercase transition-all rounded-full px-3 py-1.5 flex items-center gap-1.5 ${
                        active
                          ? "text-[#050401] bg-[#050401]/10 border border-[#050401]/40 font-semibold"
                          : "text-[#303036] hover:text-[#050401] hover:bg-[#050401]/5 border border-transparent"
                      }`}
                    >
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-[#FC5130]" />}
                      <span>{item.label}</span>
                    </Link>
                  );
                })}

                <button
                  onClick={() => setExploreOpen((prev) => !prev)}
                  className={`font-mono text-[10px] tracking-[0.14em] uppercase transition-all rounded-full px-3 py-1.5 flex items-center gap-1 ${
                    exploreOpen
                      ? "text-[#050401] bg-[#FC5130]/20 border border-[#FC5130]/60 font-semibold"
                      : "text-[#303036] hover:text-[#050401] hover:bg-[#050401]/5 border border-transparent"
                  }`}
                  aria-expanded={exploreOpen}
                  aria-label="Open descriptive navigation menu"
                >
                  <span>MENU</span>
                  <ChevronDown className={`w-3 h-3 transition-transform ${exploreOpen ? "rotate-180" : ""}`} />
                </button>
              </nav>

              <div className="bg-[#22262a] w-[1px] h-4 flex-shrink-0" />

              <motion.div
                whileTap={{ scale: 0.97 }}
                whileHover="hover"
                transition={{ type: "spring", stiffness: 450, damping: 32 }}
                className="flex-shrink-0"
              >
                <Link
                  href="/portal"
                  className="font-mono text-[10px] font-semibold tracking-wider transition-colors rounded-full px-3.5 py-1.5 bg-[#E0DDD4] hover:bg-[#D7D4CA] text-[#050401] border border-[#050401]/25 hover:border-[#FC5130] flex items-center"
                >
                  <span>PORTAL</span>
                  <motion.span
                    variants={{ hover: { x: 4 } }}
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    className="ml-1 text-[#FC5130] inline-block"
                  >
                    →
                  </motion.span>
                </Link>
              </motion.div>
            </div>

            {/* VERTICAL RAIL LAYOUT (Post-Hero) */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-between p-2.5 gap-1.5 transition-opacity duration-200 ${
                isRail ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
              }`}
            >
              <Link href="/" className="group flex flex-col items-center gap-1 py-1 w-full text-center">
                <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-[#E0DDD4] border border-[#050401]/20 group-hover:border-[#FC5130] transition-colors">
                  <Image
                    src="/images/airbots-logo-circle.png"
                    alt="AIRBOTS Logo"
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-heading font-black text-[10px] text-[#050401] tracking-wider leading-none">
                  AIRBOTS
                </span>
              </Link>

              <div className="bg-[#22262a] w-10 h-[1px]" />

              <nav className="flex flex-col gap-1 w-full">
                {PRIMARY_ITEMS.map((item) => {
                  const active = isRouteActive(item.href);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={`font-mono text-[9px] tracking-[0.12em] uppercase transition-all rounded-md px-2 py-1.5 w-full flex items-center justify-between ${
                        active
                          ? "text-[#050401] bg-[#050401]/10 border border-[#050401]/40 font-semibold"
                          : "text-[#303036] hover:text-[#050401] hover:bg-[#050401]/5 border border-transparent"
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-[#FC5130]" />}
                    </Link>
                  );
                })}

                <button
                  onClick={() => setExploreOpen((prev) => !prev)}
                  className={`font-mono text-[9px] tracking-[0.12em] uppercase transition-all rounded-md px-2 py-1.5 w-full flex items-center justify-between ${
                    exploreOpen
                      ? "text-[#050401] bg-[#FC5130]/20 border border-[#FC5130]/60 font-semibold"
                      : "text-[#303036] hover:text-[#050401] hover:bg-[#050401]/5 border border-transparent"
                  }`}
                >
                  <span>MENU</span>
                  <ChevronDown className={`w-3 h-3 transition-transform ${exploreOpen ? "-rotate-90" : ""}`} />
                </button>
              </nav>

              <div className="bg-[#22262a] w-10 h-[1px]" />

              <Link
                href="/portal"
                className="w-full py-1.5 px-1.5 bg-[#E0DDD4] hover:bg-[#D7D4CA] text-[#050401] border border-[#050401]/25 hover:border-[#FC5130] font-mono text-[9px] font-semibold tracking-wider rounded-md text-center flex items-center justify-center gap-1"
              >
                <span>PORTAL</span>
                <span className="text-[#FC5130]">→</span>
              </Link>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* =====================================================================
          HIDDEN DESCRIPTIVE MEGA-MENU OVERLAY (Desktop)
          Shows grouped categories and explains what every tab does
          ===================================================================== */}
      <AnimatePresence>
        {isDesktop && exploreOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExploreOpen(false)}
              className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: isRail ? 0 : -12, x: isRail ? -16 : 0, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
              exit={{ opacity: 0, y: isRail ? 0 : -12, x: isRail ? -16 : 0, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className={`fixed z-50 rounded-2xl airbots-glass-panel border border-[#050401]/25 shadow-[0_24px_64px_rgba(0,0,0,0.85)] p-6 w-[760px] max-w-[calc(100vw-200px)] ${
                isRail
                  ? "top-1/2 -translate-y-1/2 left-[176px]"
                  : "top-[84px] left-1/2 -translate-x-1/2"
              }`}
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#050401]/15">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.25em] text-[#8bd7d2] uppercase font-bold block">
                    NAVIGATION DIRECTORY
                  </span>
                  <h3 className="font-heading font-bold text-lg text-[#050401]">
                    Explore AIRBOTS
                  </h3>
                </div>
                <button
                  onClick={() => setExploreOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#050401]/5 hover:bg-[#050401]/12 border border-[#050401]/20 text-[#050401] flex items-center justify-center transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-5">
                {MENU_GROUPS.map((group) => (
                  <div key={group.title} className="flex flex-col gap-2.5">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#FC5130] font-bold">
                      {group.title}
                    </span>
                    {group.items.map((item) => {
                      const active = isRouteActive(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setExploreOpen(false)}
                          className={`group p-3 rounded-xl border transition-all ${
                            active
                              ? "bg-[#050401]/10 border-[#FC5130]/50"
                              : "bg-[#E0DDD4] border-[#050401]/15 hover:border-[#8bd7d2]/50 hover:bg-[#050401]/10"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-heading font-bold text-sm text-[#050401] group-hover:text-[#FC5130] transition-colors flex items-center gap-1.5">
                              {item.label}
                              {item.badge && (
                                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#FC5130]/20 text-[#FC5130] border border-[#FC5130]/40">
                                  {item.badge}
                                </span>
                              )}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#303036]/65 group-hover:text-[#FC5130] transition-colors flex-shrink-0" />
                          </div>
                          <p className="font-mono text-[10px] text-[#303036]/65 leading-relaxed">
                            {item.description}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* =====================================================================
          MOBILE FLOATING NAVIGATION (< 1024px)
          Shows grouped categories & descriptions in the slide-down drawer
          ===================================================================== */}
      {!isDesktop && (
        <header
          data-testid="floating-nav-mobile"
          style={{ viewTransitionName: "airbots-header" }}
          className={`fixed top-4 left-4 right-4 z-50 select-none transition-all duration-300 ${
            isHudVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <div className="w-full max-w-md mx-auto flex items-center justify-between px-3.5 py-2 rounded-full airbots-glass-dock border border-[#050401]/20 shadow-[0_8px_32px_rgba(0,0,0,0.65)]">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full overflow-hidden flex items-center justify-center bg-[#E0DDD4] border border-[#050401]/20">
                <Image
                  src="/images/airbots-logo-circle.png"
                  alt="AIRBOTS Logo"
                  width={28}
                  height={28}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-heading font-black text-base text-[#050401] tracking-tight">
                AIRBOTS
              </span>
            </Link>

            <span className="font-mono text-[10px] text-[#FC5130] tracking-widest uppercase font-semibold">
              {activeLabel}
            </span>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex items-center justify-center w-11 h-11 rounded-full bg-[#E0DDD4] border border-[#050401]/25 text-[#050401] hover:border-[#FC5130] transition-colors"
              aria-label="Toggle navigation drawer"
            >
              <span className="text-sm font-mono">{mobileMenuOpen ? "✕" : "☰"}</span>
            </button>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="mt-2 w-full max-w-md mx-auto max-h-[80vh] overflow-y-auto rounded-2xl airbots-glass-panel border border-[#050401]/25 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex flex-col gap-4"
              >
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-mono text-xs tracking-wider uppercase py-2 px-3 rounded-lg flex items-center justify-between ${
                    isRouteActive("/")
                      ? "bg-[#050401]/10 text-[#050401] font-semibold border border-[#050401]/40"
                      : "text-[#303036] hover:text-[#050401]"
                  }`}
                >
                  <span>HOME</span>
                  {isRouteActive("/") && <span className="w-2 h-2 rounded-full bg-[#FC5130]" />}
                </Link>

                {MENU_GROUPS.map((group) => (
                  <div key={group.title} className="flex flex-col gap-1.5">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#FC5130] font-bold px-2">
                      {group.title}
                    </span>
                    {group.items.map((item) => {
                      const active = isRouteActive(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`p-2.5 rounded-lg border transition-colors ${
                            active
                              ? "bg-[#050401]/10 border-[#FC5130]/50"
                              : "bg-[#E0DDD4] border-[#050401]/15"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-heading font-bold text-sm text-[#050401]">
                              {item.label}
                            </span>
                            {item.badge && (
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#FC5130]/20 text-[#FC5130]">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="font-mono text-[10px] text-[#303036]/60 mt-0.5">
                            {item.description}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                ))}

                <div className="border-t border-[#050401]/20 pt-2">
                  <Link
                    href="/portal"
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-mono text-xs font-semibold tracking-wider text-center py-2.5 bg-[#FC5130] hover:bg-[#e04224] text-[#EAE8E1] rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>MEMBER ACCESS PORTAL</span>
                    <span>→</span>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      )}
    </>
  );
}
