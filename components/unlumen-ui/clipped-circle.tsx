"use client";

import * as React from "react";
import { motion, useMotionValue } from "motion/react";

import { cn } from "@/lib/utils";

interface ClippedCircleProps {
  className?: string;
  circleClassName?: string;
  circleSize?: number;
}

function ClippedCircle({
  className,
  circleClassName = "bg-white/20",
  circleSize = 400,
}: ClippedCircleProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = React.useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container || !container.parentElement) return;

    const parent = container.parentElement;

    // Mobile safeguard: disable circular spotlight on touch devices
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const handlePointerEnter = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = parent.getBoundingClientRect();
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
      setIsHovered(true);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = parent.getBoundingClientRect();
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
    };

    const handlePointerLeave = () => {
      setIsHovered(false);
    };

    parent.addEventListener("pointerenter", handlePointerEnter);
    parent.addEventListener("pointermove", handlePointerMove);
    parent.addEventListener("pointerleave", handlePointerLeave);
    parent.addEventListener("pointercancel", handlePointerLeave);
    parent.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      parent.removeEventListener("pointerenter", handlePointerEnter);
      parent.removeEventListener("pointermove", handlePointerMove);
      parent.removeEventListener("pointerleave", handlePointerLeave);
      parent.removeEventListener("pointercancel", handlePointerLeave);
      parent.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, [x, y]);

  return (
    <div
      ref={containerRef}
      data-clipped-circle-container="true"
      className={cn(
        "absolute inset-0 overflow-hidden pointer-events-none rounded-[inherit] [@media(pointer:coarse)]:hidden",
        className,
      )}
      style={{
        isolation: "isolate",
      }}
    >
      <motion.div
        data-clipped-circle-spotlight="true"
        className={cn(
          "pointer-events-none absolute rounded-full",
          circleClassName,
        )}
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          width: circleSize,
          height: circleSize,
          mixBlendMode: "difference",
        }}
        initial={{ scale: 0 }}
        animate={{
          scale: isHovered ? 1 : 0,
        }}
        transition={
          isHovered
            ? { duration: 0.35, ease: [0.19, 1, 0.22, 1] }
            : { duration: 0 }
        }
      />
    </div>
  );
}

export { ClippedCircle, type ClippedCircleProps };
