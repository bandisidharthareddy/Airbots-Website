"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";

interface HudContextType {
  isHudVisible: boolean;
  isScrolling: boolean;
  manualHide: boolean;
  toggleHud: () => void;
  showHud: () => void;
  hideHud: () => void;
}

const HudContext = createContext<HudContextType>({
  isHudVisible: true,
  isScrolling: false,
  manualHide: false,
  toggleHud: () => {},
  showHud: () => {},
  hideHud: () => {},
});

export function HudProvider({ children }: { children: React.ReactNode }) {
  const [isScrolling, setIsScrolling] = useState(false);
  const [manualHide, setManualHide] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // HUD visibility is driven by user toggle (manualHide)
  // Decoupled from scroll ticks to prevent constant layout reflows and scroll lag
  const isHudVisible = !manualHide;

  const toggleHud = () => setManualHide((prev) => !prev);
  const showHud = () => setManualHide(false);
  const hideHud = () => setManualHide(true);

  return (
    <HudContext.Provider
      value={{
        isHudVisible,
        isScrolling,
        manualHide,
        toggleHud,
        showHud,
        hideHud,
      }}
    >
      {children}
    </HudContext.Provider>
  );
}

export function useHud() {
  return useContext(HudContext);
}
