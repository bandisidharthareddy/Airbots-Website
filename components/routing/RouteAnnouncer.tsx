"use client";

import React, { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";

const CHAPTER_TITLES: Record<string, string> = {
  "/": "Foundry Proving Ground",
  "/arsenal": "Fleet Architecture & CAD Schematics",
  "/arena": "Championship Arena & Combat Chronicle",
  "/telemetry": "Foundry Telemetry & Institutional Performance",
  "/cadre-intake": "Engineering Admissions & Candidate Intake",
  "/portal": "Operative Portal & Command Suite",
  "/login": "Shinobi Security Gate & Authentication",
  "/legal": "Legal Disclaimers & Institutional Attribution",
};

export default function RouteAnnouncer() {
  const pathname = usePathname();
  const [announcement, setAnnouncement] = useState("");
  const initialRender = useRef(true);

  useEffect(() => {
    // Avoid double-announcing initial hydration load
    if (initialRender.current) {
      initialRender.current = false;
      return;
    }

    const chapterName = CHAPTER_TITLES[pathname] || pathname.replace(/^\//, "").toUpperCase() || "Foundry";
    setAnnouncement(`Chapter navigation complete: ${chapterName} // AIRBOTS Foundry Room B-321`);

    // Accessible keyboard focus shifting to main content or top of page
    const mainContent = document.getElementById("main-content") || document.querySelector("main");
    if (mainContent) {
      if (!mainContent.hasAttribute("tabIndex")) {
        mainContent.setAttribute("tabIndex", "-1");
      }
      mainContent.focus({ preventScroll: true });
    }
  }, [pathname]);

  return (
    <div
      id="route-announcer"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="sr-only"
    >
      {announcement}
    </div>
  );
}
