"use client";

import React from "react";
import { MotionConfig } from "framer-motion";

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 400, damping: 30, mass: 0.8 }}
    >
      {children}
    </MotionConfig>
  );
}
