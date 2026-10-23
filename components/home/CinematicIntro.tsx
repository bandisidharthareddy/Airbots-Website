"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface CinematicIntroProps {
  onComplete: () => void;
}

const INTRO_VIDEOS = [
  {
    src: "/videos/itachi_intro.mp4",
    type: "video/mp4",
  },
  {
    src: "/videos/videoplayback.webm",
    type: "video/webm",
  },
];

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoIndex, setVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [needsUserTap, setNeedsUserTap] = useState(false);
  const mountTimeRef = useRef<number>(Date.now());
  const hasFinishedRef = useRef<boolean>(false);

  const activeVideo = INTRO_VIDEOS[videoIndex];

  const handleFinish = useCallback(() => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;
    onComplete();
  }, [onComplete]);

  // Safe skip: Prevents address-bar navigation Enter key from accidentally skipping
  const triggerSkip = useCallback(() => {
    if (Date.now() - mountTimeRef.current < 1000) return;
    handleFinish();
  }, [handleFinish]);

  // Global Keyboard listener for Enter, Space, Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        e.preventDefault();
        triggerSkip();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [triggerSkip]);

  // Autoplay handler
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    const startPlayback = async () => {
      try {
        await video.play();
        setIsPlaying(true);
        setNeedsUserTap(false);
      } catch (err) {
        console.warn("Autoplay blocked by browser policy, waiting for user tap", err);
        setNeedsUserTap(true);
      }
    };

    startPlayback();
  }, [videoIndex]);

  // Fallback to WebM if MP4 fails
  const handleVideoError = () => {
    if (videoIndex < INTRO_VIDEOS.length - 1) {
      console.warn("Primary intro video failed, switching to fallback WebM");
      setVideoIndex((prev) => prev + 1);
    } else {
      console.warn("All intro videos failed to load, proceeding to main page");
      handleFinish();
    }
  };

  const handleContainerClick = () => {
    if (needsUserTap && videoRef.current) {
      videoRef.current.play()
        .then(() => {
          setIsPlaying(true);
          setNeedsUserTap(false);
        })
        .catch(() => triggerSkip());
    } else {
      triggerSkip();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onClick={handleContainerClick}
      className="fixed inset-0 z-[999] bg-black w-screen h-screen overflow-hidden flex items-center justify-center select-none cursor-pointer"
    >
      {/* FULLSCREEN CINEMATIC VIDEO */}
      <video
        ref={videoRef}
        key={activeVideo.src}
        src={activeVideo.src}
        playsInline
        autoPlay
        muted
        preload="auto"
        onEnded={handleFinish}
        onError={handleVideoError}
        onPlaying={() => {
          setIsPlaying(true);
          setNeedsUserTap(false);
        }}
        className="w-full h-full object-cover filter contrast-105 brightness-100"
      />

      {/* SUBTLE CINEMATIC VIGNETTE EDGES */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-black/40" />

      {/* PROMPT IF BROWSER BLOCKS AUTOPLAY */}
      {needsUserTap && (
        <div className="absolute inset-0 flex items-center justify-center z-40 bg-black/60">
          <div className="brutalist-panel px-6 py-3 text-white font-mono text-xs tracking-[0.25em] uppercase flex items-center gap-3 border border-white/20">
            <span className="w-2 h-2 bg-sharingan-red" />
            <span>CLICK ANYWHERE TO START CINEMATIC</span>
            <span className="text-sharingan-red">▷</span>
          </div>
        </div>
      )}

      {/* MINIMAL CORNER CUE AS REQUESTED: ZERO CLUTTER, JUST CLEAN SKIP NOTICE */}
      <div className="absolute bottom-6 right-6 z-30 pointer-events-none">
        <div className="brutalist-tag px-4 py-2 flex items-center gap-2 text-white/80 font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase bg-black border border-white/20">
          <span className="w-1.5 h-1.5 bg-sharingan-red" />
          <span className="text-white/90">CLICK OR PRESS ENTER TO SKIP</span>
          <span className="px-1.5 py-0.5 bg-white/15 text-white text-[9px] font-bold">↵</span>
        </div>
      </div>
    </motion.div>
  );
}
