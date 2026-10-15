# AIRBOTS // Modern Fluid Cybernetics & Hardware Foundry

## Executive Summary
**AIRBOTS** is the competitive autonomous robotics and hardware engineering division website for the Department of Electronics & Instrumentation Engineering (EIE) at VNRVJIET. The application showcases competitive combat robotics, autonomous aerial UAVs, telemetry systems, hackathon records, and operative cadre recruitment.

The current project milestone focuses on **frontend elevation with modern web standards**: incorporating native CSS scroll-driven animations, View Transitions for seamless routing between technical chapters, high-performance GPU-composited liquid glassmorphism, and responsive 3D WebGL scenes.

## Core Value
A cutting-edge, industrial cyberpunk and liquid glassmorphic web experience delivering silky 60fps compositor-driven motion, immersive View Transitions between subpages (`/arena`, `/arsenal`, `/telemetry`, `/cadre-intake`), and real-time interactive robotics hardware visualization without performance penalties.

## Context & Baseline
- **Framework:** Next.js 14.2.35 (App Router, React 18, TypeScript 5.6)
- **Styling:** Tailwind CSS 3.4.14 with CSS custom properties and liquid glass refraction filters
- **3D & Graphics:** Three.js 0.160.0, `@react-three/fiber`, `@react-three/drei`
- **Animation Stack:** CSS Scroll-driven animations (`animation-timeline: scroll()`), GSAP 3.12.5, Framer Motion, Lenis smooth scroll
- **Database / Auth:** SQLite + Prisma ORM (`prisma/schema.prisma`), custom JWT cookie auth (`airbots_shinobi_token`)

## Requirements

### Validated (Existing Capabilities)
- ✓ Next.js 14 App Router layout with custom brutalist / cybernetic typography and Tailwind styling — existing
- ✓ Three.js 3D viewport canvas integration in `components/3d/Scene.tsx` — existing
- ✓ SQLite + Prisma schema and operative models (`User` with rank, affiliation, role) — existing
- ✓ JWT authentication endpoints (`/api/auth/register`, `/api/auth/login`, `/api/auth/me`) — existing
- ✓ Hardware telemetry manifests and 27-record competitive hackathon archive data — existing
- ✓ Cadre intake recruit interface (`/cadre-intake`) with themed styling — existing

### Active (Frontend Modernization Milestone)
- [ ] **CSS Scroll-Driven Animations**: Implement compositor-level `@supports (animation-timeline: scroll())` timelines for the HUD telemetry ruler, chapter rail, and kinetic hardware reveal cards with `@media (prefers-reduced-motion: no-preference)`.
- [ ] **View Transitions & Seamless Route Swapping**: Native Document View Transitions API between `/`, `/arena`, `/arsenal`, `/telemetry`, and `/cadre-intake` using `content-visibility: auto` to prevent structural DOM recreation costs.
- [ ] **High-Performance Liquid Glass Shaders**: Optimize `backdrop-filter: blur(24px)` layers to prevent GPU composite thrashing and avoid offscreen canvas rendering lag.
- [ ] **Accessibility & Reduced Motion**: Enforce `prefers-reduced-motion: reduce` graceful fallbacks and proper `aria-hidden="true"` decoration tags on all pure aesthetic visual gauges.
- [ ] **Working Tree Cleanup**: Stage and commit current working tree drift (`components/home/`, `components/layout/`, `components/ui/`, `app/` routes) into structured version-controlled modules.

### Out of Scope
- Migrating SQLite to remote PostgreSQL (deferred to production deployment phase).
- WebSockets real-time serial telemetry streaming hardware hookup (mocked with local telemetry data for now).

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Native CSS Scroll-Driven Animations over JS scroll listeners | Offloads scroll calculation directly to browser compositor thread, eliminating scroll jank and main-thread CPU overhead | Pending |
| View Transitions API with `content-visibility` | Provides fluid cross-page navigation while preserving DOM states for instant backwards transitions | Pending |
| Maintain Lenis smooth scrolling with CSS scroll timeline fallbacks | Ensures consistent momentum physics across non-Chromium browsers lacking native `animation-timeline` | Pending |

## Evolution
This document evolves at phase transitions and milestone boundaries.

---
*Last updated: 2026-10-15 after initialization*
