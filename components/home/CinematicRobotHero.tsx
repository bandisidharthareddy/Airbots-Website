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
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentRenderedIndexRef = useRef<number>(-1);
  const targetIndexRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);

  // Reactive state for UI overlays & scroll position
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [missingFrames, setMissingFrames] = useState<string[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Reduced motion media query detection
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Subtle mouse-position parallax (desktop only, gentle lerp)
  useEffect(() => {
    if (typeof window === "undefined") return;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let animId: number;

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize from -1 to 1 relative to viewport center
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const updateMouseLoop = () => {
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;
      setMousePos({ x: currentX, y: currentY });
      animId = requestAnimationFrame(updateMouseLoop);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    animId = requestAnimationFrame(updateMouseLoop);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Responsive Canvas Drawing Engine
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Pick target frame or closest available valid frame
    let img: HTMLImageElement | null | undefined = imagesRef.current[index];
    let isTargetLoaded = true;
    if (!img || !img.complete || img.naturalWidth === 0) {
      isTargetLoaded = false;
      // Find closest loaded frame so canvas is never blank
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

    // Aspect-ratio cover calculations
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
    setActiveFrameIndex(index);
  }, []);

  // Preload and decode all sequential image frames in parallel
  useEffect(() => {
    if (typeof window === "undefined") return;

    let mounted = true;
    const frameCount = ROBOT_FRAME_MANIFEST.length;
    const imgs: HTMLImageElement[] = new Array(frameCount);

    let loadedCounter = 0;

    ROBOT_FRAME_MANIFEST.forEach((src, idx) => {
      const img = new Image();
      img.src = src;

      const onImageReady = () => {
        if (!mounted) return;
        loadedCounter++;
        setLoadedCount(loadedCounter);

        // If this image is the active scroll target or initial frame, draw immediately
        if (idx === targetIndexRef.current || (idx === 0 && currentRenderedIndexRef.current === -1)) {
          drawFrame(targetIndexRef.current);
        }
      };

      if (typeof img.decode === "function") {
        img.decode()
          .then(onImageReady)
          .catch(() => {
            if (img.complete && img.naturalWidth > 0) {
              onImageReady();
            }
          });
      } else {
        if (img.complete && img.naturalWidth > 0) {
          onImageReady();
        } else {
          img.onload = onImageReady;
        }
      }

      img.onerror = () => {
        console.error(`[AIRBOTS Cinema] Missing/failed frame asset: ${src}`);
        if (mounted) {
          setMissingFrames((prev) => Array.from(new Set([...prev, src])));
        }
      };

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
  useEffect(() => {
    const updateScrollScrub = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;

      if (totalScrollable <= 0) return;

      // Section boundary progress clamp(0, 1)
      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollable));

      setScrollProgress(progress);

      const frameCount = ROBOT_FRAME_MANIFEST.length;
      // Map normalized progress across all frames dynamically
      const targetIndex = Math.min(
        frameCount - 1,
        Math.floor(progress * frameCount)
      );
      targetIndexRef.current = targetIndex;

      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }

      rafIdRef.current = requestAnimationFrame(() => {
        if (targetIndex !== currentRenderedIndexRef.current) {
          drawFrame(targetIndex);
        }
      });
    };

    window.addEventListener("scroll", updateScrollScrub, { passive: true });
    updateScrollScrub(); // compute on initial mount

    return () => {
      window.removeEventListener("scroll", updateScrollScrub);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [drawFrame]);

  // =========================================================================
  // CINEMATIC CAMERA PATH & COMPOSITION MATH (THE PRIORITY)
  // =========================================================================
  // The camera pushes forward into the open, darker factory space on the LEFT,
  // shifting the robot smoothly toward the RIGHT THIRD of the viewport.
  //
  // Timeline:
  // 0.00 - 0.15: Robot starts relatively small (scale 0.88), centered/slight right (3vw),
  //              submerged in thick clouds.
  // 0.15 - 0.35: Camera pushes in forward into negative left space:
  //              Robot scale: 0.88 -> 1.10
  //              Robot X shift: 3vw -> 22vw (moves to right third)
  // 0.35 - 0.60: Held stable in right third (scale ~1.10, X ~22vw) while main headline holds on left!
  // 0.60 - 0.75: Subtle continuation (scale ~1.12, X ~24vw) during second headline.
  // 0.75 - 0.90: Subtle drift (scale ~1.14, X ~25vw) during final sequence.
  // 0.90 - 1.00: Fade out / release.

  const { robotScale, robotTranslateX, robotTranslateY } = useMemo(() => {
    let scale = 0.94;
    let xPercent = 0; // in vw (natural centered composition)
    let yPx = 0;

    if (scrollProgress < 0.18) {
      // Stage 1: Veil — established silhouette
      scale = 0.94;
      xPercent = 0;
      yPx = 0;
    } else if (scrollProgress < 0.38) {
      // Stage 2: Camera pushes forward, robot shifts subtly to right flank without clipping
      const t = (scrollProgress - 0.18) / 0.20;
      const ease = 0.5 - 0.5 * Math.cos(t * Math.PI);
      scale = 0.94 + ease * (1.04 - 0.94);
      xPercent = ease * 6; // subtle right third bias (6vw max)
      yPx = -ease * 12;
    } else if (scrollProgress < 0.74) {
      // Stage 3: Stable hold during main headline reading interval
      const t = (scrollProgress - 0.38) / 0.36;
      scale = 1.04 + t * 0.02;
      xPercent = 6 + t * 1;
      yPx = -12 - t * 4;
    } else {
      // Stage 4: Resolution & exit
      scale = 1.06;
      xPercent = 7;
      yPx = -16;
    }

    return {
      robotScale: scale,
      robotTranslateX: xPercent,
      robotTranslateY: yPx,
    };
  }, [scrollProgress]);

  // =========================================================================
  // MULTI-LAYER PARALLAX DEPTH MATH
  // =========================================================================
  // Background drifts slowly backward & slightly left (camera moving right into space)
  const bgParallaxX = -scrollProgress * 25 + mousePos.x * 6;
  const bgParallaxY = scrollProgress * 20 + mousePos.y * 6;

  // Robot canvas mouse parallax
  const robotMouseX = mousePos.x * 12;
  const robotMouseY = mousePos.y * 8;

  // Foreground machinery drifts faster counter-clockwise
  const fgParallaxX = -scrollProgress * 45 + mousePos.x * 18;
  const fgParallaxY = -scrollProgress * 65 + mousePos.y * 14;

  // =========================================================================
  // ATMOSPHERIC CLOUD CURTAIN & PARTING APERTURE
  // =========================================================================
  // 1. Cloud Curtain Density & Opacity Curve (Clean 0.00 by 0.36 for 100% text contrast)
  const cloudCurtainOpacity = useMemo(() => {
    if (scrollProgress < 0.18) return 1;
    if (scrollProgress < 0.36) {
      const t = (scrollProgress - 0.18) / 0.18;
      return Math.max(0, 1 - Math.sin((t * Math.PI) / 2));
    }
    return 0; // Fully transparent from 0.36 onwards
  }, [scrollProgress]);

  // 2. Cloud Parting Aperture (Radial mask radius from center outward)
  const cloudOpeningRadius = useMemo(() => {
    if (scrollProgress < 0.18) return 0;
    if (scrollProgress <= 0.36) {
      const t = (scrollProgress - 0.18) / 0.18;
      return t * 120;
    }
    return 120;
  }, [scrollProgress]);

  // 3. Bilateral Cloud Banks Parting Shift
  const cloudPartShift = useMemo(() => {
    if (scrollProgress < 0.18) return 0;
    return Math.min(60, ((scrollProgress - 0.18) / 0.18) * 60);
  }, [scrollProgress]);

  // 4. Subtle Backlight / Silhouette Flare
  const backlightIntensity = useMemo(() => {
    if (scrollProgress < 0.08) return 0.25;
    if (scrollProgress < 0.24) {
      const t = (scrollProgress - 0.08) / 0.16;
      return 0.25 + 0.60 * Math.sin(t * Math.PI);
    }
    if (scrollProgress < 0.45) {
      return 0.35 * (1 - (scrollProgress - 0.24) / 0.21);
    }
    return 0;
  }, [scrollProgress]);

  // =========================================================================
  // SUSTAINED TYPOGRAPHIC TIMELINE — 38% CONTINUOUS SCROLL HOLD (36% to 74%)
  // =========================================================================
  let p3MainHeadlineOpacity = 0;
  let p3MainHeadlineY = 24;
  if (scrollProgress >= 0.28 && scrollProgress <= 0.82) {
    if (scrollProgress < 0.36) {
      // Enters smoothly: 28% to 36%
      const t = (scrollProgress - 0.28) / 0.08;
      p3MainHeadlineOpacity = t;
      p3MainHeadlineY = 24 * (1 - t);
    } else if (scrollProgress > 0.74) {
      // Exits smoothly: 74% to 82%
      const t = (scrollProgress - 0.74) / 0.08;
      p3MainHeadlineOpacity = Math.max(0, 1 - t);
      p3MainHeadlineY = -24 * t;
    } else {
      // STABLE 100% FULL HOLD: 36% to 74% (~38% continuous full hold!)
      p3MainHeadlineOpacity = 1;
      p3MainHeadlineY = 0;
    }
  }

  // Release into site content (88% - 100%)
  const p6ReleaseOpacity = scrollProgress > 0.88
    ? Math.max(0, 1 - (scrollProgress - 0.88) / 0.12)
    : 1;

  return (
    <div
      ref={containerRef}
      id="hero-scene"
      data-testid="hero-scene"
      data-active-frame={activeFrameIndex}
      data-scroll-progress={scrollProgress}
      className="relative w-full h-[500vh] bg-[#080e10] select-none"
    >
      {/* STICKY FULL-VIEWPORT HERO SCENE */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-between">
        
        {/* ================================================================= */}
        {/* LAYER 1: DEEP FACTORY ARCHITECTURE & DISTANT LIGHTS (Slow Parallax)*/}
        {/* ================================================================= */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${bgParallaxX}px, ${bgParallaxY}px, 0)`,
          }}
          className="absolute inset-0 pointer-events-none z-0"
        >
          {/* Deep Charcoal Steel Foundry Wall */}
          <div className="absolute inset-0 bg-[#080e10]" />

          {/* Distant Amber & Crimson Atmospheric Light Cones */}
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_35%_45%,rgba(255,107,0,0.28)_0%,rgba(180,20,30,0.14)_50%,transparent_75%)]" />
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_80%_30%,rgba(255,141,81,0.25)_0%,transparent_60%)]" />

          {/* Industrial Perspective Girders & High-Precision Grid */}
          <div className="absolute inset-0 opacity-15 [background-image:linear-gradient(to_right,#8bd7d2_1px,transparent_1px),linear-gradient(to_bottom,#8bd7d2_1px,transparent_1px)] [background-size:56px_56px]" />
          
          {/* Distant Factory Structure Silhouettes */}
          <div className="absolute bottom-0 left-0 right-0 h-48 opacity-25 bg-[linear-gradient(to_top,#0c1618_0%,transparent_100%)]" />
        </div>

        {/* ================================================================= */}
        {/* LAYER 2: DISTANT SMOKE & ATMOSPHERIC BACKLIGHT GLOW              */}
        {/* ================================================================= */}
        <div
          aria-hidden="true"
          style={{
            opacity: backlightIntensity,
          }}
          className="absolute inset-0 pointer-events-none z-[12] mix-blend-screen bg-[radial-gradient(circle_at_65%_48%,rgba(255,140,50,0.6)_0%,rgba(255,80,0,0.2)_40%,transparent_70%)]"
        />

        {/* ================================================================= */}
        {/* LAYER 3: 10-FRAME CONTINUOUS ROBOT CANVAS (Primary Subject)       */}
        {/* Deliberate camera move: pushes forward into left negative space,  */}
        {/* shifting robot cleanly to the RIGHT THIRD of the composition!     */}
        {/* ================================================================= */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(calc(${robotTranslateX}vw + ${robotMouseX}px), calc(${robotTranslateY}px + ${robotMouseY}px), 0) scale(${robotScale})`,
            transformOrigin: "center center",
          }}
          className="absolute inset-0 w-full h-full z-15 pointer-events-none flex items-center justify-center"
        >
          <canvas
            ref={canvasRef}
            id="robot-scrub-canvas"
            data-testid="robot-scrub-canvas"
            data-active-frame={activeFrameIndex}
            className="w-full h-full object-cover"
          />
        </div>

        {/* ================================================================= */}
        {/* LAYER 4: MIDGROUND VOLUMETRIC CLOUDS & PARTING CURTAIN           */}
        {/* ================================================================= */}
        <div
          id="cloud-curtain-layer"
          data-testid="cloud-curtain-layer"
          aria-hidden="true"
          style={{
            opacity: cloudCurtainOpacity,
            pointerEvents: "none",
          }}
          className="absolute inset-0 z-20 overflow-hidden"
        >
          {/* Dense Charcoal Smoke Base with Organic Opening Aperture */}
          <div
            style={{
              WebkitMaskImage: `radial-gradient(ellipse 65% 55% at 50% 50%, transparent ${cloudOpeningRadius}%, black ${cloudOpeningRadius + 28}%)`,
              maskImage: `radial-gradient(ellipse 65% 55% at 50% 50%, transparent ${cloudOpeningRadius}%, black ${cloudOpeningRadius + 28}%)`,
            }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Heavy Charcoal & Amber Smoke Veil */}
            <div className="absolute inset-0 bg-[#0c1618]/94 bg-[radial-gradient(circle_at_50%_45%,rgba(19,34,37,0.85)_0%,rgba(12,22,24,0.96)_65%,#080e10_100%)]" />

            {/* Left Cloud Bank (parts outward to the left) */}
            <div
              style={{
                transform: `translate3d(-${cloudPartShift}%, 0, 0)`,
              }}
              className="absolute -top-[15%] -bottom-[15%] -left-[25%] w-[85%] bg-[radial-gradient(ellipse_at_35%_50%,rgba(25,38,42,0.95)_0%,rgba(19,34,37,0.7)_60%,transparent_85%)] blur-md"
            />

            {/* Right Cloud Bank (parts outward to the right) */}
            <div
              style={{
                transform: `translate3d(${cloudPartShift}%, 0, 0)`,
              }}
              className="absolute -top-[15%] -bottom-[15%] -right-[25%] w-[85%] bg-[radial-gradient(ellipse_at_65%_50%,rgba(35,42,44,0.95)_0%,rgba(255,107,0,0.2)_50%,transparent_85%)] blur-md"
            />

            {/* WebGL Aceternity Cloud Shader with AIRBOTS Palette */}
            <div className="absolute inset-0 mix-blend-screen opacity-90">
              <CloudShader
                count={5}
                speed={0.65}
                cloudColor="#ff8d51"
                skyTopColor="#080e10"
                skyBottomColor="#132225"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* LAYER 5: FOREGROUND SMOKE, CRANE SILHOUETTES & FLOATING EMBERS     */}
        {/* ================================================================= */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${fgParallaxX}px, ${fgParallaxY}px, 0)`,
            opacity: p6ReleaseOpacity,
          }}
          className="absolute inset-0 pointer-events-none z-25 overflow-hidden"
        >
          {/* Top Hanging Factory Conduit & Cable Silhouettes */}
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#060a0b]/90 to-transparent flex justify-between px-16">
            <div className="w-1.5 bg-[#8bd7d2]/25 h-16 border-r border-[#ff8d51]/40" />
            <div className="w-0.5 bg-[#8bd7d2]/20 h-10" />
            <div className="w-2 bg-[#8bd7d2]/25 h-20 border-l border-[#ff8d51]/40" />
          </div>

          {/* Foreground Edge Framing (Reinforces Negative Left Space Depth) */}
          <div className="absolute left-0 top-1/4 bottom-1/4 w-12 border-r border-[#8bd7d2]/15 bg-gradient-to-r from-[#080e10]/70 to-transparent" />
          <div className="absolute right-0 top-1/4 bottom-1/4 w-12 border-l border-[#8bd7d2]/15 bg-gradient-to-l from-[#080e10]/70 to-transparent" />

        </div>

        {/* ================================================================= */}
        {/* LAYER 6: ATMOSPHERIC FINISHING OVERLAYS (Vignette & Film Grain)   */}
        {/* ================================================================= */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-30 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(8,14,16,0.65)_72%,#080e10_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-30 opacity-20 mix-blend-overlay bg-[radial-gradient(#fff0c6_0.8px,transparent_0.8px)] [background-size:16px_16px]"
        />

        {/* Top spacer for vertical balance beneath global nav */}
        <div className="relative z-40 w-full pt-20 sm:pt-24 px-6 sm:px-12 pointer-events-none" />

        {/* ================================================================= */}
        {/* LAYER 7: ART-DIRECTED TYPOGRAPHY (ANCHORED IN LEFT NEGATIVE SPACE) */}
        {/* Composition: Robot on right third, typography in left negative space */}
        {/* Sustained 38% readability hold from 36% to 74% scroll progress     */}
        {/* ================================================================= */}
        <div className="relative z-40 flex-1 flex flex-col justify-center pointer-events-none px-6 sm:px-12 md:px-20 lg:px-28">
          <div
            id="phase-c-title"
            data-testid="hero-headline"
            style={{
              opacity: p3MainHeadlineOpacity,
              transform: `translate3d(0, ${p3MainHeadlineY}px, 0)`,
              display: p3MainHeadlineOpacity > 0.01 ? "flex" : "none",
            }}
            className="flex flex-col items-start text-left max-w-xl lg:max-w-2xl"
          >
            {/* Magazine Masthead */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#121518]/90 border border-[#2c3238] font-mono text-[10px] sm:text-[11px] text-[#e05638] uppercase tracking-[0.22em] backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e05638] animate-pulse" />
                <span>AIRBOTS FOUNDRY · ROOM B-321 · VNRVJIET HYDERABAD</span>
              </div>
              <span className="font-mono text-[10px] text-[#9ca3af] tracking-[0.2em] uppercase hidden sm:inline">
                VOL. 04 · ISSUE 2026 // EST. 2023
              </span>
            </div>

            {/* Main Headline: High-Impact Condensed Display Typography */}
            <h1 className="font-heading font-black uppercase text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-tight leading-[0.88] drop-shadow-[0_12px_48px_rgba(0,0,0,0.95)]">
              WE BUILD<br />
              <span className="text-[#ff6432]">WHAT MOVES US.</span>
            </h1>

            {/* Supporting Statement: Clean Editorial Legibility */}
            <p className="font-sans text-sm sm:text-base md:text-lg text-[#f0f2f5]/85 mt-6 max-w-xl leading-relaxed font-normal tracking-wide drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
              Collegiate heavy combat robotics. Autonomous flight envelopes. 400Hz discrete state estimation. Engineered from bare metal in Room B-321.
            </p>
          </div>
        </div>

        {/* ================================================================= */}
        {/* BOTTOM ANCHOR BAR: FILM-STRIP APERTURE STOP + TACTILE ACTUATOR   */}
        {/* ================================================================= */}
        <div
          style={{ opacity: p6ReleaseOpacity }}
          className="relative z-40 w-full pb-8 sm:pb-10 px-6 sm:px-12 md:px-20 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pointer-events-auto"
        >
          {/* Film-strip / Aperture Stop Progress Indicator */}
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
              const portals = document.getElementById("portals");
              if (portals) portals.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-actuator font-mono text-xs tracking-wider"
          >
            <span>EXPLORE FLEET &amp; LAB</span>
            <span className="text-[#e05638]">↓</span>
          </button>
        </div>
      </div>
    </div>
  );
}
