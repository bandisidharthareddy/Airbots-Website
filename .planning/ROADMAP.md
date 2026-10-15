# Roadmap // AIRBOTS Frontend Modernization

## Milestone Overview
Modernizing AIRBOTS with compositor-accelerated scroll animations, native View Transitions, GPU-optimized glassmorphic shaders, and workspace stabilization.

```
Phase 1: Working Tree Stabilization & Baseline Integrity
Phase 2: Compositor-Driven Scroll & Telemetry Animations
Phase 3: View Transitions & Fast Section Swapping
Phase 4: Liquid Glassmorphic & 3D Canvas GPU Optimization
Phase 5: Verification & Production Build Audit
```

---

### Phase 1: Working Tree Stabilization & Baseline Integrity
**Goal:** Consolidate restructured components, archive unused assets, resolve git working tree drift, and ensure `npm run build` succeeds cleanly.
- Plan 1.1: Audit and stage untracked/modified components in `components/home/`, `components/layout/`, `components/ui/`.
- Plan 1.2: Validate Next.js 14 App Router routes (`/`, `/arena`, `/arsenal`, `/telemetry`, `/cadre-intake`, `/login`, `/profile`).
- Plan 1.3: Run build and lint verification.

---

### Phase 2: Compositor-Driven Scroll & Telemetry Animations
**Goal:** Implement modern native CSS scroll-driven animations for the telemetry HUD, chapter rail, and scroll meters.
- Plan 2.1: Add native `@supports (animation-timeline: scroll())` CSS keyframes to the telemetry progress ruler in `globals.css` / components.
- Plan 2.2: Add feature detection fallbacks (`CSS.supports`) and `@media (prefers-reduced-motion: reduce)` compliance.
- Plan 2.3: Verify `aria-hidden="true"` on all decorative telemetry gauges.

---

### Phase 3: View Transitions & Fast Section Swapping
**Goal:** Implement fluid page transitions and route caching.
- Plan 3.1: Enable View Transitions for Next.js navigation between chapters.
- Plan 3.2: Apply `content-visibility: auto` to offscreen views to avoid rendering overhead.
- Plan 3.3: Ensure accessible focus management across transitions.

---

### Phase 4: Liquid Glassmorphic & 3D Canvas GPU Optimization
**Goal:** Prevent GPU overdraw and compositor thrashing in glassmorphism and Three.js canvases.
- Plan 4.1: Optimize CSS backdrop filters with hardware acceleration boundaries (`will-change`, transform isolation).
- Plan 4.2: Pause or throttle Three.js animation frames when the 3D scene is out of viewport.

---

### Phase 5: Verification & Production Build Audit
**Goal:** Comprehensive audit and verification of motion, performance, responsiveness, and build stability.
- Plan 5.1: Cross-browser testing and responsive layout audit.
- Plan 5.2: Run production build and generate final verification report.
