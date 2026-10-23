"use client";

import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { CloudShader } from "@/components/ui/cloud-shader";

// Explicit ordered manifest of the 20 punchy robot animation frames (10 keyframes + 9 midpoints + hold)
const TOTAL_FRAMES = 20;
const KEYFRAME_INDICES = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 19];
const ROBOT_FRAME_MANIFEST = Array.from(
  { length: TOTAL_FRAMES },
  (_, i) => `/assets/robot-sequence/frame_${String(i + 1).padStart(3, "0")}.webp`
);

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

  // Responsive Canvas Drawing Engine with Sub-Frame Cross-Fading (Ultra-smooth 60fps+ scrubbing)
  const drawFrame = useCallback((fractionalIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const total = imagesRef.current.length;
    if (total === 0) return;

    const clamped = Math.max(0, Math.min(total - 1, fractionalIndex));
    const baseIndex = Math.floor(clamped);
    const nextIndex = Math.min(total - 1, baseIndex + 1);
    const blendAlpha = clamped - baseIndex;

    let img1: HTMLImageElement | null | undefined = imagesRef.current[baseIndex];
    const img2: HTMLImageElement | null | undefined = imagesRef.current[nextIndex];

    // Fallback: If base frame isn't loaded yet, find nearest loaded frame
    if (!img1 || !img1.complete || img1.naturalWidth === 0) {
      let bestDist = Infinity;
      let fallbackImg: HTMLImageElement | null = null;
      for (let i = 0; i < imagesRef.current.length; i++) {
        const candidate = imagesRef.current[i];
        if (candidate && candidate.complete && candidate.naturalWidth > 0) {
          const dist = Math.abs(i - baseIndex);
          if (dist < bestDist) {
            bestDist = dist;
            fallbackImg = candidate;
          }
        }
      }
      img1 = fallbackImg;
    }

    if (!img1) return;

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

    const imgWidth = img1.naturalWidth;
    const imgHeight = img1.naturalHeight;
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

    // Draw primary base frame
    ctx.globalAlpha = 1.0;
    ctx.drawImage(img1, offsetX, offsetY, drawWidth, drawHeight);

    // Sub-frame micro cross-fade between consecutive optical-flow frames
    if (
      blendAlpha > 0.008 &&
      nextIndex !== baseIndex &&
      img2 &&
      img2.complete &&
      img2.naturalWidth > 0
    ) {
      ctx.globalAlpha = blendAlpha;
      ctx.drawImage(img2, offsetX, offsetY, drawWidth, drawHeight);
    }

    ctx.restore();
    currentRenderedIndexRef.current = fractionalIndex;
  }, []);

  // Preload and decode all 20 sequential optical-flow frames with Keyframe Priority
  useEffect(() => {
    if (typeof window === "undefined") return;

    let mounted = true;
    const frameCount = ROBOT_FRAME_MANIFEST.length;
    const imgs: HTMLImageElement[] = new Array(frameCount);

    const loadImageAtIndex = (idx: number) => {
      const src = ROBOT_FRAME_MANIFEST[idx];
      const img = new Image();

      // Error handler: fallback to PNG if WebP fails
      img.onerror = () => {
        if (img.src.endsWith(".webp")) {
          img.src = src.replace(/\.webp$/, ".png");
        }
      };

      const onImageReady = () => {
        if (!mounted) return;
        const currentTarget = targetIndexRef.current;
        if (
          Math.abs(idx - currentTarget) < 1.0 ||
          (idx === 0 && currentRenderedIndexRef.current === -1)
        ) {
          drawFrame(currentTarget);
        }
      };

      if (typeof img.decode === "function") {
        img.decode()
          .then(onImageReady)
          .catch(() => {
            if (img.complete && img.naturalWidth > 0) {
              onImageReady();
            } else {
              img.src = src.replace(/\.webp$/, ".png");
            }
          });
      } else {
        if (img.complete && img.naturalWidth > 0) {
          onImageReady();
        } else {
          img.onload = onImageReady;
        }
      }

      img.src = src;
      imgs[idx] = img;
    };

    // Step 1: Preload priority milestone keyframes immediately
    KEYFRAME_INDICES.forEach((idx) => {
      if (idx < frameCount) loadImageAtIndex(idx);
    });

    // Step 2: Stream remaining in-between frames
    for (let i = 0; i < frameCount; i++) {
      if (!KEYFRAME_INDICES.includes(i)) {
        loadImageAtIndex(i);
      }
    }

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

  // High-performance continuous scroll scrubbing logic with sub-frame precision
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
      // High-precision continuous float index [0, frameCount - 1]
      const targetFloatIndex = Math.max(0, Math.min(frameCount - 1, progress * (frameCount - 1)));
      targetIndexRef.current = targetFloatIndex;

      // Directly draw frame with sub-frame micro-blending
      drawFrame(targetFloatIndex);

      // Only update React state when frame integer step changes to avoid unnecessary re-renders
      const targetIntIndex = Math.round(targetFloatIndex);
      if (targetIntIndex !== lastReportedFrame) {
        lastReportedFrame = targetIntIndex;
        setActiveFrameIndex(targetIntIndex);
      }

      if (Math.abs(progress - lastReportedProgress) > 0.004) {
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

  // Subtle Mouse Parallax using direct DOM styling with Viewport Pausing (Zero React Re-render)
  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let animId: number | null = null;
    let isVisible = true;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const updateMouse = () => {
      if (!isVisible) {
        animId = null;
        return;
      }
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      mouseCoordsRef.current = { x: currentX, y: currentY };

      if (containerRef.current) {
        containerRef.current.style.setProperty("--m-x", `${(currentX * 10).toFixed(1)}px`);
        containerRef.current.style.setProperty("--m-y", `${(currentY * 8).toFixed(1)}px`);
      }
      animId = requestAnimationFrame(updateMouse);
    };

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window && containerRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisible = entry.isIntersecting;
          if (isVisible && animId === null) {
            animId = requestAnimationFrame(updateMouse);
          }
        },
        { threshold: 0 }
      );
      observer.observe(containerRef.current);
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    animId = requestAnimationFrame(updateMouse);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (animId !== null) cancelAnimationFrame(animId);
      if (observer) observer.disconnect();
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

  // AIRBOTS Wordmark — First-Scroll Exit Behaviour
  // At scrollProgress = 0, wordmark is 100% visible above clouds.
  // Within the first 3-5% of scroll (0.00 -> 0.04), smoothly fades out and moves slightly upward (-36px).
  // Remains hidden (opacity = 0) throughout the rest of the downward journey.
  // Smoothly restored when scrolling back to the very top.
  const wordmarkOpacity = useMemo(() => {
    const exitThreshold = 0.04; // 4% of hero scroll
    if (scrollProgress <= 0) return 1;
    if (scrollProgress >= exitThreshold) return 0;
    const t = scrollProgress / exitThreshold;
    // Smooth cosine ease-out
    return (1 + Math.cos(t * Math.PI)) / 2;
  }, [scrollProgress]);

  const wordmarkY = useMemo(() => {
    const exitThreshold = 0.04;
    if (scrollProgress <= 0) return 0;
    if (scrollProgress >= exitThreshold) return -36;
    const t = scrollProgress / exitThreshold;
    // Smooth upward drift from 0px to -36px
    return -36 * Math.sin((t * Math.PI) / 2);
  }, [scrollProgress]);

  const wordmarkScale = useMemo(() => {
    const exitThreshold = 0.04;
    if (scrollProgress <= 0) return 1;
    if (scrollProgress >= exitThreshold) return 0.96;
    const t = scrollProgress / exitThreshold;
    return 1 - t * 0.04;
  }, [scrollProgress]);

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
      className="relative w-full h-[220vh] select-none"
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
        
        {/* =====================================================================
            LAYER 3.5: CINEMATIC AIRBOTS WORDMARK — FIRST-SCROLL EXIT BEHAVIOUR
            Sits at z-30, clearly ABOVE all cloud layers (z-20) and silhouettes (z-25).
            Visible at scroll = 0, smoothly fades out and drifts upward in first 3-5% of scroll.
            Kept hidden throughout the rest of the downward journey; restored at top.
            ===================================================================== */}
        <div
          id="hero-wordmark-layer"
          data-testid="hero-wordmark-layer"
          aria-hidden={wordmarkOpacity < 0.01}
          style={{
            opacity: wordmarkOpacity,
            transform: `translate3d(calc(var(--m-x, 0px) * 0.4), calc(${wordmarkY}px + var(--m-y, 0px) * 0.4), 0) scale(${wordmarkScale})`,
            display: wordmarkOpacity > 0.005 ? "flex" : "none",
          }}
          className="absolute inset-0 z-30 pointer-events-none flex flex-col items-center justify-center text-center px-4 will-change-transform"
        >
          {/* Eyebrow Stencil Badge */}
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-4 select-none">
            <span className="w-6 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#ff6432]/70" />
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-[#131619]/80 border border-[#2c3238] backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e05638] shadow-[0_0_8px_rgba(224,86,56,0.8)]" />
              <span className="font-mono text-[9px] sm:text-[11px] tracking-[0.28em] text-[#f0f2f5] uppercase font-bold">
                ROBOTICS CLUB OF VNRVJIET · ROOM B-321
              </span>
            </div>
            <span className="w-6 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#ff6432]/70" />
          </div>

          {/* Oversized Cinematic Wordmark */}
          <div className="relative">
            {/* Core Specular Ambient Aura */}
            <div
              className="absolute -inset-x-12 -inset-y-8 bg-[radial-gradient(ellipse_at_center,rgba(255,100,50,0.20)_0%,transparent_70%)] blur-3xl pointer-events-none"
            />
            
            <h1
              className="relative font-heading font-black uppercase text-[15vw] sm:text-[14vw] md:text-[13vw] lg:text-[12vw] xl:text-[11rem] leading-[0.82] tracking-[0.12em] sm:tracking-[0.16em] text-[#f4f3ef] select-none"
              style={{
                backgroundImage: "linear-gradient(180deg, #ffffff 0%, #ede8dc 40%, #aba79d 78%, #524f48 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 32px rgba(255,100,50,0.25)) drop-shadow(0 20px 60px rgba(0,0,0,0.95))",
              }}
            >
              AIRBOTS
            </h1>
          </div>

          {/* Sub-Mark Alignment Coordinates & Telemetry */}
          <div className="flex items-center gap-3 sm:gap-6 mt-3 sm:mt-5 text-[#9ca3af] font-mono text-[8px] sm:text-[10px] tracking-[0.22em] uppercase select-none">
            <span className="hidden sm:inline">LAT 17.5385° N</span>
            <span className="w-1 h-1 rounded-full bg-[#e05638] hidden sm:inline" />
            <span className="text-[#f0f2f5]/90 font-semibold">HARDWARE FOUNDRY</span>
            <span className="w-1 h-1 rounded-full bg-[#e05638]" />
            <span className="text-[#e05638] font-bold">EST. 2025</span>
            <span className="w-1 h-1 rounded-full bg-[#e05638] hidden sm:inline" />
            <span className="hidden sm:inline">LON 78.3860° E</span>
          </div>
        </div>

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
                VOL. 04 · ISSUE 2026 // EST. 2025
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
              <span>FRAME {String(activeFrameIndex + 1).padStart(2, "0")} / 20</span>
              <span className="hidden sm:inline">· 2 FRAMES PER SCROLL</span>
            </div>
            <div className="flex items-center gap-1 sm:gap-1.5">
              {ROBOT_FRAME_MANIFEST.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-sm transition-all duration-150 ${
                    idx === activeFrameIndex
                      ? "w-5 sm:w-6 bg-[#e05638] shadow-[0_0_8px_rgba(224,86,56,0.8)]"
                      : idx < activeFrameIndex
                      ? "w-2 sm:w-2.5 bg-[#f0f2f5]/60"
                      : "w-2 sm:w-2.5 bg-[#2c3238]"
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
