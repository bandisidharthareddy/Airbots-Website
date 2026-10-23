---
phase: "03-view-transitions-fast-chapter-routing"
plan: "01"
status: complete
completed_at: "2026-10-22"
requirements_covered:
  - FR-03.1
  - FR-03.3
files_modified:
  - package.json
  - app/layout.tsx
  - components/routing/RouteAnnouncer.tsx
  - components/layout/Header.tsx
  - components/layout/Footer.tsx
  - components/home/Hero.tsx
  - components/home/PortalHub.tsx
  - components/home/Cadre.tsx
  - app/cadre-intake/page.tsx
  - app/arsenal/page.tsx
  - app/legal/page.tsx
  - app/login/page.tsx
  - app/portal/page.tsx
  - app/globals.css
---

# Plan 03-01 Summary: Root View Transitions & Chapter Navigation Upgrade

## Completed Deliverables
1. **Installed & Integrated Root View Transitions:**
   - Added `next-view-transitions@0.3.5` to project dependencies.
   - Wrapped `app/layout.tsx` in `<ViewTransitions>` to capture App Router client-side transitions and sync them with the native `document.startViewTransition` API.
2. **Accessible Route Announcer:**
   - Created `components/routing/RouteAnnouncer.tsx` with `aria-live="polite"` and automatic focus management targeting `<main id="main-content">` upon chapter transition.
3. **Header Isolation Across Chapter Transitions:**
   - Assigned `viewTransitionName: 'airbots-header'` to both desktop and mobile headers in `components/layout/Header.tsx`. The floating capsule / left rail remains fixed and flicker-free during route morphing.
4. **Site-Wide Navigation Link Upgrade:**
   - Refactored `next/link` imports to `{ Link }` from `next-view-transitions` across `Header.tsx`, `Footer.tsx`, `Hero.tsx`, `PortalHub.tsx`, `Cadre.tsx`, `app/cadre-intake/page.tsx`, `app/arsenal/page.tsx`, and `app/legal/page.tsx`.
   - Upgraded imperative router navigation to `useTransitionRouter()` in `app/login/page.tsx` and `app/portal/page.tsx`.
5. **Cybernetic Foundry CSS Keyframes:**
   - Declared `foundry-view-exit` and `foundry-view-enter` keyframes in `app/globals.css` with industrial timing curves and `@media (prefers-reduced-motion: reduce)` bypass.

## Verification
- TypeScript compilation: `npx tsc --noEmit` exited 0 with zero errors.
- Dev server: `http://localhost:3000` responding with `200 OK`.
