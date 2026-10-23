# Project Requirements // Frontend Modernization & Kinetic Scrub

## Milestone Goal
Deliver a premier collegiate robotics web platform combining industrial cybernetic brutalism with high-performance compositor-driven motion, responsive robot canvas scrubbing, fluid navigation, and stable operative portal infrastructure.

## Requirements Matrix

### 1. Kinetic Robot Scroll Animation (FR-01) — Completed & Validated
- [x] **FR-01.1**: The hero robot animation must render via hardware-accelerated 2D Canvas with zero main-thread allocation per frame.
- [x] **FR-01.2**: Sequence expanded from 10 stepped frames to 20 motion-interpolated frames using Dense Inverse Search (DIS) Optical Flow ($t=0.5$ midpoints + final hold).
- [x] **FR-01.3**: The hero section height calibrated to `220vh` (~1,085px scrollable travel) so that each standard mouse wheel tick (~100px) visibly advances exactly 2 frames.
- [x] **FR-01.4**: Sub-frame canvas micro-blending (`ctx.globalAlpha = blendAlpha`) eliminates stepped snapping while maintaining crisp edge contrast.
- [x] **FR-01.5**: Priority asset preloading: initial frame and milestone keyframes load immediately, followed by remaining frames in high-efficiency WebP with automatic PNG fallback.
- [x] **FR-01.6**: Aperture Stop HUD telemetry bar reflects `FRAME XX / 20 · 2 FRAMES PER SCROLL` with responsive 20-pip filmstrip segments.

### 2. Continuous Hero Background & Atmospheric Shaders (FR-02) — Validated
- [x] **FR-02.1**: Persistent fixed background system (`#080e10`) maintains depth across hero, Cadre, and portal sections.
- [x] **FR-02.2**: WebGL GLSL CloudShader parts bilaterally during downward scroll and suspends execution when out of view.
- [x] **FR-02.3**: First-scroll wordmark exit behavior: "AIRBOTS" wordmark smoothly fades out and drifts upward (-36px) within the first 4% of scroll, remaining hidden downstream.

### 3. View Transitions & Navigation (FR-03) — Completed & Validated
- [x] **FR-03.1**: Implement native Document View Transitions API between `/`, `/arena`, `/arsenal`, `/telemetry`, `/cadre-intake`, and `/portal`.
- [x] **FR-03.2**: Apply `content-visibility: auto` to offscreen portal tabs and sections to prevent layout reflow.
- [x] **FR-03.3**: Maintain accessible focus management and keyboard accessibility across route transitions.

### 4. Liquid Glassmorphic & GPU Shader Optimization (FR-04) — Active
- [ ] **FR-04.1**: Hardware acceleration isolation (`will-change: transform`, transform boundaries) for heavy `backdrop-filter: blur(...)` elements.
- [ ] **FR-04.2**: Three.js R3F canvas lifecycle management (pause/throttle animation loop when offscreen).

### 5. Working Tree Stabilization (FR-05) — Active
- [ ] **FR-05.1**: Clean up, stage, and commit untracked assets and script harnesses into clear git history.

## Definition of Done
- Next.js production build (`npm run build`) succeeds cleanly without TypeScript or lint errors.
- Verification test scripts in `scripts/` confirm 20-frame scroll checkpoints and responsive layout.
- Modern Web Guidance compliance for motion accessibility (`prefers-reduced-motion`) satisfied.

---
*Last updated: 2026-10-18 after 20-frame scrub verification*
