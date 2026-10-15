"use client";

import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { CloudShader } from "@/components/ui/cloud-shader";

// Explicit ordered manifest of the 10 sequential robot animation frames
const ROBOT_FRAME_MANIFEST = [
  "/assets/robot-sequence/frame_001.png",
  "/assets/robot-sequence/frame_002.png",
  "/assets/robot-sequence/frame_003.png",
  "/assets/robot-sequence/frame_004.png",
  "/assets/robot-sequence/frame_005.png",
  "/assets/robot-sequence/frame_006.png",
  "/assets/robot-sequence/frame_007.png",
  "/assets/robot-sequence/frame_008.png",
  "/assets/robot-sequence/frame_009.png",
  "/assets/robot-sequence/frame_010.png",
];

export default function CinematicRobotHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const robotLayerRef = useRef<HTMLDivElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const fgParallaxRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentRenderedIndexRef = useRef<number>(-1);
  const targetIndexRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);

  // Discrete state only updated when necessary to eliminate React re-render lag
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Mouse coords stored in refs to avoid 60fps React state re-rendering
  const mouseCoordsRef = useRef({ x: 0, y: 0 });

  // Reduced motion media query detection
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Responsive Canvas Drawing Engine (High Performance, zero allocation per frame)
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let img: HTMLImageElement | null | undefined = imagesRef.current[index];
    let isTargetLoaded = true;
    if (!img || !img.complete || img.naturalWidth === 0) {
      isTargetLoaded = false;
      img = imagesRef.current.find((i) => i && i.complete && i.naturalWidth > 0) || null;
    }

    if (!img) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayWidth = canvas.clientWidth;
    const displayHeight = canvas.clientHeight;

    if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, displayWidth, displayHeight);

    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    const imgAspect = imgWidth / imgHeight;
    const canvasAspect = displayWidth / displayHeight;

    let drawWidth = displayWidth;
    let drawHeight = displayHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasAspect > imgAspect) {
      drawWidth = displayWidth;
      drawHeight = displayWidth / imgAspect;
      offsetY = (displayHeight - drawHeight) * 0.45;
    } else {
      drawHeight = displayHeight;
      drawWidth = displayHeight * imgAspect;
      offsetX = (displayWidth - drawWidth) * 0.5;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    ctx.restore();

    if (isTargetLoaded) {
      currentRenderedIndexRef.current = index;
    }
  }, []);

  // Preload and decode all 10 sequential image frames
  useEffect(() => {
    if (typeof window === "undefined") return;

    let mounted = true;
    const frameCount = ROBOT_FRAME_MANIFEST.length;
    const imgs: HTMLImageElement[] = new Array(frameCount);

    ROBOT_FRAME_MANIFEST.forEach((src, idx) => {
      const img = new Image();
      img.src = src;

      const onImageReady = () => {
        if (!mounted) return;
        if (idx === targetIndexRef.current || (idx === 0 && currentRenderedIndexRef.current === -1)) {
          drawFrame(targetIndexRef.current);
        }
      };

      if (typeof img.decode === "function") {
        img.decode()
          .then(onImageReady)
          .catch(() => {
            if (img.complete && img.naturalWidth > 0) onImageReady();
          });
      } else {
        if (img.complete && img.naturalWidth > 0) {
          onImageReady();
        } else {
          img.onload = onImageReady;
        }
      }

      imgs[idx] = img;
    });

    imagesRef.current = imgs;

    return () => {
      mounted = false;
    };
  }, [drawFrame]);

  // Window Resize handling
  useEffect(() => {
    const handleResize = () => {
      if (currentRenderedIndexRef.current >= 0) {
        drawFrame(currentRenderedIndexRef.current);
      }
    };
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  // High-performance continuous scroll scrubbing logic
  // Decoupled from React virtual DOM renders: updates canvas directly via RAF
  useEffect(() => {
    let lastReportedProgress = -1;
    let lastReportedFrame = -1;

    const updateScrollScrub = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;

      if (totalScrollable <= 0) return;

      // Section boundary progress clamped to [0, 1]
      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollable));

      // Calculate camera transform smoothly
      // Camera moves into open space on left; robot shifts to right third (0vw -> 16vw, scale 0.96 -> 1.04)
      // Rock-solid stable after progress 0.50 (NO random scale inflation on static frames!)
      let scale = 0.96;
      let xVw = 0;
      let yPx = 0;

      if (progress < 0.20) {
        scale = 0.96;
        xVw = 0;
        yPx = 0;
      } else if (progress < 0.50) {
        const t = (progress - 0.20) / 0.30;
        const ease = 0.5 - 0.5 * Math.cos(t * Math.PI);
        scale = 0.96 + ease * 0.08;
        xVw = ease * 16;
        yPx = -ease * 14;
      } else {
        // Held rock-solid and stable in final stance
        scale = 1.04;
        xVw = 16;
        yPx = -14;
      }

      // Direct DOM transform updates (GPU accelerated, bypasses React render tree)
      if (robotLayerRef.current) {
        robotLayerRef.current.style.transform = `translate3d(${xVw}vw, ${yPx}px, 0) scale(${scale})`;
      }
      if (bgParallaxRef.current) {
        bgParallaxRef.current.style.transform = `translate3d(${-progress * 20}px, ${progress * 15}px, 0)`;
      }
      if (fgParallaxRef.current) {
        fgParallaxRef.current.style.transform = `translate3d(${-progress * 35}px, ${-progress * 45}px, 0)`;
      }

      const frameCount = ROBOT_FRAME_MANIFEST.length;
      const targetIndex = Math.min(
        frameCount - 1,
        Math.floor(progress * frameCount)
      );
      targetIndexRef.current = targetIndex;

      if (targetIndex !== currentRenderedIndexRef.current) {
        drawFrame(targetIndex);
      }

      // Only update React state when frame or progress step changes significantly
      if (targetIndex !== lastReportedFrame) {
        lastReportedFrame = targetIndex;
        setActiveFrameIndex(targetIndex);
      }

      if (Math.abs(progress - lastReportedProgress) > 0.008) {
        lastReportedProgress = progress;
        setScrollProgress(progress);
      }
    };

    const onScroll = () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = requestAnimationFrame(updateScrollScrub);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScrollScrub();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [drawFrame]);

  // Subtle Mouse Parallax using direct DOM styling (Zero React Re-render)
  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let animId: number;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const updateMouse = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      mouseCoordsRef.current = { x: currentX, y: currentY };

      if (containerRef.current) {
        containerRef.current.style.setProperty("--m-x", `${(currentX * 10).toFixed(1)}px`);
        containerRef.current.style.setProperty("--m-y", `${(currentY * 8).toFixed(1)}px`);
      }
      animId = requestAnimationFrame(updateMouse);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    animId = requestAnimationFrame(updateMouse);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, [prefersReducedMotion]);

  // Cloud Curtain Density Curve (1.00 at start -> 0.00 by 0.36 for 100% text clarity)
  const cloudCurtainOpacity = useMemo(() => {
    if (scrollProgress < 0.16) return 1;
    if (scrollProgress < 0.36) {
      const t = (scrollProgress - 0.16) / 0.20;
      return Math.max(0, 1 - Math.sin((t * Math.PI) / 2));
    }
    return 0;
  }, [scrollProgress]);

  const cloudOpeningRadius = useMemo(() => {
    if (scrollProgress < 0.16) return 0;
    if (scrollProgress <= 0.36) {
      const t = (scrollProgress - 0.16) / 0.20;
      return t * 120;
    }
    return 120;
  }, [scrollProgress]);

  const cloudPartShift = useMemo(() => {
    if (scrollProgress < 0.16) return 0;
    return Math.min(60, ((scrollProgress - 0.16) / 0.20) * 60);
  }, [scrollProgress]);

  // Sustained Typographic Readability Hold (36% to 78%)
  let headlineOpacity = 0;
  let headlineY = 24;
  if (scrollProgress >= 0.26 && scrollProgress <= 0.86) {
    if (scrollProgress < 0.36) {
      const t = (scrollProgress - 0.26) / 0.10;
      headlineOpacity = t;
      headlineY = 24 * (1 - t);
    } else if (scrollProgress > 0.78) {
      const t = (scrollProgress - 0.78) / 0.08;
      headlineOpacity = Math.max(0, 1 - t);
      headlineY = -24 * t;
    } else {
      headlineOpacity = 1;
      headlineY = 0;
    }
  }

  // Release out at the end into Cadre
  const heroOverlayOpacity = scrollProgress > 0.86
    ? Math.max(0, 1 - (scrollProgress - 0.86) / 0.14)
    : 1;

  return (
    <div
      ref={containerRef}
      id="hero-scene"
      data-testid="hero-scene"
      data-active-frame={activeFrameIndex}
      data-scroll-progress={scrollProgress.toFixed(2)}
      className="relative w-full h-[380vh] select-none"
    >
      {/* =====================================================================
          CONTINUOUS HERO BACKGROUND SYSTEM (FIXED INSET-0 Z-0)
          Extends the final state of the robot and ambient factory depth
          seamlessly across the entire website and under Cadre!
          ===================================================================== */}
      <div
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#080e10]"
      >
        {/* Layer 1: Distant Steel Foundry Grid & Atmospheric Light Cones */}
        <div
          ref={bgParallaxRef}
          className="absolute inset-0 pointer-events-none will-change-transform"
        >
          <div className="absolute inset-0 bg-[#080e10]" />
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_35%_45%,rgba(255,107,0,0.28)_0%,rgba(180,20,30,0.14)_50%,transparent_75%)]" />
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_80%_30%,rgba(255,141,81,0.25)_0%,transparent_60%)]" />
          <div className="absolute inset-0 opacity-15 [background-image:linear-gradient(to_right,#8bd7d2_1px,transparent_1px),linear-gradient(to_bottom,#8bd7d2_1px,transparent_1px)] [background-size:56px_56px]" />
          <div className="absolute bottom-0 left-0 right-0 h-48 opacity-25 bg-[linear-gradient(to_top,#0c1618_0%,transparent_100%)]" />
        </div>

        {/* Layer 3: 10-Frame Sequential Robot Canvas */}
        {/* Settles in the right third on Frame 10, staying continuous across the entire site */}
        <div
          ref={robotLayerRef}
          className="absolute inset-0 w-full h-full pointer-events-none flex items-center justify-center will-change-transform"
        >
          <canvas
            ref={canvasRef}
            id="robot-scrub-canvas"
            data-testid="robot-scrub-canvas"
            data-active-frame={activeFrameIndex}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Ambient Dark Finishing Vignette */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,rgba(8,14,16,0.65)_72%,#080e10_100%)]" />
      </div>

      {/* =====================================================================
          STICKY FULL-VIEWPORT HERO INTERACTIVE OVERLAY
          Hosts the parting cloud curtain, typography, and bottom aperture bar
          ===================================================================== */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-between z-10 pointer-events-none">
        
        {/* Layer 4: Volumetric Cloud Curtain (Sleeping WebGL Shader when parted) */}
        {cloudCurtainOpacity > 0.005 && (
          <div
            id="cloud-curtain-layer"
            data-testid="cloud-curtain-layer"
            aria-hidden="true"
            style={{ opacity: cloudCurtainOpacity }}
            className="absolute inset-0 z-20 overflow-hidden pointer-events-none transition-opacity duration-300"
          >
            <div
              style={{
                WebkitMaskImage: `radial-gradient(ellipse 65% 55% at 50% 50%, transparent ${cloudOpeningRadius}%, black ${cloudOpeningRadius + 28}%)`,
                maskImage: `radial-gradient(ellipse 65% 55% at 50% 50%, transparent ${cloudOpeningRadius}%, black ${cloudOpeningRadius + 28}%)`,
              }}
              className="absolute inset-0 w-full h-full"
            >
              <div className="absolute inset-0 bg-[#0c1618]/94 bg-[radial-gradient(circle_at_50%_45%,rgba(19,34,37,0.85)_0%,rgba(12,22,24,0.96)_65%,#080e10_100%)]" />

              {/* Bilateral Cloud Banks */}
              <div
                style={{ transform: `translate3d(-${cloudPartShift}%, 0, 0)` }}
                className="absolute -top-[15%] -bottom-[15%] -left-[25%] w-[85%] bg-[radial-gradient(ellipse_at_35%_50%,rgba(25,38,42,0.95)_0%,rgba(19,34,37,0.7)_60%,transparent_85%)] blur-md"
              />
              <div
                style={{ transform: `translate3d(${cloudPartShift}%, 0, 0)` }}
                className="absolute -top-[15%] -bottom-[15%] -right-[25%] w-[85%] bg-[radial-gradient(ellipse_at_65%_50%,rgba(35,42,44,0.95)_0%,rgba(255,107,0,0.2)_50%,transparent_85%)] blur-md"
              />

              {/* High-Efficiency Cloud Shader (Paused when opacity <= 0.01) */}
              <div className="absolute inset-0 mix-blend-screen opacity-90">
                <CloudShader
                  count={3}
                  speed={0.65}
                  cloudColor="#ff8d51"
                  skyTopColor="#080e10"
                  skyBottomColor="#132225"
                  active={cloudCurtainOpacity > 0.01}
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        )}

        {/* Foreground Factory Silhouettes */}
        <div
          ref={fgParallaxRef}
          aria-hidden="true"
          style={{ opacity: heroOverlayOpacity }}
          className="absolute inset-0 pointer-events-none z-25 overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#060a0b]/90 to-transparent flex justify-between px-16">
            <div className="w-1.5 bg-[#8bd7d2]/25 h-16 border-r border-[#ff8d51]/40" />
            <div className="w-0.5 bg-[#8bd7d2]/20 h-10" />
            <div className="w-2 bg-[#8bd7d2]/25 h-20 border-l border-[#ff8d51]/40" />
          </div>
          <div className="absolute left-0 top-1/4 bottom-1/4 w-12 border-r border-[#8bd7d2]/15 bg-gradient-to-r from-[#080e10]/70 to-transparent" />
          <div className="absolute right-0 top-1/4 bottom-1/4 w-12 border-l border-[#8bd7d2]/15 bg-gradient-to-l from-[#080e10]/70 to-transparent" />
        </div>

        {/* Top Spacer for Floating Nav */}
        <div className="relative z-40 w-full pt-8 sm:pt-10 px-6 sm:px-12 pointer-events-none" />

        {/* Layer 7: Editorial Typography (Anchored in Left Negative Space) */}
        <div className="relative z-40 flex-1 flex flex-col justify-center pointer-events-none px-6 sm:px-12 md:px-20 lg:px-28">
          <div
            id="phase-c-title"
            data-testid="hero-headline"
            style={{
              opacity: headlineOpacity,
              transform: `translate3d(0, ${headlineY}px, 0)`,
              display: headlineOpacity > 0.01 ? "flex" : "none",
            }}
            className="flex flex-col items-start text-left max-w-xl lg:max-w-2xl"
          >
            {/* Magazine Masthead */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#121518]/90 border border-[#2c3238] font-mono text-[10px] sm:text-[11px] text-[#e05638] uppercase tracking-[0.22em] backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e05638]" />
                <span>AIRBOTS FOUNDRY · ROOM B-321 · VNRVJIET HYDERABAD</span>
              </div>
              <span className="font-mono text-[10px] text-[#9ca3af] tracking-[0.2em] uppercase hidden sm:inline">
                VOL. 04 · ISSUE 2026 // EST. 2023
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading font-black uppercase text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-tight leading-[0.88] drop-shadow-[0_12px_48px_rgba(0,0,0,0.95)]">
              WE BUILD<br />
              <span className="text-[#ff6432]">WHAT MOVES US.</span>
            </h1>

            {/* Supporting Statement */}
            <p className="font-sans text-sm sm:text-base md:text-lg text-[#f0f2f5]/85 mt-6 max-w-xl leading-relaxed font-normal tracking-wide drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
              Collegiate heavy combat robotics. Autonomous flight envelopes. 400Hz discrete state estimation. Engineered from bare metal in Room B-321.
            </p>
          </div>
        </div>

        {/* Bottom Anchor Bar: Aperture Stop + Actuator Button */}
        <div
          style={{ opacity: heroOverlayOpacity }}
          className="relative z-40 w-full pb-8 sm:pb-10 px-6 sm:px-12 md:px-20 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pointer-events-auto"
        >
          {/* Film-strip Progress Indicator */}
          <div className="flex flex-col gap-1.5 select-none">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-[#9ca3af]">
              <span className="text-[#e05638] font-semibold">APERTURE STOP</span>
              <span>//</span>
              <span>FRAME {String(activeFrameIndex + 1).padStart(2, "0")} OF 10</span>
              <span className="hidden sm:inline">· 100% SHIFTED RAW</span>
            </div>
            <div className="flex items-center gap-1.5">
              {ROBOT_FRAME_MANIFEST.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-sm transition-all duration-200 ${
                    idx === activeFrameIndex
                      ? "w-7 bg-[#e05638]"
                      : idx < activeFrameIndex
                      ? "w-3 bg-[#f0f2f5]/60"
                      : "w-3 bg-[#2c3238]"
                  }`}
                  title={`Frame ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              const cadre = document.getElementById("cadre");
              if (cadre) cadre.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-actuator font-mono text-xs tracking-wider"
          >
            <span>EXPLORE CADRE &amp; LAB</span>
            <span className="text-[#e05638]">↓</span>
          </button>
        </div>

      </div>
    </div>
  );
}
