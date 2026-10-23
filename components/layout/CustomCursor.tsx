"use client";

import React, { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const [isPointerFine, setIsPointerFine] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(pointer: fine)");
    setIsPointerFine(media.matches);

    const onMediaChange = (e: MediaQueryListEvent) => setIsPointerFine(e.matches);
    media.addEventListener("change", onMediaChange);
    return () => media.removeEventListener("change", onMediaChange);
  }, []);

  useEffect(() => {
    if (!isPointerFine) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    dot.style.opacity = "1";
    ring.style.opacity = "1";

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHovering = false;
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const tick = () => {
      const ease = 0.22;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${isHovering ? 1.35 : 1})`;
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, [role='button'], input, textarea, select")) {
        isHovering = true;
        ring.style.borderColor = "#ff8d51";
        ring.style.backgroundColor = "rgba(255, 141, 81, 0.15)";
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, [role='button'], input, textarea, select")) {
        isHovering = false;
        ring.style.borderColor = "rgba(139, 215, 210, 0.5)";
        ring.style.backgroundColor = "rgba(139, 215, 210, 0.04)";
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    window.addEventListener("mouseout", onMouseOut, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mouseout", onMouseOut);
    };
  }, [isPointerFine]);

  if (!isPointerFine) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] pointer-events-none opacity-0 transition-opacity duration-200"
        style={{
          width: 6,
          height: 6,
          marginLeft: -3,
          marginTop: -3,
          borderRadius: "50%",
          backgroundColor: "#ff8d51",
          boxShadow: "0 0 6px rgba(255, 141, 81, 0.6)",
          willChange: "transform",
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9998] pointer-events-none opacity-0 transition-opacity duration-200"
        style={{
          width: 28,
          height: 28,
          marginLeft: -14,
          marginTop: -14,
          borderRadius: "50%",
          backgroundColor: "rgba(139, 215, 210, 0.04)",
          border: "1px solid rgba(139, 215, 210, 0.5)",
          boxShadow: "0 0 10px rgba(139, 215, 210, 0.2)",
          willChange: "transform",
          transition: "border-color 0.15s ease, background-color 0.15s ease",
        }}
      />
    </>
  );
}
