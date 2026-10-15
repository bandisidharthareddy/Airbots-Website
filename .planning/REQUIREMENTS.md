# Project Requirements // Frontend Modernization

## Milestone Goal
Elevate the AIRBOTS web platform with modern web standards, compositor-driven motion, fluid View Transitions, optimized GPU glassmorphism, and a clean, maintainable modular codebase.

## Functional & Technical Requirements

### 1. Compositor-Driven Scroll Animations (FR-01)
- **FR-01.1**: The HUD Telemetry Ruler and reading progress indicators must use native `@supports (animation-timeline: scroll())` with keyframes scaling `transform: scaleX(...)` on the compositor thread.
- **FR-01.2**: Decorative visual gauges and indicators must include `aria-hidden="true"` to prevent accessibility screen reader pollution.
- **FR-01.3**: Fallback JavaScript scroll listeners should only activate in browsers where `CSS.supports('animation-timeline', 'scroll()')` is false.
- **FR-01.4**: All animations must obey `@media (prefers-reduced-motion: reduce)`.

### 2. View Transitions & Navigation (FR-02)
- **FR-02.1**: Implement smooth Document View Transitions for transitions between main chapters (`/`, `/arena`, `/arsenal`, `/telemetry`, `/cadre-intake`, `/profile`).
- **FR-02.2**: Use `content-visibility: auto` on inactive or offscreen sections to minimize layout reflow and rendering strain.
- **FR-02.3**: Preserve accessibility and focus management when navigating between distinct route sections.

### 3. Liquid Glassmorphic & GPU Shader Optimization (FR-03)
- **FR-03.1**: Isolate heavy `backdrop-filter: blur(...)` elements to prevent continuous repaint cycles across large viewport areas.
- **FR-03.2**: Ensure Three.js R3F canvas viewports unmount or pause frame loops when scrolled outside the active viewport using `IntersectionObserver` or `@react-three/drei` visibility triggers.

### 4. Working Tree Stabilization (FR-04)
- **FR-04.1**: Clean up, stage, and commit the existing modified files (`app/page.tsx`, `components/home/`, `components/layout/`, `components/ui/`, `app/cadre-intake/`) so the working branch is in a verifiable clean state.

## Definition of Done
- All 5 active requirements validated and implemented.
- Next.js build (`npm run build`) completes cleanly without TypeScript or ESLint errors.
- Modern Web Guidance rules for `motion`, `faster-spa-view-transitions`, and `scroll-progress-indicator` satisfied.
