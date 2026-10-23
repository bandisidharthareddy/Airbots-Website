# Roadmap // AIRBOTS Frontend Modernization

## Milestone Overview
Modernizing AIRBOTS with high-performance robot canvas scrubbing, continuous background depth, native View Transitions, GPU-optimized glassmorphic shaders, and workspace stabilization.

```
Phase 1: Kinetic Robot Scroll & Canvas Performance (COMPLETE)
Phase 2: Continuous Background & Atmospheric Depth (COMPLETE)
Phase 3: View Transitions & Fast Chapter Routing (COMPLETE)
Phase 4: Liquid Glassmorphic & 3D Canvas GPU Optimization (COMPLETE)
Phase 5: Verification, Accessibility & Production Build Audit (COMPLETE)
```

---

### Phase 1: Kinetic Robot Scroll & Canvas Performance (COMPLETE)
**Goal:** Replace static/stepped frames with a fluid, responsive 20-frame optical-flow sequence with 2-frame-per-scroll scrub kinetics.
- [x] **Plan 1.1**: Synthesize 20 motion-interpolated frames from keyframes using OpenCV Dense Inverse Search (DIS) Optical Flow ($t=0.5$ midpoints + resting hold).
- [x] **Plan 1.2**: Deliver dual format (high-efficiency WebP + fallback PNG) in `public/assets/robot-sequence/`.
- [x] **Plan 1.3**: Implement sub-frame micro-blending in `CinematicRobotHero.tsx` canvas renderer.
- [x] **Plan 1.4**: Calibrate container travel to `220vh` (~1,085px scrollable) for exact 2-frame advancement per standard wheel notch.
- [x] **Plan 1.5**: Update HUD aperture stop to 20-pip segmented telemetry bar (`FRAME XX / 20 · 2 FRAMES PER SCROLL`).
- [x] **Plan 1.6**: Automated verification via headless Chrome CDP (`scripts/verify_smooth_scroll.js`).

---

### Phase 2: Continuous Background & Atmospheric Depth (COMPLETE)
**Goal:** Seamless visual continuity across the entire site beneath hero, Cadre, and portal hubs.
- [x] **Plan 2.1**: Persistent fixed background system (`#080e10`) with steel foundry grid and radial light cones.
- [x] **Plan 2.2**: GLSL WebGL CloudShader with bilateral parting and viewport visibility pausing.
- [x] **Plan 2.3**: Wordmark first-scroll exit behavior (smooth fade and -36px drift within initial 4% of scroll).
- [x] **Plan 2.4**: Mobile navigation drawer and floating pill hero capsule.

---

### Phase 3: View Transitions & Fast Chapter Routing (COMPLETE)
**Goal:** Implement fluid page transitions and route caching.
- [x] **Plan 3.1**: Enable native Document View Transitions for Next.js navigation between chapters (`/arena`, `/arsenal`, `/telemetry`, `/cadre-intake`, `/portal`).
- [x] **Plan 3.2**: Apply `content-visibility: auto` to offscreen portal tabs to minimize layout reflow.
- [x] **Plan 3.3**: Ensure accessible focus management across route transitions.

---

### Phase 4: Liquid Glassmorphic & 3D Canvas GPU Optimization (COMPLETE)
**Goal:** Prevent GPU overdraw and compositor thrashing in glassmorphism and Three.js canvases.
- [x] **Plan 4.1**: Optimize CSS backdrop filters with hardware acceleration boundaries (`will-change: transform`, `translateZ(0)`, paint containment, reduced-motion bypass).
- [x] **Plan 4.2**: Pause or throttle Three.js animation frames when the 3D scene is out of viewport or tab is inactive.

---

### Phase 5: Verification, Accessibility & Production Build Audit (COMPLETE)
**Goal:** Comprehensive audit and verification of motion, performance, responsiveness, and build stability.
- [x] **Plan 5.1**: Cross-browser testing and responsive layout audit across mobile, tablet, and ultra-wide viewports (`scripts/verify_responsive_and_a11y.js`).
- [x] **Plan 5.2**: Run production build (`npm run build`) and generate final verification report.

---
*Last updated: 2026-10-18 after completing Phase 1 & 2*
