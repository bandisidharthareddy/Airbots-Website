# Phase 4 Research: Liquid Glassmorphic & 3D Canvas GPU Optimization

## Executive Summary
Phase 4 focuses on eliminating GPU overdraw, expensive compositor thrashing, and background CPU/GPU thread starvation across two primary rendering domains:
1. **Liquid Glassmorphism**: Backdrop blur filters (`backdrop-filter: blur(...)`) cause compositors to read back rendered framebuffers, perform Gaussian/dual-filter blurs, and composite back onto the frame. When layered or scrolled without hardware promotion and isolation, they trigger paint invalidation rects and GPU thermal throttling.
2. **3D WebGL / Three.js Canvases**: Dynamic WebGL contexts (such as `components/3d/Scene.tsx`, and any ambient canvas elements) run continuous `useFrame` or `requestAnimationFrame` loops even when completely scrolled out of the user viewport or minimized.

This document establishes the architecture for hardware acceleration boundaries (`will-change`, transform containment, reduced-motion bypasses) and dynamic viewport visibility lifecycle hooks (`IntersectionObserver` pausing/throttling) across the AIRBOTS frontend.

---

## 1. Analysis of Current Backdrop Filter Usages

### Identified Hotspots
- **Floating Header (`components/layout/Header.tsx`)**:
  - Desktop capsule: `bg-[#0c0f12]/90 backdrop-blur-md`
  - Mobile bottom dock: `bg-[#0c0f12]/90 backdrop-blur-md`
  - Mobile expanded drawer: `bg-[#0c0f12]/95 backdrop-blur-xl`
- **Global Footer (`components/layout/Footer.tsx`)**:
  - `bg-[#080e10]/92 backdrop-blur-md`
- **Hero & Robot Telemetry (`components/home/CinematicRobotHero.tsx`)**:
  - Telemetry badges, scroll prompt capsule, aperture stop HUD.
- **Portals Hub (`components/home/PortalHub.tsx`)**:
  - Chapter cards and tags (`backdrop-blur-md`, `backdrop-blur-sm`).
- **Cadre Chapter (`components/home/Cadre.tsx`)**:
  - Roster card containers and intake panel (`backdrop-blur-md`).
- **Arsenal & Portal Pages (`app/arsenal/page.tsx`, `app/portal/page.tsx`, `app/login/page.tsx`)**:
  - Floating status pills, modal backdrops, dialog overlays.

### Performance Pitfalls
1. **Compositor Repaints during Scroll**:
   Without CSS `transform: translateZ(0)` or `contain: paint` / `will-change: transform`, scrolling elements that pass underneath static or sticky backdrop blur surfaces force the browser to invalidate and re-filter large areas of the screen on every frame.
2. **Low-End GPU Fallbacks**:
   Mobile and integrated GPUs (e.g. Intel UHD, older mobile GPUs) drop frames when multiple `backdrop-blur-md` or `backdrop-blur-xl` layers overlap.
3. **Reduced Motion / Reduced Transparency Accessibility**:
   Users with vestibular disorders or low-power profiles benefit from simplified solid/translucent acrylic treatments instead of active multi-pass live blurs.

---

## 2. Liquid Glassmorphic Optimization Strategy

### A. Dedicated Glassmorphic CSS Utility Classes
Instead of unstructured ad-hoc Tailwind blur classes, establish structured GPU-accelerated utility classes in `app/globals.css`:
- `.airbots-glass-panel`:
  ```css
  .airbots-glass-panel {
    background: rgba(12, 15, 18, 0.88);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    transform: translateZ(0); /* Promote to isolated compositor layer */
    will-change: transform;
    contain: paint layout;
  }
  ```
- `.airbots-glass-dock`:
  Optimized for fixed/floating bars (`Header.tsx`) with zero subpixel jitter and isolated stacking context.
- `.airbots-glass-subtle`:
  For smaller telemetry pills (`blur(6px)`), reducing sampling radius.

### B. Fallback and Prefers-Reduced-Motion / Low Power Mode
- In `@media (prefers-reduced-motion: reduce)`:
  Degrade gracefully to solid dark titanium fills (`background: #0c0f12`) with `backdrop-filter: none` to cut GPU compositor workload to zero.

---

## 3. Three.js / R3F Canvas Viewport Lifecycle Management

### Canvas Component Inspection: `components/3d/Scene.tsx`
`components/3d/Scene.tsx` features:
- Three `useFrame` loops:
  1. `ChakraEmbersField` updating 550 particles.
  2. `OcularSensorCore` animating rotation and mouse tracking.
  3. `WarpCameraController` lerping camera position.
- Canvas configuration:
  `<Canvas frameloop="always" ...>`

### The Solution: Viewport Visibility Observer & `frameloop` Toggling
1. **IntersectionObserver Control**:
   In `components/3d/Scene.tsx` (and any other 3D canvas):
   - When the canvas container enters viewport: set `frameloop="always"`.
   - When scrolled out of viewport: switch to `frameloop="never"`, immediately freeing CPU/GPU cycles.
2. **Tab Visibility Observer**:
   Listen to `visibilitychange` to suspend the Three.js loop when the tab is blurred or minimized.

---

## 4. Verification and Benchmark Plan
1. **TypeScript Compilation**: `npx tsc --noEmit` must pass with 0 errors.
2. **Automated Headless Chrome CDP Test**:
   - Create `scripts/verify_gpu_and_canvas_optimization.js`.
   - Verify presence of GPU hardware promotion rules on glass panels.
   - Verify Three.js canvas stops or throttles rendering when scrolled out of viewport.
   - Verify zero console errors and clean DOM hierarchy.
