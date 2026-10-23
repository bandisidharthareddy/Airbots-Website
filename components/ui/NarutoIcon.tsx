"use client";

import React from "react";

interface NarutoIconProps {
  src: string;
  alt?: string;
  className?: string;
}

/**
 * Renders Naruto SVG icons with correct color preservation:
 * - Red icons (Sharingan, Akatsuki cloud, Mangekyou) are NEVER inverted, preserving authentic crimson & black.
 * - Monochrome black silhouette icons (Leaf village seal, etc.) are converted to crisp white via `brightness-0 invert`.
 */
export default function NarutoIcon({
  src,
  alt = "",
  className = "w-full h-full object-contain",
}: NarutoIconProps) {
  const isColored =
    src.includes("Sharingan") ||
    src.includes("Akatsuki") ||
    src.includes("Oeil_sasuke");

  return (
    <img
      src={src}
      alt={alt}
      style={{ maxWidth: "100%", maxHeight: "100%" }}
      className={`${className} ${isColored ? "drop-shadow-[0_0_8px_rgba(255,30,39,0.5)]" : "brightness-0 invert"}`}
    />
  );
}
