# AIRBOTS // Modern Fluid Cybernetics & Hardware Foundry

## Executive Summary
**AIRBOTS** is the competitive autonomous robotics and hardware engineering division platform for the Department of Electronics & Instrumentation Engineering (EIE) at VNRVJIET (Room B-321). The web platform showcases heavyweight battlebot engineering, autonomous aerial UAVs, high-frequency telemetry, collegiate hackathon chronicles, member intake, and an integrated technical operative portal.

The current project architecture unites **continuous cinematic background rendering**, a high-precision **20-frame optical-flow robot scrub sequence**, responsive **2-frame-per-scroll scrub kinetics**, interactive **WebGL cloud shaders**, and a comprehensive **9-module operative portal hub**.

## Core Value
An industrial cybernetic, brutalist web experience delivering 60fps compositor-driven motion, responsive hardware visualization, seamless subpage navigation (`/arena`, `/arsenal`, `/telemetry`, `/cadre-intake`, `/portal`), and secure operative authentication without performance compromises.

## Context & Baseline
- **Framework:** Next.js 14.2.35 (App Router, React 18.3, TypeScript 5.6)
- **Styling:** Tailwind CSS 3.4.14 with custom Brutalist design tokens, Ronzino & Blackbird typography, and liquid glass refraction filters
- **3D & Graphics:** Three.js 0.160.0, `@react-three/fiber`, `@react-three/drei`, GLSL WebGL Cloud Shader
- **Animation & Motion:** 20-Frame Optical Flow DIS Sequence (WebP/PNG), sub-frame canvas blending, GSAP 3.12.5, Framer Motion, Lenis smooth scroll
- **Database & Auth:** SQLite + Prisma ORM (`prisma/schema.prisma`), custom JWT cookie auth (`airbots_shinobi_token`)
- **Computer Vision Pipeline:** Python 3.14 + OpenCV 5.0 (Dense Inverse Search optical flow for in-between frame synthesis)

## Requirements Status

### Validated (Existing Capabilities)
- ✓ Next.js 14 App Router layout with custom typography (`Ronzino`, `Projekt Blackbird`, `Space Mono`, `Bebas Neue`) — existing
- ✓ High-performance 20-frame optical-flow sequential robot canvas scrub with sub-frame micro-blending — validated (2026-10-18)
- ✓ Responsive 2-frame-per-scroll scrub ratio across 220vh hero section — validated (2026-10-18)
- ✓ Continuous hero background system (`#080e10`), steel foundry parallax grid, and atmospheric light cones — validated
- ✓ WebGL cloud curtain shader with bilateral parting effect during downward scroll — validated
- ✓ Scandinavian maximalist typography and authentic Cadre directorate roster — validated
- ✓ Interactive Portal Hub with 9 operational divisions and AICTE BoM specs — validated
- ✓ SQLite + Prisma schema and operative models (`User`, `Role`, `Rank`, `Affiliation`) — validated
- ✓ JWT authentication endpoints (`/api/auth/register`, `/api/auth/login`, `/api/auth/me`, `/api/auth/logout`) — validated
- ✓ Comprehensive automated verification test rigs in `scripts/` using headless Chrome CDP — validated

### Active & Ongoing Work
- [ ] **Native CSS Scroll-Driven Animations**: Expand compositor-level `@supports (animation-timeline: scroll())` timelines for reading progress rulers with `@media (prefers-reduced-motion: reduce)` fallbacks.
- [ ] **Document View Transitions API**: Enhance cross-page chapter swaps (`/arena`, `/arsenal`, `/telemetry`, `/cadre-intake`, `/portal`) with native browser View Transitions.
- [ ] **Liquid Glass & GPU Shader Optimization**: Optimize backdrop blur layers to prevent composite thrashing across mobile viewports.
- [ ] **Branch Staging & Commit**: Consolidate uncommitted module enhancements into structured git history.

### Out of Scope
- Remote PostgreSQL migration (deferred to cloud production deployment phase; SQLite active for local dev).
- Live hardware serial telemetry streaming over WebSockets (simulated with realistic local sensor feeds).

## Key Architecture Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| 20-Frame Optical Flow Sequence | Replaces stepped 10 frames and heavy 73-frame micro-stepping with 20 punchy, distinct frames ($t=0.5$ midpoints) | Implemented & verified |
| 2-Frames-Per-Scroll Scrub Ratio | 220vh section travel aligns standard wheel tick (~100px) to exactly 2 frames of kinematic motion | Implemented & verified |
| Dual WebP/PNG Asset Delivery | 92% quality WebP reduces asset size from 40MB+ to ~8MB with automatic PNG fallback | Implemented & verified |
| Direct DOM / RAF Scrubbing | Decoupled canvas drawing from React Virtual DOM re-renders, preventing 60fps React render stalls | Implemented & verified |
| Lenis Momentum Scroll with Reduced Motion Support | Smooth momentum physics across all browsers with strict accessibility disabling for motion-sensitive users | Implemented & verified |

---
*Last updated: 2026-10-18 after 20-frame scrub optimization*
